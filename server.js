const http = require("node:http");
const { randomUUID } = require("node:crypto");
const { appendFile, mkdir, readFile, stat } = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const REPORTS_FILE = path.join(__dirname, "data", "reports.jsonl");
const MAX_BODY_BYTES = 16 * 1024;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_MESSAGES_PER_MINUTE = 30;
const SESSION_TTL_MS = 60_000;
const QUIZ_RESULT_DELAY_MS = 4_000;
const users = new Map();
const rooms = new Map();
const waiting = [];
const reportsByUser = new Map();
const presenceStreams = new Set();
const QUIZ_QUESTIONS = [
  {
    prompt: { fr: "Quelle est la capitale du Sénégal ?", wo: "Ban dëkk moo di péeyu Senegaal ?" },
    options: [
      { fr: "Thiès", wo: "Thiès" },
      { fr: "Dakar", wo: "Dakar" },
      { fr: "Kaolack", wo: "Kaolack" },
      { fr: "Saint-Louis", wo: "Ndar" },
    ],
    correctIndex: 1,
  },
  {
    prompt: { fr: "Combien de régions administratives compte le Sénégal ?", wo: "Ñaata région la Senegaal am ?" },
    options: ["12", "16", "14", "10"].map((value) => ({ fr: value, wo: value })),
    correctIndex: 2,
  },
  {
    prompt: { fr: "Quelle monnaie utilise-t-on au Sénégal ?", wo: "Lan mooy xaalisu Senegaal ?" },
    options: [
      { fr: "Euro", wo: "Euro" },
      { fr: "Franc CFA", wo: "Franc CFA" },
      { fr: "Naira", wo: "Naira" },
      { fr: "Cedi", wo: "Cedi" },
    ],
    correctIndex: 1,
  },
  {
    prompt: { fr: "Quelle est la couleur de l’étoile sur le drapeau du Sénégal ?", wo: "Ban melo la biddiw bi ci raaya Senegaal ?" },
    options: [
      { fr: "Rouge", wo: "Xonq" },
      { fr: "Jaune", wo: "Mboq" },
      { fr: "Bleue", wo: "Bule" },
      { fr: "Verte", wo: "Wert" },
    ],
    correctIndex: 3,
  },
  {
    prompt: { fr: "Quel jour célèbre-t-on l’indépendance du Sénégal ?", wo: "Ban bis lañuy màggalee bopp-sàkkug Senegaal ?" },
    options: [
      { fr: "1er janvier", wo: "1er Saŋwiyee" },
      { fr: "4 avril", wo: "4 Awril" },
      { fr: "1er mai", wo: "1er Mee" },
      { fr: "15 août", wo: "15 Ut" },
    ],
    correctIndex: 1,
  },
];
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
};

function sendJson(res, status, value) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify(value));
}

function emit(user, event, data = {}) {
  if (!user.stream || user.stream.destroyed) return;
  user.stream.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function broadcastPresence() {
  const frame = `event: count\ndata: ${JSON.stringify({ count: presenceStreams.size })}\n\n`;
  for (const stream of presenceStreams) {
    if (!stream.destroyed) stream.write(frame);
  }
}

function getQuizScores(room, token) {
  const partnerToken = room.members.find((member) => member !== token);
  return {
    mine: room.quiz.scores.get(token),
    opponent: room.quiz.scores.get(partnerToken),
  };
}

function emitQuizQuestion(room, token) {
  const quiz = room.quiz;
  const question = QUIZ_QUESTIONS[quiz.index];
  emit(users.get(token), "quiz-question", {
    index: quiz.index,
    total: QUIZ_QUESTIONS.length,
    prompt: question.prompt,
    options: question.options,
    scores: getQuizScores(room, token),
    hasAnswered: quiz.answers.has(token),
    selectedAnswer: quiz.answers.get(token) ?? null,
  });
}

function emitQuizResult(room, token) {
  const quiz = room.quiz;
  const question = QUIZ_QUESTIONS[quiz.index];
  emit(users.get(token), "quiz-result", {
    index: quiz.index,
    total: QUIZ_QUESTIONS.length,
    prompt: question.prompt,
    options: question.options,
    correctIndex: question.correctIndex,
    mineCorrect: quiz.answers.get(token) === question.correctIndex,
    selectedAnswer: quiz.answers.get(token),
    scores: getQuizScores(room, token),
    finished: quiz.finished,
  });
}

function finishQuizQuestion(room) {
  const quiz = room.quiz;
  const question = QUIZ_QUESTIONS[quiz.index];
  for (const token of room.members) {
    if (quiz.answers.get(token) === question.correctIndex) {
      quiz.scores.set(token, quiz.scores.get(token) + 1);
    }
  }
  quiz.hasResult = true;
  quiz.finished = quiz.index === QUIZ_QUESTIONS.length - 1;
  for (const token of room.members) emitQuizResult(room, token);
  if (quiz.finished) return;

  quiz.advanceTimer = setTimeout(() => {
    if (rooms.get(room.id) !== room || room.quiz !== quiz || !quiz.hasResult) return;
    quiz.index += 1;
    quiz.answers.clear();
    quiz.hasResult = false;
    quiz.advanceTimer = null;
    for (const token of room.members) emitQuizQuestion(room, token);
  }, QUIZ_RESULT_DELAY_MS);
  quiz.advanceTimer.unref?.();
}

function stopQuiz(room) {
  if (!room?.quiz) return;
  clearTimeout(room.quiz.advanceTimer);
  room.quiz = null;
  for (const token of room.members) emit(users.get(token), "quiz-ended");
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error("Request body is too large");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Invalid JSON");
    error.status = 400;
    throw error;
  }
}

function getUser(req, res, body) {
  const token = req.headers["x-session-token"] || body?.token;
  const user = typeof token === "string" ? users.get(token) : null;
  if (!user) sendJson(res, 401, { error: "Session introuvable. Recommence la recherche." });
  return user;
}

function removeFromWaiting(token) {
  for (let index = waiting.length - 1; index >= 0; index -= 1) {
    if (waiting[index] === token) waiting.splice(index, 1);
  }
}

function scheduleUserExpiry(user) {
  clearTimeout(user.expiryTimer);
  user.expiryTimer = setTimeout(() => {
    if (user.stream) return;
    removeFromWaiting(user.token);
    leaveRoom(user);
    users.delete(user.token);
    reportsByUser.delete(user.token);
    for (const otherUser of users.values()) otherUser.blocked.delete(user.token);
  }, SESSION_TTL_MS);
  user.expiryTimer.unref?.();
}

function leaveRoom(user, notify = true) {
  if (!user.roomId) return null;
  const room = rooms.get(user.roomId);
  user.roomId = null;
  if (!room) return null;
  clearTimeout(room.quiz?.advanceTimer);
  const partnerToken = room.members.find((token) => token !== user.token);
  rooms.delete(room.id);
  if (partnerToken) {
    const partner = users.get(partnerToken);
    if (partner) {
      partner.roomId = null;
      if (notify) emit(partner, "peer-left");
    }
  }
  return partnerToken || null;
}

function canMatch(first, second) {
  return first && second && first.token !== second.token
    && !first.blocked.has(second.token) && !second.blocked.has(first.token);
}

function matchUser(user) {
  if (user.roomId || waiting.includes(user.token)) return;
  removeFromWaiting(user.token);

  while (waiting.length) {
    const candidateToken = waiting.shift();
    const candidate = users.get(candidateToken);
    if (!candidate || candidate.roomId || !canMatch(user, candidate)) continue;

    const room = { id: randomUUID(), members: [candidate.token, user.token], messages: [], quiz: null };
    rooms.set(room.id, room);
    candidate.roomId = room.id;
    user.roomId = room.id;
    emit(candidate, "matched", { partner: user.nickname || "Une personne anonyme", messages: [] });
    emit(user, "matched", { partner: candidate.nickname || "Une personne anonyme", messages: [] });
    return;
  }

  waiting.push(user.token);
  emit(user, "waiting");
}

function disconnectAndMatch(user) {
  removeFromWaiting(user.token);
  leaveRoom(user);
  matchUser(user);
}

function rateLimitMessage(user) {
  const now = Date.now();
  user.messageTimes = user.messageTimes.filter((timestamp) => now - timestamp < 60_000);
  if (user.messageTimes.length >= MAX_MESSAGES_PER_MINUTE) return false;
  user.messageTimes.push(now);
  return true;
}

async function serveStatic(pathname, res) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(PUBLIC_DIR, `.${requestedPath}`);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
    sendJson(res, 404, { error: "Page introuvable" });
    return;
  }
  try {
    const [content, fileStat] = await Promise.all([readFile(filePath), stat(filePath)]);
    if (!fileStat.isFile()) throw new Error("Not a file");
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-cache",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "index, follow",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; font-src 'self'; base-uri 'none'; frame-ancestors 'none'",
    });
    res.end(content);
  } catch {
    sendJson(res, 404, { error: "Page introuvable" });
  }
}

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/presence") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      "X-Content-Type-Options": "nosniff",
    });
    presenceStreams.add(res);
    res.write("retry: 2000\n\n");
    broadcastPresence();
    const heartbeat = setInterval(() => {
      if (!res.destroyed) res.write(": keep-alive\n\n");
    }, 25_000);
    res.on("close", () => {
      clearInterval(heartbeat);
      if (presenceStreams.delete(res)) broadcastPresence();
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/session") {
    const body = await readJson(req);
    const nickname = typeof body.nickname === "string" ? body.nickname.trim().slice(0, 24) : "";
    const token = randomUUID();
    const user = {
      token,
      nickname,
      language: body.language === "wo" ? "wo" : "fr",
      blocked: new Set(),
      roomId: null,
      stream: null,
      expiryTimer: null,
      messageTimes: [],
    };
    users.set(token, user);
    scheduleUserExpiry(user);
    sendJson(res, 201, { token });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/events") {
    const token = url.searchParams.get("token");
    const user = users.get(token);
    if (!user) {
      sendJson(res, 401, { error: "Session introuvable" });
      return;
    }
    if (user.stream) user.stream.end();
    clearTimeout(user.expiryTimer);
    user.expiryTimer = null;
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      "X-Content-Type-Options": "nosniff",
    });
    user.stream = res;
    res.write("retry: 2000\n\n");
    if (user.roomId) {
      const room = rooms.get(user.roomId);
      const partner = users.get(room?.members.find((member) => member !== user.token));
      emit(user, "matched", {
        partner: partner?.nickname || "Une personne anonyme",
        messages: room?.messages || [],
      });
      if (room?.quiz) {
        if (room.quiz.hasResult) emitQuizResult(room, user.token);
        else emitQuizQuestion(room, user.token);
      }
    } else if (waiting.includes(user.token)) {
      emit(user, "waiting");
    }
    const heartbeat = setInterval(() => {
      if (!res.destroyed) res.write(": keep-alive\n\n");
    }, 25_000);
    res.on("close", () => {
      clearInterval(heartbeat);
      if (user.stream === res) {
        user.stream = null;
        scheduleUserExpiry(user);
      }
    });
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Méthode non autorisée" });
    return;
  }
  const body = await readJson(req);
  const user = getUser(req, res, body);
  if (!user) return;

  if (url.pathname === "/api/match") {
    disconnectAndMatch(user);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/leave") {
    removeFromWaiting(user.token);
    leaveRoom(user);
    emit(user, "idle");
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/quiz/start") {
    const room = rooms.get(user.roomId);
    if (!room) {
      sendJson(res, 400, { error: "Tu dois être en conversation pour lancer un quiz." });
      return;
    }
    if (room.quiz) {
      sendJson(res, 409, { error: "Un quiz est déjà en cours." });
      return;
    }
    room.quiz = {
      index: 0,
      answers: new Map(),
      scores: new Map(room.members.map((token) => [token, 0])),
      hasResult: false,
      finished: false,
      advanceTimer: null,
    };
    for (const token of room.members) emitQuizQuestion(room, token);
    sendJson(res, 201, { ok: true });
    return;
  }

  if (url.pathname === "/api/quiz/answer") {
    const room = rooms.get(user.roomId);
    const quiz = room?.quiz;
    const answerIndex = body.answerIndex;
    const question = quiz && QUIZ_QUESTIONS[quiz.index];
    if (!quiz || quiz.hasResult || !Number.isInteger(answerIndex)
      || answerIndex < 0 || answerIndex >= question.options.length) {
      sendJson(res, 400, { error: "Choisis une réponse valide pour le quiz en cours." });
      return;
    }
    if (quiz.answers.has(user.token)) {
      sendJson(res, 409, { error: "Tu as déjà répondu à cette question." });
      return;
    }
    quiz.answers.set(user.token, answerIndex);
    if (room.members.every((token) => quiz.answers.has(token))) finishQuizQuestion(room);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/quiz/stop") {
    const room = rooms.get(user.roomId);
    if (room?.quiz) stopQuiz(room);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/message") {
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const room = rooms.get(user.roomId);
    if (!room || !text || text.length > MAX_MESSAGE_LENGTH) {
      sendJson(res, 400, { error: "Message invalide ou conversation terminée" });
      return;
    }
    if (!rateLimitMessage(user)) {
      sendJson(res, 429, { error: "Tu envoies des messages trop rapidement. Réessaie dans un instant." });
      return;
    }
    const message = { id: randomUUID(), text, timestamp: Date.now(), sender: user.token };
    room.messages.push(message);
    if (room.messages.length > 100) room.messages.shift();
    for (const token of room.members) {
      const recipient = users.get(token);
      if (recipient) emit(recipient, "message", { ...message, mine: token === user.token });
    }
    sendJson(res, 201, { ok: true, message });
    return;
  }

  if (url.pathname === "/api/block") {
    const partnerToken = leaveRoom(user);
    if (partnerToken) {
      user.blocked.add(partnerToken);
      users.get(partnerToken)?.blocked.add(user.token);
    }
    matchUser(user);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (url.pathname === "/api/report") {
    const partnerToken = user.roomId
      ? rooms.get(user.roomId)?.members.find((token) => token !== user.token)
      : null;
    const category = ["harassment", "hate", "spam", "other"].includes(body.category)
      ? body.category
      : null;
    if (!partnerToken || !category) {
      sendJson(res, 400, { error: "Choisis une conversation et un motif valide." });
      return;
    }
    const recentReports = reportsByUser.get(user.token) || [];
    const recent = recentReports.filter((timestamp) => Date.now() - timestamp < 60 * 60_000);
    if (recent.length >= 5) {
      sendJson(res, 429, { error: "Limite de signalements atteinte. Réessaie plus tard." });
      return;
    }
    recent.push(Date.now());
    reportsByUser.set(user.token, recent);
    const report = {
      id: randomUUID(),
      reporter: user.token,
      reported: partnerToken,
      category,
      createdAt: new Date().toISOString(),
    };
    await mkdir(path.dirname(REPORTS_FILE), { recursive: true });
    await appendFile(REPORTS_FILE, `${JSON.stringify(report)}\n`, { mode: 0o600 });
    user.blocked.add(partnerToken);
    users.get(partnerToken)?.blocked.add(user.token);
    disconnectAndMatch(user);
    sendJson(res, 201, { ok: true });
    return;
  }

  sendJson(res, 404, { error: "Action inconnue" });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
    } else if (req.method === "GET") {
      await serveStatic(decodeURIComponent(url.pathname), res);
    } else {
      sendJson(res, 405, { error: "Méthode non autorisée" });
    }
  } catch (error) {
    if (!res.headersSent) sendJson(res, error.status || 500, { error: error.status ? error.message : "Une erreur est survenue." });
    else res.end();
    if (!error.status) console.error(error);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Kay Ñu Waxtaan disponible sur http://localhost:${PORT}`);
});

function shutdown() {
  for (const stream of presenceStreams) stream.end();
  for (const user of users.values()) {
    if (user.stream) user.stream.end();
  }
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
