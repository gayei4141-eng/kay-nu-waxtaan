const translations = {
  fr: {
    private: "Anonyme par défaut", eyebrow: "LE SÉNÉGAL SE RENCONTRE ICI",
    themeDark: "Activer le mode sombre", themeLight: "Activer le mode clair",
    onlineOne: "visiteur en ligne", onlineMany: "visiteurs en ligne",
    quizButton: "Quiz", quizTitle: "Quiz", quizSubtitle: "5 questions pour tester tes connaissances",
    quizPickCategory: "Choisis une catégorie", quizCategorySubtitle: "Choisis un thème pour jouer ensemble.",
    quizCancel: "Retour à la conversation",
    quizQuestion: "Question", quizYourScore: "Toi", quizPartnerScore: "L’autre joueur",
    quizChoose: "Choisis une réponse.", quizSending: "Envoi de ta réponse…",
    quizWaiting: "Réponse envoyée. En attente de l’autre joueur…", quizCorrect: "Bonne réponse !",
    quizIncorrect: "Pas tout à fait…", quizRightAnswer: "La bonne réponse :", quizFinished: "Quiz terminé",
    quizTie: "Égalité !", quizWin: "Bravo, tu as gagné !", quizLoss: "L’autre joueur a gagné cette fois.",
    quizQuit: "Quitter le quiz", quizReturn: "Retour à la conversation",
    quizStartError: "Le quiz n’a pas pu démarrer.", quizAnswerError: "Ta réponse n’a pas pu être envoyée.",
    quizStopError: "Le quiz n’a pas pu être fermé.",
    supportButton: "Soutenir par Wave", supportTitle: "Soutenir Kay Ñu Waxtaan",
    supportCopy: "Merci de soutenir le projet. Le versement se fait directement dans l’application Wave.",
    waveNumberLabel: "Numéro Wave", waveSafety: "Dans Wave, saisis ce numéro et vérifie le nom du bénéficiaire avant de confirmer.",
    waveCopyButton: "Copier le numéro", waveCopied: "Numéro Wave copié.", waveManualCopy: "Sélectionne le numéro pour le copier.",
    feedbackButton: "Proposer une amélioration", feedbackTitle: "Que devrait-on améliorer ?",
    feedbackCopy: "Partage une idée pour rendre le site meilleur. Ta suggestion est envoyée anonymement.",
    feedbackLabel: "Ta suggestion", feedbackPlaceholder: "Écris ton idée ici…",
    feedbackPrivacy: "N’ajoute pas ton nom, ton numéro ou d’autres informations personnelles.",
    feedbackSubmit: "Envoyer la suggestion", feedbackSuccess: "Merci ! Ta suggestion anonyme a bien été envoyée.",
    feedbackError: "La suggestion n’a pas pu être envoyée. Réessaie dans un instant.",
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
    themeDark: "Dugg ci mode guddi", themeLight: "Dugg ci mode bëccëg",
    onlineOne: "nit ci site bi", onlineMany: "nit ñi ci site bi",
    quizButton: "Quiz", quizTitle: "Quiz", quizSubtitle: "5 laaj ngir xam li nga xam",
    quizPickCategory: "Tànnal benn xeet", quizCategorySubtitle: "Tànnal benn tema ngir ngeen foote ñaar.",
    quizCancel: "Delluwaat ci waxtaan bi",
    quizQuestion: "Laaj", quizYourScore: "Yaw", quizPartnerScore: "Nit ki",
    quizChoose: "Tànnal benn tontu.", quizSending: "Yónnee nañu sa tontu…",
    quizWaiting: "Sa tontu dem na. Nu ngi xaar tontu nit ki…", quizCorrect: "Tontu bi dëgg la!",
    quizIncorrect: "Déedéet, tontu bi dëggul.", quizRightAnswer: "Tontu bu dëgg bi:",
    quizFinished: "Quiz bi jeex na", quizTie: "Yéegoo ngeen!", quizWin: "Ndaxal, yaa moom ndam li!",
    quizLoss: "Nit ki moo am ndam li léegi.", quizQuit: "Taxawal quiz bi",
    quizReturn: "Delluwaat ci waxtaan bi", quizStartError: "Quiz bi mëneesula tàmbali.",
    quizAnswerError: "Sa tontu bi mëneesula yónnee.", quizStopError: "Quiz bi mëneesula tëj.",
    supportButton: "Ndimbal ak Wave", supportTitle: "Ndimbal Kay Ñu Waxtaan",
    supportCopy: "Jërëjëf ci sa ndimbal. Yónnee xaalis bi ci app Wave.",
    waveNumberLabel: "Nimero Wave", waveSafety: "Ci Wave, bindal nimero bii te seetal turu ki ngay yónnee xaalis.",
    waveCopyButton: "Tëye nimero bi", waveCopied: "Nimero Wave bi tëye nañu.", waveManualCopy: "Tànnal nimero bi ngir nga kopiye ko.",
    feedbackButton: "Wax nu luñu wara soppi", feedbackTitle: "Lan lañu wara gënal ?",
    feedbackCopy: "Yónneel xalaat bu gënal site bi. Sa xalaat dina dem ci lu nëbbu tur.",
    feedbackLabel: "Sa xalaat", feedbackPlaceholder: "Bindal sa xalaat fii…",
    feedbackPrivacy: "Bul bindal sa tur, nimero telefon walla xibaaru bopp.",
    feedbackSubmit: "Yónnee xalaat bi", feedbackSuccess: "Jërëjëf ! Sa xalaat dem na ci lu nëbbu tur.",
    feedbackError: "Xalaat bi mëneesula yónnee. Jéemaat ci kanam.",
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

const quizCategories = [
  {
    id: "senegal", icon: "🇸🇳",
    name: { fr: "Sénégal", wo: "Senegaal" },
    description: { fr: "Culture et repères du pays", wo: "Xibaar ci Senegaal" },
  },
  {
    id: "geography", icon: "🗺️",
    name: { fr: "Géographie", wo: "Geografii" },
    description: { fr: "Villes, régions et paysages", wo: "Dëkk, région ak barab" },
  },
  {
    id: "wolof", icon: "💬",
    name: { fr: "Wolof", wo: "Wolof" },
    description: { fr: "Mots et expressions", wo: "Baat ak wax" },
  },
  {
    id: "football", icon: "⚽",
    name: { fr: "Football", wo: "Footbal" },
    description: { fr: "Les Lions, la CAN et ses dates", wo: "Gaayi, CAN ak jamono yu mag" },
  },
  {
    id: "music", icon: "🎵",
    name: { fr: "Musique & culture", wo: "Woy ak aada" },
    description: { fr: "Artistes, rythmes et instruments", wo: "Woykat, rythme ak instrument" },
  },
];

const $ = (selector) => document.querySelector(selector);
const languageSelect = $("#language");
const startForm = $("#start-form");
const startButton = $("#start-button");
const nicknameInput = $("#nickname");
const controls = $("#chat-controls");
const messageForm = $("#message-form");
const quizPanel = $("#quiz-panel");
const quizButton = $("#quiz-button");
const messageInput = $("#message-input");
const chatFeed = $("#chat-feed");
const statusIndicator = $("#status-indicator");
const statusText = $("#status-text");
const toast = $("#toast");
const reportDialog = $("#report-dialog");
const installButton = $("#install-button");
const installDialog = $("#install-dialog");
const supportDialog = $("#support-dialog");
const feedbackDialog = $("#feedback-dialog");
const feedbackForm = $("#feedback-form");
const feedbackMessage = $("#feedback-message");
const waveNumber = $("#wave-number");
const onlineCountNumber = $("#online-count-number");
const onlineCountLabel = $("#online-count-label");
const themeButton = $("#theme-button");
let locale = localStorage.getItem("kay-language") === "wo" ? "wo" : "fr";
const savedTheme = localStorage.getItem("kay-theme");
let theme = savedTheme === "light" || savedTheme === "dark"
  ? savedTheme
  : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
let sessionToken = null;
let eventStream = null;
let state = "ready";
let currentPartner = "";
let toastTimer;
let deferredInstallPrompt = null;
let onlineCount = null;
let quizActive = false;
let activeQuizView = null;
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

function applyTheme() {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeButton.querySelector("span").textContent = isDark ? "☀️" : "🌙";
  const label = t(isDark ? "themeLight" : "themeDark");
  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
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
  applyTheme();
  if (activeQuizView?.type === "categories") renderQuizCategories();
  else if (activeQuizView) renderQuiz(activeQuizView.data, activeQuizView.isResult);
}

function setState(nextState) {
  state = nextState;
  const isActive = state === "waiting" || state === "matched";
  controls.hidden = state !== "matched" || quizActive;
  startForm.hidden = quizActive;
  chatFeed.hidden = quizActive;
  quizPanel.hidden = !quizActive;
  startForm.classList.toggle("active", isActive);
  nicknameInput.disabled = isActive;
  startButton.hidden = state === "matched";
  messageForm.hidden = state !== "matched" || quizActive;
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

function addQuizText(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function startQuiz(categoryId, button) {
  quizPanel.querySelectorAll(".quiz-category").forEach((categoryButton) => {
    categoryButton.disabled = true;
  });
  button.disabled = true;
  post("/api/quiz/start", { category: categoryId }).catch((error) => {
    closeQuiz();
    showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message || t("quizStartError"));
  });
}

function renderQuizCategories() {
  quizActive = true;
  activeQuizView = { type: "categories" };
  setState("matched");
  quizPanel.replaceChildren();

  const header = document.createElement("div");
  header.append(
    addQuizText("h2", "quiz-title", t("quizPickCategory")),
    addQuizText("p", "quiz-subtitle", t("quizCategorySubtitle")),
  );
  quizPanel.append(header);

  const grid = document.createElement("div");
  grid.className = "quiz-category-grid";
  quizCategories.forEach((category) => {
    const button = document.createElement("button");
    button.className = "quiz-category";
    button.type = "button";
    const icon = addQuizText("span", "quiz-category-icon", category.icon);
    icon.setAttribute("aria-hidden", "true");
    const details = document.createElement("span");
    details.className = "quiz-category-details";
    details.append(
      addQuizText("strong", "quiz-category-name", category.name[locale] || category.name.fr),
      addQuizText("small", "quiz-category-description", category.description[locale] || category.description.fr),
    );
    button.append(icon, details);
    button.addEventListener("click", () => startQuiz(category.id, button));
    grid.append(button);
  });
  quizPanel.append(grid);

  const cancelButton = addQuizText("button", "quiz-exit", t("quizCancel"));
  cancelButton.type = "button";
  cancelButton.addEventListener("click", closeQuiz);
  quizPanel.append(cancelButton);
}

function renderQuiz(data, isResult) {
  quizActive = true;
  activeQuizView = { type: "game", data, isResult };
  setState("matched");
  quizPanel.replaceChildren();

  const header = document.createElement("div");
  header.className = "quiz-header";
  const heading = document.createElement("div");
  heading.append(
    addQuizText("h2", "quiz-title", `${t("quizTitle")} · ${quizCategories.find((category) => category.id === data.category)?.name[locale] || data.category}`),
    addQuizText("p", "quiz-subtitle", t("quizSubtitle")),
  );
  header.append(
    heading,
    addQuizText("span", "quiz-progress", `${t("quizQuestion")} ${data.index + 1}/${data.total}`),
  );
  quizPanel.append(header);

  const scores = document.createElement("div");
  scores.className = "quiz-scores";
  scores.append(
    addQuizText("span", "quiz-score", `${t("quizYourScore")}: ${data.scores.mine}`),
    addQuizText("span", "quiz-score", `${t("quizPartnerScore")}: ${data.scores.opponent}`),
  );
  quizPanel.append(scores);
  quizPanel.append(addQuizText("p", "quiz-prompt", data.prompt[locale] || data.prompt.fr));

  const options = document.createElement("div");
  options.className = "quiz-options";
  const answerButtons = data.options.map((option, index) => {
    const button = addQuizText("button", "quiz-option", option[locale] || option.fr);
    button.type = "button";
    if (isResult && index === data.correctIndex) button.classList.add("is-correct");
    if (isResult && index === data.selectedAnswer && !data.mineCorrect) button.classList.add("is-incorrect");
    if (!isResult && index === data.selectedAnswer) button.classList.add("is-selected");
    button.disabled = isResult || data.hasAnswered;
    options.append(button);
    return button;
  });
  quizPanel.append(options);

  const status = addQuizText("p", "quiz-status", "");
  status.setAttribute("role", "status");
  if (isResult) {
    status.textContent = data.mineCorrect ? t("quizCorrect") : t("quizIncorrect");
    quizPanel.append(addQuizText(
      "p",
      "quiz-answer",
      `${t("quizRightAnswer")} ${data.options[data.correctIndex][locale] || data.options[data.correctIndex].fr}`,
    ));
    if (data.finished) {
      const outcome = data.scores.mine === data.scores.opponent
        ? t("quizTie")
        : data.scores.mine > data.scores.opponent ? t("quizWin") : t("quizLoss");
      quizPanel.append(addQuizText("p", "quiz-outcome", `${t("quizFinished")} — ${outcome}`));
    }
  } else {
    status.textContent = data.hasAnswered ? t("quizWaiting") : t("quizChoose");
    if (!data.hasAnswered) {
      answerButtons.forEach((button, index) => {
        button.addEventListener("click", async () => {
          answerButtons.forEach((answerButton) => { answerButton.disabled = true; });
          status.textContent = t("quizSending");
          try {
            await post("/api/quiz/answer", { answerIndex: index });
          } catch (error) {
            if (quizPanel.contains(status)) {
              answerButtons.forEach((answerButton) => { answerButton.disabled = false; });
              status.textContent = t("quizChoose");
            }
            showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message || t("quizAnswerError"));
          }
        });
      });
    } else if (data.selectedAnswer !== null) {
      answerButtons[data.selectedAnswer]?.classList.add("is-selected");
    }
  }
  quizPanel.append(status);

  const quitButton = addQuizText("button", "quiz-exit", data.finished ? t("quizReturn") : t("quizQuit"));
  quitButton.type = "button";
  quitButton.addEventListener("click", async () => {
    quitButton.disabled = true;
    try {
      await post("/api/quiz/stop");
    } catch (error) {
      quitButton.disabled = false;
      showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message || t("quizStopError"));
    }
  });
  quizPanel.append(quitButton);
}

function closeQuiz() {
  quizActive = false;
  activeQuizView = null;
  quizPanel.replaceChildren();
  setState(state);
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
  quizActive = false;
  activeQuizView = null;
  quizPanel.replaceChildren();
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
  eventStream.addEventListener("quiz-question", (event) => renderQuiz(JSON.parse(event.data), false));
  eventStream.addEventListener("quiz-result", (event) => renderQuiz(JSON.parse(event.data), true));
  eventStream.addEventListener("quiz-ended", closeQuiz);
  eventStream.addEventListener("peer-left", () => {
    clearFeed();
    closeQuiz();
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

  quizButton.addEventListener("click", renderQuizCategories);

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

themeButton.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("kay-theme", theme);
  applyTheme();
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

$("#support-open").addEventListener("click", () => supportDialog.showModal());
$("#feedback-open").addEventListener("click", () => feedbackDialog.showModal());
$("#close-feedback").addEventListener("click", () => feedbackDialog.close());
feedbackDialog.addEventListener("click", (event) => {
  if (event.target === feedbackDialog) feedbackDialog.close();
});

$("#copy-wave-number").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("+221769298455");
    showToast(t("waveCopied"));
  } catch {
    waveNumber.focus();
    waveNumber.select();
    showToast(t("waveManualCopy"));
  }
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = feedbackMessage.value.trim();
  if (message.length < 10 || message.length > 1000) {
    showToast(t("feedbackError"));
    return;
  }
  const submitButton = $("#submit-feedback");
  submitButton.disabled = true;
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t("feedbackError"));
    feedbackDialog.close();
    feedbackForm.reset();
    showToast(t("feedbackSuccess"));
  } catch (error) {
    showToast(error.message === "Failed to fetch" ? t("toastNetwork") : error.message || t("feedbackError"));
  } finally {
    submitButton.disabled = false;
  }
});

applyLanguage();
