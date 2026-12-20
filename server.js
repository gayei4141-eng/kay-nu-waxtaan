const http = require("node:http");
const { randomUUID } = require("node:crypto");
const { appendFile, mkdir, readFile, stat } = require("node:fs/promises");
const path = require("node:path");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");
const REPORTS_FILE = path.join(__dirname, "data", "reports.jsonl");
const SUGGESTIONS_FILE = process.env.SUGGESTIONS_FILE || path.join(__dirname, "data", "suggestions.jsonl");
const MAX_BODY_BYTES = 16 * 1024;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_FEEDBACK_LENGTH = 1000;
const MAX_MESSAGES_PER_MINUTE = 30;
const SESSION_TTL_MS = 60_000;
const QUIZ_RESULT_DELAY_MS = 4_000;
const MAX_FEEDBACK_PER_HOUR = 100;
const QUIZ_CATEGORIES = {
  senegal: [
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
  ],
  geography: [
    {
      prompt: { fr: "Quel océan borde le Sénégal à l’ouest ?", wo: "Ban océaan moo yemale Senegaal ci sowwu ?" },
      options: [
        { fr: "L’océan Pacifique", wo: "Océan Pacifique" },
        { fr: "L’océan Atlantique", wo: "Océan Atlantique" },
        { fr: "L’océan Indien", wo: "Océan Indien" },
        { fr: "L’océan Arctique", wo: "Océan Arctique" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "Quelle ville se trouve à l’embouchure du fleuve Sénégal ?", wo: "Ban dëkk moo nekk ci buntu dexu Senegaal ?" },
      options: [
        { fr: "Dakar", wo: "Dakar" },
        { fr: "Kaolack", wo: "Kaolack" },
        { fr: "Saint-Louis", wo: "Ndar" },
        { fr: "Touba", wo: "Touba" },
      ],
      correctIndex: 2,
    },
    {
      prompt: { fr: "Quelle île historique se trouve au large de Dakar ?", wo: "Ban dëkk bu ndaw moo nekk ci wetu Dakar ?" },
      options: [
        { fr: "L’île de Gorée", wo: "Gorée" },
        { fr: "L’île de Carabane", wo: "Carabane" },
        { fr: "L’île de Fadiouth", wo: "Fadiouth" },
        { fr: "L’île de Ngor", wo: "Ngor" },
      ],
      correctIndex: 0,
    },
    {
      prompt: { fr: "Le lac Rose se trouve près de quelle grande ville ?", wo: "Ci wetu ban dëkk bu mag la Lac Rose nekk ?" },
      options: [
        { fr: "Dakar", wo: "Dakar" },
        { fr: "Ziguinchor", wo: "Ziguinchor" },
        { fr: "Tambacounda", wo: "Tambacounda" },
        { fr: "Kédougou", wo: "Kédougou" },
      ],
      correctIndex: 0,
    },
    {
      prompt: { fr: "Quel pays sépare la Casamance du nord du Sénégal ?", wo: "Ban réew moo teg diggante Casamance ak bëj-gànnaar Senegaal ?" },
      options: [
        { fr: "La Guinée", wo: "Gine" },
        { fr: "La Gambie", wo: "Gàmbi" },
        { fr: "Le Mali", wo: "Mali" },
        { fr: "La Mauritanie", wo: "Gànnaar" },
      ],
      correctIndex: 1,
    },
  ],
  wolof: [
    {
      prompt: { fr: "En wolof, que signifie « Nanga def ? »", wo: "« Nanga def ? » dafay tekki lan ?" },
      options: [
        { fr: "Merci", wo: "Jërëjëf" },
        { fr: "Comment vas-tu ?", wo: "Naka nga def ?" },
        { fr: "Au revoir", wo: "Ba beneen" },
        { fr: "Bonne nuit", wo: "Fanaan ak jàmm" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "Que veut dire « Jërëjëf » ?", wo: "« Jërëjëf » di tekki lan ?" },
      options: [
        { fr: "Bonjour", wo: "Asalaam maalekum" },
        { fr: "Merci", wo: "Jërëjëf" },
        { fr: "À bientôt", wo: "Ba beneen" },
        { fr: "S’il te plaît", wo: "Su la neexee" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "Que signifie le mot « waxtaan » ?", wo: "Lan la baat bi « waxtaan » di tekki ?" },
      options: [
        { fr: "Une famille", wo: "Njaboot" },
        { fr: "Un repas", wo: "Lekket" },
        { fr: "Une conversation", wo: "Waxtaan" },
        { fr: "Un voyage", wo: "Tukki" },
      ],
      correctIndex: 2,
    },
    {
      prompt: { fr: "Que veut dire « Ba beneen » ?", wo: "« Ba beneen » di tekki lan ?" },
      options: [
        { fr: "À bientôt / au revoir", wo: "Ba beneen" },
        { fr: "Bonne chance", wo: "Yàlla na la yombal" },
        { fr: "Merci", wo: "Jërëjëf" },
        { fr: "Bonne nuit", wo: "Fanaan ak jàmm" },
      ],
      correctIndex: 0,
    },
    {
      prompt: { fr: "Quelle expression peut répondre à « Nanga def ? » pour dire que ça va ?", wo: "Nan nga tontu ngir wax ne yaa ngi fi rekk ?" },
      options: [
        { fr: "Ba beneen", wo: "Ba beneen" },
        { fr: "Mangi fi rekk", wo: "Mangi fi rekk" },
        { fr: "Jërëjëf", wo: "Jërëjëf" },
        { fr: "Jàmm nga fanane", wo: "Jàmm nga fanane" },
      ],
      correctIndex: 1,
    },
  ],
  football: [
    {
      prompt: { fr: "Quelle équipe le Sénégal a-t-il battue en finale de la CAN 2021 ?", wo: "Ban équipe la Senegaal daan ci final CAN 2021 ?" },
      options: [
        { fr: "Le Maroc", wo: "Maroc" },
        { fr: "L’Algérie", wo: "Algérie" },
        { fr: "L’Égypte", wo: "Egypte" },
        { fr: "Le Nigeria", wo: "Nigeria" },
      ],
      correctIndex: 2,
    },
    {
      prompt: { fr: "Qui a marqué le tir au but décisif du Sénégal en finale de la CAN 2021 ?", wo: "Kan moo dugal penalty bu am solo ci final CAN 2021 ?" },
      options: [
        { fr: "Kalidou Koulibaly", wo: "Kalidou Koulibaly" },
        { fr: "Sadio Mané", wo: "Sadio Mané" },
        { fr: "Idrissa Gana Gueye", wo: "Idrissa Gana Gueye" },
        { fr: "Ismaïla Sarr", wo: "Ismaïla Sarr" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "Quel est le surnom de l’équipe nationale du Sénégal ?", wo: "Lan mooy turu équipe nationale Senegaal ?" },
      options: [
        { fr: "Les Lions de la Teranga", wo: "Gaayi Teranga" },
        { fr: "Les Éléphants", wo: "Elephant yi" },
        { fr: "Les Aigles", wo: "Njay yi" },
        { fr: "Les Panthères", wo: "Panthère yi" },
      ],
      correctIndex: 0,
    },
    {
      prompt: { fr: "Quel pays a accueilli la CAN 2021, jouée en 2022 ?", wo: "Ban réew moo dalal CAN 2021 bi ñu foote ci 2022 ?" },
      options: [
        { fr: "Le Ghana", wo: "Ghana" },
        { fr: "Le Cameroun", wo: "Kameruun" },
        { fr: "La Côte d’Ivoire", wo: "Côte d’Ivoire" },
        { fr: "Le Maroc", wo: "Maroc" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "À quel poste joue Édouard Mendy ?", wo: "Ci ban poste la Édouard Mendy di foote ?" },
      options: [
        { fr: "Défenseur", wo: "Défenseur" },
        { fr: "Milieu de terrain", wo: "Milieu de terrain" },
        { fr: "Gardien de but", wo: "Gardien de but" },
        { fr: "Attaquant", wo: "Attaquant" },
      ],
      correctIndex: 2,
    },
  ],
  music: [
    {
      prompt: { fr: "Le mbalax est principalement…", wo: "Mbalax mooy lu mel ni lan ?" },
      options: [
        { fr: "Un instrument à cordes", wo: "Instrument bu am cordes" },
        { fr: "Un genre musical", wo: "Xeetu woy" },
        { fr: "Une danse classique", wo: "Tànn bu màgg" },
        { fr: "Un plat sénégalais", wo: "Lekk bu Senegaal" },
      ],
      correctIndex: 1,
    },
    {
      prompt: { fr: "Le sabar est un…", wo: "Sabar mooy lan ?" },
      options: [
        { fr: "Un instrument à vent", wo: "Instrument bu ñuy yëngal ak ngëm" },
        { fr: "Un instrument à clavier", wo: "Instrument bu am touches" },
        { fr: "Un tambour", wo: "Tàmbër" },
        { fr: "Un instrument à cordes", wo: "Instrument bu am cordes" },
      ],
      correctIndex: 2,
    },
    {
      prompt: { fr: "La kora est un instrument…", wo: "Kora mooy instrument bu…" },
      options: [
        { fr: "À cordes", wo: "Am cordes" },
        { fr: "À vent", wo: "Ñuy yëngal ak ngëm" },
        { fr: "À clavier", wo: "Am touches" },
        { fr: "À percussion", wo: "Ñuy dóor" },
      ],
      correctIndex: 0,
    },
    {
      prompt: { fr: "Youssou N’Dour est surtout connu comme…", wo: "Youssou N’Dour mooy ku ñu xam lool ni…" },
      options: [
        { fr: "Un footballeur", wo: "Footballeer" },
        { fr: "Un réalisateur", wo: "Réalisateur" },
        { fr: "Un écrivain", wo: "Bindkat" },
        { fr: "Un chanteur", wo: "Woykat" },
      ],
      correctIndex: 3,
    },
    {
      prompt: { fr: "Dans les traditions ouest-africaines, un griot est notamment…", wo: "Ci aada Afrik sowwu, gewel mooy…" },
      options: [
        { fr: "Un navigateur", wo: "Boroom gaal" },
        { fr: "Un musicien et conteur", wo: "Woykat ak nettalikatu léeb" },
        { fr: "Un médecin", wo: "Doktoor" },
        { fr: "Un architecte", wo: "Architecte" },
      ],
      correctIndex: 1,
    },
  ],
};
const users = new Map();
const rooms = new Map();
const waiting = [];
const reportsByUser = new Map();
const presenceStreams = new Set();
const feedbackSubmissions = [];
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
  const questions = QUIZ_CATEGORIES[quiz.category];
  const question = questions[quiz.index];
  emit(users.get(token), "quiz-question", {
    index: quiz.index,
    total: questions.length,
    category: quiz.category,
    prompt: question.prompt,
    options: question.options,
    scores: getQuizScores(room, token),
    hasAnswered: quiz.answers.has(token),
    selectedAnswer: quiz.answers.get(token) ?? null,
  });
}

function emitQuizResult(room, token) {
  const quiz = room.quiz;
  const questions = QUIZ_CATEGORIES[quiz.category];
  const question = questions[quiz.index];
  emit(users.get(token), "quiz-result", {
    index: quiz.index,
    total: questions.length,
    category: quiz.category,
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
  const questions = QUIZ_CATEGORIES[quiz.category];
  const question = questions[quiz.index];
  for (const token of room.members) {
    if (quiz.answers.get(token) === question.correctIndex) {
      quiz.scores.set(token, quiz.scores.get(token) + 1);
    }
  }
  quiz.hasResult = true;
  quiz.finished = quiz.index === questions.length - 1;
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

  if (req.method === "POST" && url.pathname === "/api/feedback") {
    const body = await readJson(req);
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (message.length < 10 || message.length > MAX_FEEDBACK_LENGTH) {
      sendJson(res, 400, { error: "Écris une suggestion de 10 à 1 000 caractères." });
      return;
    }

    const now = Date.now();
    while (feedbackSubmissions.length && now - feedbackSubmissions[0] >= 60 * 60_000) {
      feedbackSubmissions.shift();
    }
    if (feedbackSubmissions.length >= MAX_FEEDBACK_PER_HOUR) {
      sendJson(res, 429, { error: "Trop de suggestions ont été envoyées. Réessaie plus tard." });
      return;
    }
    feedbackSubmissions.push(now);
    const suggestion = { message, createdAt: new Date(now).toISOString() };
    await mkdir(path.dirname(SUGGESTIONS_FILE), { recursive: true });
    await appendFile(SUGGESTIONS_FILE, `${JSON.stringify(suggestion)}\n`, { mode: 0o600 });
    sendJson(res, 201, { ok: true });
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
    const category = typeof body.category === "string" ? body.category : "senegal";
    if (!Object.hasOwn(QUIZ_CATEGORIES, category)) {
      sendJson(res, 400, { error: "Choisis une catégorie de quiz valide." });
      return;
    }
    if (room.quiz) {
      sendJson(res, 409, { error: "Un quiz est déjà en cours." });
      return;
    }
    room.quiz = {
      category,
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
    const question = quiz && QUIZ_CATEGORIES[quiz.category][quiz.index];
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
