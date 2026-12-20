const translations = {
  fr: {
    private: "Anonyme par défaut", eyebrow: "LE SÉNÉGAL SE RENCONTRE ICI",
    onlineOne: "visiteur en ligne", onlineMany: "visiteurs en ligne",
    installApp: "Installer", installTitle: "Installer Kay Ñu Waxtaan",
    installInstructions: "Sur Android, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil » dans le menu du navigateur. Sur iPhone/iPad, dans Safari, touche Partager puis « Sur l’écran d’accueil ».",
    close: "Compris", toastInstallError: "L’installation n’a pas pu démarrer. Utilise le menu de ton navigateur.",
    headline: 'Un bonjour.<br>Et tout <span>commence.</span>',
    intro: "Fais connaissance avec quelqu’un de nouveau. Pas de profil à remplir, pas de numéro à donner. Juste deux personnes et une conversation.",
    people: "Des rencontres, sans frontières.", safeTitle: "À ton rythme", safeText: "Tu gardes le contrôle.",
    freeTitle: "100 % gratuit", freeText: "Pas d’inscription.", chatKicker: "TON PROCHAIN ÉCHANGE",
    statusReady: "Prêt quand tu l’es", statusConnecting: "Connexion…", statusWaiting: "On cherche quelqu’un pour toi…",
    statusMatched: "Tu es en conversation", statusLeft: "La personne est partie.",
    welcomeTitle: "La prochaine belle rencontre est à un clic.",
    welcomeCopy: "Lance-toi et découvre qui est de l’autre côté.",
    nicknameLabel: "TON PSEUDO", optional: "(facultatif)", nicknamePlaceholder: "Comment on t’appelle ?",
    start: "Trouver quelqu’un", cancel: "Annuler la recherche", next: "Suivant", block: "Bloquer", report: "Signaler",
    messageLabel: "Écris ton message", messagePlaceholder: "Écris un petit mot…",
    footnote: "Ne partage pas d’infos personnelles avec un inconnu.",
    footer: "Fait avec", footerBy: "au Sénégal, pour le Sénégal.", footerFree: "Toujours gratuit.",
    reportTitle: "Signaler cette personne", reportCopy: "Ton signalement reste confidentiel. Merci de nous aider à garder cet espace bienveillant.",
    reasonHarassment: "Harcèlement ou comportement déplacé", reasonHate: "Propos haineux ou discriminatoires",
    reasonSpam: "Spam ou contenu indésirable", reasonOther: "Autre motif", sendReport: "Envoyer le signalement",
    toastNext: "Nouvelle recherche lancée.", toastBlocked: "Personne bloquée. On cherche quelqu’un d’autre.",
    toastReported: "Signalement envoyé. On cherche quelqu’un d’autre.", toastMessageError: "Ton message n’a pas pu être envoyé.",
    toastNetwork: "Connexion impossible. Vérifie ton réseau puis réessaie.",
    errorChooseReason: "Choisis un motif avant d’envoyer le signalement.",
    matchAgain: "Trouver quelqu’un", anonymous: "Une personne anonyme", theySay: "dit", youSay: "toi",
  },
  wo: {
    private: "Sa turu bind, sa turu telefon", eyebrow: "SÉNÉGAL YÉPP ÑOOY WAxtAAN",
    onlineOne: "nit ci site bi", onlineMany: "nit ñi ci site bi",
    installApp: "Yebbi", installTitle: "Yebbi Kay Ñu Waxtaan",
    installInstructions: "Ci Android, tànnal « Installer l’application » walla « Ajouter à l’écran d’accueil » ci menu bi. Ci iPhone/iPad, ci Safari, cuqal Séddale te tànnal « Sur l’écran d’accueil ».",
    close: "Baax na", toastInstallError: "Yebbi bi mëneesula tàmbali. Jëfandikool menu sa navigateur.",
    headline: 'Nanga def.<br>Waxtaan bi <span>tàmbali na.</span>',
    intro: "Xamale ak kenn ku bees. Amul profil, amul nimero telefon. Ñaar rekk ak waxtaan.",
    people: "Nit ñi dañuy daje ci bépp barab.", safeTitle: "Sa yoon", safeText: "Yow ngay dogal.",
    freeTitle: "100 % ci lu amul njëg", freeText: "Amul bindu.", chatKicker: "SA WAxtAAN WI ÑËW",
    statusReady: "Boo bëggee, nu ngi fi", statusConnecting: "Dellu na…", statusWaiting: "Nu ngi seet kenn ngir yaw…",
    statusMatched: "Yaa ngi ci waxtaan", statusLeft: "Nit ki génn na.",
    welcomeTitle: "Daje bu neex dafa ci benn klik.",
    welcomeCopy: "Tàmbali te xam ki nekk ci wet wi.",
    nicknameLabel: "SA TURU WAxtAAN", optional: "(su la neexee)", nicknamePlaceholder: "Nan lañu lay woowe ?",
    start: "Seet nit", cancel: "Taxaw seet bi", next: "Kenn ki ci topp", block: "Tere nit ki", report: "Yégle",
    messageLabel: "Bindal sa bataaxal", messagePlaceholder: "Waxal dara lu ndaw…",
    footnote: "Bul séddale sa xibaaru bopp ak nit ku nga xamul.",
    footer: "Defar ak", footerBy: "ci Sénégal, ngir Sénégal.", footerFree: "Dafa nekk lu amul njëg.",
    reportTitle: "Yégle nit kii", reportCopy: "Sa yégle du feeñ. Jërëjëf ci sa ndimbal ngir dal bi nekk bu baax.",
    reasonHarassment: "Toxaay walla jëf ju bon", reasonHate: "Wax ju bañ nit walla diggante",
    reasonSpam: "Bataaxal yu dul yomb", reasonOther: "Yeneen sabab", sendReport: "Yónnee yégle bi",
    toastNext: "Seet gu bees tàmbali na.", toastBlocked: "Tere nañu nit ki. Nu ngi seet kenn ku dul moom.",
    toastReported: "Yégle bi dem na. Nu ngi seet kenn ku dul moom.", toastMessageError: "Bataaxal bi demul.",
    toastNetwork: "Dellu bi mëneesula. Seetal sa internet te dellu.",
    errorChooseReason: "Tànnal sabab bu njëkk nga yónnee yégle bi.",
    matchAgain: "Seet nit", anonymous: "Nit ku amul tur", theySay: "wax na", youSay: "yaw",
  },
};

const $ = (selector) => document.querySelector(selector);
const languageSelect = $("#language");
const startForm = $("#start-form");
const startButton = $("#start-button");
const nicknameInput = $("#nickname");
const controls = $("#chat-controls");
const messageForm = $("#message-form");
const messageInput = $("#message-input");
const chatFeed = $("#chat-feed");
const statusIndicator = $("#status-indicator");
const statusText = $("#status-text");
const toast = $("#toast");
const reportDialog = $("#report-dialog");
const installButton = $("#install-button");
const installDialog = $("#install-dialog");
const onlineCountNumber = $("#online-count-number");
const onlineCountLabel = $("#online-count-label");
let locale = localStorage.getItem("kay-language") === "wo" ? "wo" : "fr";
let sessionToken = null;
let eventStream = null;
let state = "ready";
let currentPartner = "";
let toastTimer;
let deferredInstallPrompt = null;
let onlineCount = null;
const receivedMessages = new Set();

function t(key) {
  return translations[locale][key] || translations.fr[key] || key;
}

function updateOnlineCount(count) {
  if (!Number.isSafeInteger(count) || count < 0) return;
  onlineCount = count;
  onlineCountNumber.textContent = String(count);
  onlineCountLabel.textContent = t(count === 1 ? "onlineOne" : "onlineMany");
}

function applyLanguage() {
  document.documentElement.lang = locale === "wo" ? "wo" : "fr";
  languageSelect.value = locale;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key === "headline") element.innerHTML = t(key);
    else element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  if (state === "ready") {
    $("#welcome-title").textContent = t("welcomeTitle");
    $("#welcome-copy").textContent = t("welcomeCopy");
    startButton.querySelector("span").textContent = t("start");
  } else if (state === "waiting") {
    startButton.querySelector("span").textContent = t("cancel");
  }
  statusText.textContent = t({
    ready: "statusReady", connecting: "statusConnecting", waiting: "statusWaiting",
    matched: "statusMatched", left: "statusLeft",
  }[state] || "statusReady");
  if (onlineCount === null) onlineCountLabel.textContent = t("onlineMany");
  else updateOnlineCount(onlineCount);
}

function setState(nextState) {
  state = nextState;
  const isActive = state === "waiting" || state === "matched";
  controls.hidden = state !== "matched";
  startForm.classList.toggle("active", isActive);
  nicknameInput.disabled = isActive;
  startButton.hidden = state === "matched";
  messageForm.hidden = state !== "matched";
  statusIndicator.classList.toggle("is-active", state === "matched");
  statusIndicator.classList.toggle("is-waiting", state === "waiting" || state === "connecting");
  statusText.textContent = t({
    ready: "statusReady", connecting: "statusConnecting", waiting: "statusWaiting",
    matched: "statusMatched", left: "statusLeft",
  }[state] || "statusReady");
  if (state === "waiting") {
    startButton.hidden = false;
    startButton.querySelector("span").textContent = t("cancel");
    startButton.classList.add("cancel-search");
  } else {
    startButton.classList.remove("cancel-search");
    startButton.querySelector("span").textContent = t("start");
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function clearFeed() {
  chatFeed.replaceChildren();
  receivedMessages.clear();
}

function addMessage(message) {
  if (!message.id || receivedMessages.has(message.id)) return;
  receivedMessages.add(message.id);
  const row = document.createElement("div");
  row.className = `message-row ${message.mine ? "mine" : "theirs"}`;
  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = message.text;
  const metadata = document.createElement("span");
  metadata.className = "message-meta";
  metadata.textContent = `${message.mine ? t("youSay") : currentPartner || t("anonymous")} · ${new Intl.DateTimeFormat(locale === "wo" ? "fr-SN" : "fr-FR", { hour: "2-digit", minute: "2-digit" }).format(new Date(message.timestamp))}`;
  row.append(bubble, metadata);
  chatFeed.append(row);
  chatFeed.scrollTop = chatFeed.scrollHeight;
}

function showMatched(data = {}) {
  currentPartner = data.partner || t("anonymous");
  setState("matched");
  if (Array.isArray(data.messages) && data.messages.length) {
    clearFeed();
    data.messages.forEach((message) => addMessage({ ...message, mine: message.sender === sessionToken }));
  } else {
    clearFeed();
    const note = document.createElement("p");
    note.className = "conversation-note";
    note.textContent = locale === "wo"
      ? `${currentPartner} ak yaw, léegi ngeen tàmbali waxtaan bi.`
      : `Tu es en tête-à-tête avec ${currentPartner}. À toi de commencer !`;
    chatFeed.append(note);
  }
  messageInput.focus({ preventScroll: true });
}

function openEventStream() {
  if (eventStream) eventStream.close();
  eventStream = new EventSource(`/api/events?token=${encodeURIComponent(sessionToken)}`);
  eventStream.addEventListener("waiting", () => setState("waiting"));
  eventStream.addEventListener("matched", (event) => showMatched(JSON.parse(event.data)));
  eventStream.addEventListener("message", (event) => addMessage(JSON.parse(event.data)));
  eventStream.addEventListener("peer-left", () => {
    clearFeed();
    currentPartner = "";
    setState("left");
    showToast(t("statusLeft"));
  });
  eventStream.addEventListener("idle", () => setState("ready"));
  eventStream.onerror = () => {
    if (state === "waiting" || state === "matched") statusText.textContent = t("statusConnecting");
  };
}

async function post(path, payload = {}) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Session-Token": sessionToken || "" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || t("toastNetwork"));
  return data;
}

async function ensureSession() {
  if (sessionToken) {
    try {
      await post("/api/leave");
    } catch (error) {
      if (!error.message.includes("Session introuvable")) throw error;
      sessionToken = null;
    }
  }
  if (!sessionToken) {
    const response = await fetch("/api/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nickname: nicknameInput.value.trim(), language: locale }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t("toastNetwork"));
    sessionToken = data.token;
  }
  openEventStream();
}

startForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (state === "waiting") {
    try {
      await post("/api/leave");
      clearFeed();
      setState("ready");
    } catch {
      showToast(t("toastNetwork"));
    }
    return;
  }
  if (state === "matched") return;
  startButton.disabled = true;
  setState("connecting");
  try {
    await ensureSession();
    setState("waiting");
    await post("/api/match");
  } catch (error) {
    setState("ready");
    showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message);
  } finally {
    startButton.disabled = false;
  }
});

$("#next-button").addEventListener("click", async () => {
  $("#next-button").disabled = true;
  clearFeed();
  setState("waiting");
  try {
    await post("/api/match");
    showToast(t("toastNext"));
  } catch {
    setState("ready");
    showToast(t("toastNetwork"));
  } finally {
    $("#next-button").disabled = false;
  }
});

$("#block-button").addEventListener("click", async () => {
  $("#block-button").disabled = true;
  clearFeed();
  setState("waiting");
  try {
    await post("/api/block");
    showToast(t("toastBlocked"));
  } catch {
    setState("ready");
    showToast(t("toastNetwork"));
  } finally {
    $("#block-button").disabled = false;
  }
});

$("#report-button").addEventListener("click", () => reportDialog.showModal());
$("#close-report").addEventListener("click", () => reportDialog.close());
reportDialog.addEventListener("click", (event) => {
  if (event.target === reportDialog) reportDialog.close();
});
$("#report-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const category = new FormData(event.currentTarget).get("category");
  if (!category) {
    showToast(t("errorChooseReason"));
    return;
  }
  const submitButton = $("#submit-report");
  submitButton.disabled = true;
  try {
    await post("/api/report", { category });
    reportDialog.close();
    event.currentTarget.reset();
    clearFeed();
    setState("waiting");
    showToast(t("toastReported"));
  } catch (error) {
    showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message);
  } finally {
    submitButton.disabled = false;
  }
});

messageForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text || state !== "matched") return;
  messageInput.value = "";
  try {
    const result = await post("/api/message", { text });
    if (result.message) addMessage({ ...result.message, mine: true });
  } catch (error) {
    messageInput.value = text;
    showToast(error.message === "Failed to fetch" ? t("toastMessageError") : error.message);
  }
  messageInput.focus({ preventScroll: true });
});

languageSelect.addEventListener("change", () => {
  locale = languageSelect.value;
  localStorage.setItem("kay-language", locale);
  applyLanguage();
});

const presenceStream = new EventSource("/api/presence");
presenceStream.addEventListener("count", (event) => {
  updateOnlineCount(JSON.parse(event.data).count);
});
presenceStream.onerror = () => {
  onlineCount = null;
  onlineCountNumber.textContent = "—";
  onlineCountLabel.textContent = t("onlineMany");
};

installButton.hidden = window.matchMedia("(display-mode: standalone)").matches
  || navigator.standalone === true;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
});
installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    installDialog.showModal();
    return;
  }
  try {
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (choice.outcome === "accepted") installButton.hidden = true;
  } catch {
    showToast(t("toastInstallError"));
  }
});

applyLanguage();
