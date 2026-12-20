const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { readFile, unlink } = require("node:fs/promises");
const path = require("node:path");

const port = 30_000 + Math.floor(Math.random() * 20_000);
const baseUrl = `http://127.0.0.1:${port}`;
const suggestionsFile = path.join(__dirname, `suggestions-${port}.jsonl`);
let server;

before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, "..", "server.js")], {
    env: { ...process.env, HOST: "127.0.0.1", PORT: String(port), SUGGESTIONS_FILE: suggestionsFile },
    stdio: "ignore",
  });
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error("Chat server did not start");
});

after(async () => {
  server?.kill("SIGTERM");
  try {
    await unlink(suggestionsFile);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
});

test("publishes search metadata and discovery files for the official Senegalese site", async () => {
  const pageResponse = await fetch(`${baseUrl}/`);
  assert.equal(pageResponse.status, 200);
  assert.equal(pageResponse.headers.get("x-robots-tag"), "index, follow");
  const html = await pageResponse.text();
  assert.match(html, /<html lang="fr-SN">/);
  assert.match(html, /<title>Kay Ñu Waxtaan/);
  assert.match(html, /<meta name="description" content="Kay Ñu Waxtaan est le site officiel/);
  assert.match(html, /<link rel="canonical" href="https:\/\/kay-nu-waxtaan-rms6\.onrender\.com\/">/);
  assert.match(html, /<meta property="og:locale" content="fr_SN">/);
  assert.match(html, /"@type": "WebApplication"/);
  assert.match(html, /id="support-open"/);
  assert.match(html, /value="\+221 76 929 84 55"/);
  assert.match(html, /id="feedback-form"/);
  assert.match(html, /id="theme-button"/);

  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsResponse.status, 200);
  assert.match(await robotsResponse.text(), /Sitemap: https:\/\/kay-nu-waxtaan-rms6\.onrender\.com\/sitemap\.xml/);

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200);
  assert.match(sitemapResponse.headers.get("content-type"), /application\/xml/);
  assert.match(await sitemapResponse.text(), /<loc>https:\/\/kay-nu-waxtaan-rms6\.onrender\.com\/<\/loc>/);
});

test("stores anonymous improvement suggestions and rejects too-short feedback", async () => {
  const invalid = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Trop bref" }),
  });
  assert.equal(invalid.status, 400);

  const response = await fetch(`${baseUrl}/api/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Ajoutez davantage de quiz sur la culture wolof." }),
  });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true });

  const [entry] = (await readFile(suggestionsFile, "utf8")).trim().split("\n").map(JSON.parse);
  assert.equal(entry.message, "Ajoutez davantage de quiz sur la culture wolof.");
  assert.ok(entry.createdAt);
  assert.deepEqual(Object.keys(entry).sort(), ["createdAt", "message"]);
});

test("broadcasts the number of visitors with an active presence connection", async () => {
  const firstResponse = await fetch(`${baseUrl}/api/presence`);
  assert.equal(firstResponse.status, 200);
  const first = { reader: firstResponse.body.getReader(), buffer: "" };
  assert.deepEqual(await nextEvent(first, "count"), { count: 1 });

  const secondResponse = await fetch(`${baseUrl}/api/presence`);
  assert.equal(secondResponse.status, 200);
  const second = { reader: secondResponse.body.getReader(), buffer: "" };
  assert.deepEqual(await nextEvent(second, "count"), { count: 2 });
  assert.deepEqual(await nextEvent(first, "count"), { count: 2 });

  await second.reader.cancel();
  assert.deepEqual(await nextEvent(first, "count"), { count: 1 });
  await first.reader.cancel();
});

async function createSession(nickname = "") {
  const response = await fetch(`${baseUrl}/api/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nickname }),
  });
  assert.equal(response.status, 201);
  return (await response.json()).token;
}

async function post(token, endpoint, body = {}) {
  return fetch(`${baseUrl}/api/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Session-Token": token },
    body: JSON.stringify(body),
  });
}

test("serves installable app manifest and its phone icons", async () => {
  const manifestResponse = await fetch(`${baseUrl}/manifest.webmanifest`);
  assert.equal(manifestResponse.status, 200);
  assert.match(manifestResponse.headers.get("content-type"), /application\/manifest\+json/);
  const manifest = await manifestResponse.json();
  for (const size of ["192x192", "512x512"]) {
    const icon = manifest.icons.find((entry) => entry.sizes === size && entry.purpose === "any");
    assert.ok(icon, `missing ${size} app icon`);
    const response = await fetch(new URL(icon.src, baseUrl));
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type"), /image\/png/);
  }
  const maskableIcon = manifest.icons.find((entry) => entry.purpose === "maskable");
  assert.ok(maskableIcon, "missing maskable icon");
  const response = await fetch(new URL(maskableIcon.src, baseUrl));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/png/);

  const appleIcon = await fetch(`${baseUrl}/icons/icon-180.png`);
  assert.equal(appleIcon.status, 200);
  assert.match(appleIcon.headers.get("content-type"), /image\/png/);
});

async function openEvents(token) {
  const response = await fetch(`${baseUrl}/api/events?token=${encodeURIComponent(token)}`);
  return { reader: response.body.getReader(), buffer: "" };
}

async function nextEvent(client, eventName, timeoutMs = 3000) {
  const decoder = new TextDecoder();
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    let timer;
    let result;
    try {
      result = await Promise.race([
        client.reader.read(),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error(`Timed out waiting for ${eventName}`)), timeoutMs);
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
    if (result.done) throw new Error("Event stream closed unexpectedly");
    client.buffer += decoder.decode(result.value, { stream: true });
    const frames = client.buffer.split("\n\n");
    client.buffer = frames.pop() || "";
    for (const frame of frames) {
      const event = frame.match(/^event: ([\w-]+)$/m)?.[1];
      const data = frame.match(/^data: (.+)$/m)?.[1];
      if (event === eventName) return data ? JSON.parse(data) : {};
    }
    if (Date.now() >= deadline) break;
  }
  throw new Error(`Timed out waiting for ${eventName}`);
}

test("matched users can play a shared quiz and receive individual scores", async () => {
  const first = await createSession("Awa");
  const second = await createSession("Moussa");
  const firstEvents = await openEvents(first);
  const secondEvents = await openEvents(second);
  try {
    await Promise.all([post(first, "match"), post(second, "match")]);
    await Promise.all([nextEvent(firstEvents, "matched"), nextEvent(secondEvents, "matched")]);

    const invalidCategory = await post(first, "quiz/start", { category: "unknown" });
    assert.equal(invalidCategory.status, 400);
    const started = await post(first, "quiz/start", { category: "football" });
    assert.equal(started.status, 201);
    const [firstQuestion, secondQuestion] = await Promise.all([
      nextEvent(firstEvents, "quiz-question"),
      nextEvent(secondEvents, "quiz-question"),
    ]);
    assert.equal(firstQuestion.total, 5);
    assert.equal(firstQuestion.category, "football");
    assert.equal(firstQuestion.prompt.fr, "Quelle équipe le Sénégal a-t-il battue en finale de la CAN 2021 ?");
    assert.equal(Object.hasOwn(firstQuestion, "correctIndex"), false);
    assert.deepEqual(firstQuestion.scores, { mine: 0, opponent: 0 });
    assert.deepEqual(secondQuestion.scores, { mine: 0, opponent: 0 });

    const invalidAnswer = await post(first, "quiz/answer", { answerIndex: -1 });
    assert.equal(invalidAnswer.status, 400);
    const correctAnswer = await post(first, "quiz/answer", { answerIndex: 2 });
    assert.equal(correctAnswer.status, 200);
    const duplicateAnswer = await post(first, "quiz/answer", { answerIndex: 2 });
    assert.equal(duplicateAnswer.status, 409);
    const partnerAnswer = await post(second, "quiz/answer", { answerIndex: 1 });
    assert.equal(partnerAnswer.status, 200);

    const [firstResult, secondResult] = await Promise.all([
      nextEvent(firstEvents, "quiz-result"),
      nextEvent(secondEvents, "quiz-result"),
    ]);
    assert.equal(firstResult.mineCorrect, true);
    assert.equal(secondResult.mineCorrect, false);
    assert.deepEqual(firstResult.scores, { mine: 1, opponent: 0 });
    assert.deepEqual(secondResult.scores, { mine: 0, opponent: 1 });
    assert.equal(firstResult.correctIndex, 2);

    const [nextFirstQuestion, nextSecondQuestion] = await Promise.all([
      nextEvent(firstEvents, "quiz-question", 6000),
      nextEvent(secondEvents, "quiz-question", 6000),
    ]);
    assert.equal(nextFirstQuestion.index, 1);
    assert.equal(nextSecondQuestion.index, 1);
    assert.deepEqual(nextFirstQuestion.scores, { mine: 1, opponent: 0 });

    const stopped = await post(first, "quiz/stop");
    assert.equal(stopped.status, 200);
    await Promise.all([nextEvent(firstEvents, "quiz-ended"), nextEvent(secondEvents, "quiz-ended")]);
  } finally {
    await Promise.all([firstEvents.reader.cancel(), secondEvents.reader.cancel()]);
  }
});

test("pairs strangers and delivers real-time messages to both participants", async () => {
  const first = await createSession("Awa");
  const second = await createSession();
  const firstEvents = await openEvents(first);
  const secondEvents = await openEvents(second);
  await Promise.all([post(first, "match"), post(second, "match")]);

  const [firstMatch, secondMatch] = await Promise.all([
    nextEvent(firstEvents, "matched"),
    nextEvent(secondEvents, "matched"),
  ]);
  assert.equal(firstMatch.partner, "Une personne anonyme");
  assert.equal(secondMatch.partner, "Awa");

  const sent = await post(first, "message", { text: "Nanga def ?" });
  assert.equal(sent.status, 201);
  const [sentMessage, receivedMessage] = await Promise.all([
    nextEvent(firstEvents, "message"),
    nextEvent(secondEvents, "message"),
  ]);
  assert.equal(sentMessage.text, "Nanga def ?");
  assert.equal(sentMessage.mine, true);
  assert.equal(receivedMessage.text, "Nanga def ?");
  assert.equal(receivedMessage.mine, false);
  await Promise.all([post(first, "leave"), post(second, "leave")]);
  firstEvents.reader.cancel();
  secondEvents.reader.cancel();
});

test("a participant can report a match and the next partner is protected from the reportee", async () => {
  const reporter = await createSession();
  const reported = await createSession();
  const reporterEvents = await openEvents(reporter);
  const reportedEvents = await openEvents(reported);
  await Promise.all([post(reporter, "match"), post(reported, "match")]);
  await Promise.all([nextEvent(reporterEvents, "matched"), nextEvent(reportedEvents, "matched")]);

  const result = await post(reporter, "report", { category: "harassment" });
  assert.equal(result.status, 201);
  await nextEvent(reporterEvents, "waiting");
  await nextEvent(reportedEvents, "peer-left");
  const reportedWaiting = await post(reported, "match");
  assert.equal(reportedWaiting.status, 200);
  await nextEvent(reportedEvents, "waiting");

  await Promise.all([post(reporter, "leave"), post(reported, "leave")]);
  reporterEvents.reader.cancel();
  reportedEvents.reader.cancel();
});

test("blocking ends the conversation and prevents a future match", async () => {
  const blocker = await createSession();
  const blocked = await createSession();
  const blockerEvents = await openEvents(blocker);
  const blockedEvents = await openEvents(blocked);
  await Promise.all([post(blocker, "match"), post(blocked, "match")]);
  await Promise.all([nextEvent(blockerEvents, "matched"), nextEvent(blockedEvents, "matched")]);

  const result = await post(blocker, "block");
  assert.equal(result.status, 200);
  await nextEvent(blockerEvents, "waiting");
  await nextEvent(blockedEvents, "peer-left");
  const blockedMatch = await post(blocked, "match");
  assert.equal(blockedMatch.status, 200);
  await nextEvent(blockedEvents, "waiting");

  await Promise.all([post(blocker, "leave"), post(blocked, "leave")]);
  blockerEvents.reader.cancel();
  blockedEvents.reader.cancel();
});
