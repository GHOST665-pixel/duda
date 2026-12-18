"use strict";

const emojiGroups = {
  smileys: [
    ["😀", "Rosto sorridente", "feliz alegre sorriso alegria"],
    ["😃", "Rosto sorridente com olhos grandes", "feliz animado sorriso"],
    ["😄", "Rosto sorridente com olhos sorridentes", "feliz risada alegre"],
    ["😁", "Rosto radiante", "feliz dentes sorriso"],
    ["😂", "Rosto chorando de rir", "risada kkk lol lágrimas engraçado"],
    ["🤣", "Rolando de rir", "risada kkk lol engraçado"],
    ["🙂", "Rosto levemente sorridente", "sorriso simples feliz"],
    ["🙃", "Rosto de cabeça para baixo", "ironia brincadeira sorriso"],
    ["😉", "Rosto piscando", "piscada brincadeira flerte"],
    ["😊", "Rosto sorridente e corado", "tímido feliz fofo sorriso"],
    ["😍", "Rosto com olhos de coração", "apaixonado amor adoro"],
    ["🥰", "Rosto sorridente com corações", "amor carinho apaixonado"],
    ["😘", "Rosto mandando beijo", "beijo carinho amor"],
    ["😋", "Rosto saboreando comida", "gostoso comida língua"],
    ["😎", "Rosto com óculos escuros", "legal estilo sol descolado"],
    ["🤔", "Rosto pensativo", "pensando dúvida hmm"],
    ["🤗", "Rosto abraçando", "abraço carinho feliz"],
    ["🤐", "Rosto com boca de zíper", "segredo silêncio quieto"],
    ["😴", "Rosto dormindo", "sono cansado zzz"],
    ["🥳", "Rosto festivo", "festa parabéns comemoração"],
    ["🥺", "Rosto suplicante", "por favor peninha fofo triste"],
    ["😢", "Rosto chorando", "triste lágrima choro"],
    ["😭", "Rosto chorando muito", "triste lágrimas choro soluço"],
    ["😡", "Rosto furioso", "raiva bravo irritado"],
    ["🤯", "Cabeça explodindo", "surpresa chocado mente"],
    ["😱", "Rosto gritando de medo", "medo susto chocado"],
    ["🫠", "Rosto derretendo", "calor vergonha derretido"],
    ["🫡", "Rosto saudando", "respeito sim senhor saudação"],
    ["🤡", "Rosto de palhaço", "palhaço brincadeira circo"],
    ["💀", "Caveira", "morte risada morri caveira"]
  ],
  gestures: [
    ["👍", "Polegar para cima", "joinha positivo concordo ok like"],
    ["👎", "Polegar para baixo", "negativo discordo não like"],
    ["👌", "Sinal de ok", "ok perfeito concordo mão"],
    ["✌️", "Mão em sinal de vitória", "paz vitória dois mão"],
    ["🤞", "Dedos cruzados", "sorte esperança mentira"],
    ["🫶", "Mãos formando coração", "amor carinho coração mãos"],
    ["🙏", "Mãos juntas", "obrigado oração por favor fé"],
    ["👏", "Mãos aplaudindo", "aplausos parabéns bravo"],
    ["🙌", "Mãos para cima", "comemoração glória aleluia"],
    ["💪", "Bíceps flexionado", "força treino academia forte"],
    ["👀", "Olhos", "olhando vendo observar curioso"],
    ["🧠", "Cérebro", "mente inteligente pensar ideia"]
  ],
  hearts: [
    ["❤️", "Coração vermelho", "amor paixão carinho"],
    ["🧡", "Coração laranja", "amor amizade carinho"],
    ["💛", "Coração amarelo", "amor amizade carinho"],
    ["💚", "Coração verde", "amor natureza carinho"],
    ["💙", "Coração azul", "amor confiança carinho"],
    ["💜", "Coração roxo", "amor carinho"],
    ["🖤", "Coração preto", "amor luto carinho"],
    ["🤍", "Coração branco", "amor paz carinho"],
    ["🤎", "Coração marrom", "amor carinho"],
    ["💔", "Coração partido", "triste término decepção amor"],
    ["💕", "Dois corações", "amor paixão carinho"],
    ["💖", "Coração brilhante", "amor brilho paixão"],
    ["💘", "Coração com flecha", "amor paixão cupido"],
    ["💯", "Cem pontos", "perfeito nota cem concordo"]
  ],
  objects: [
    ["🎉", "Cone de festa", "festa parabéns comemoração confete"],
    ["🎁", "Presente", "festa aniversário natal caixa"],
    ["🎈", "Balão", "festa aniversário comemoração"],
    ["🏆", "Troféu", "vitória prêmio campeão"],
    ["⚽", "Bola de futebol", "futebol esporte gol jogo"],
    ["🚀", "Foguete", "espaço decolar rápido tecnologia"],
    ["💡", "Lâmpada", "ideia luz pensamento"],
    ["📱", "Telefone celular", "celular smartphone iphone android"],
    ["💻", "Notebook", "computador trabalho tecnologia laptop"],
    ["📷", "Câmera", "foto fotografia imagem"],
    ["🔒", "Cadeado", "segurança privado bloqueado senha"],
    ["🔑", "Chave", "segurança acesso casa senha"],
    ["💰", "Saco de dinheiro", "dinheiro rico pagamento dólar"],
    ["⏰", "Despertador", "hora alarme tempo acordar"]
  ],
  nature: [
    ["🔥", "Fogo", "quente chamas literalmente sucesso"],
    ["⭐", "Estrela", "favorito brilho noite"],
    ["✨", "Brilhos", "magia brilho novo especial"],
    ["🌈", "Arco-íris", "cores chuva sol natureza"],
    ["☀️", "Sol", "calor dia verão natureza"],
    ["🌙", "Lua crescente", "noite sono lua natureza"],
    ["⚡", "Raio", "energia rápido trovão elétrico"],
    ["🌸", "Flor de cerejeira", "flor primavera natureza rosa"],
    ["🌵", "Cacto", "planta deserto natureza"],
    ["🍀", "Trevo de quatro folhas", "sorte planta natureza"],
    ["🐶", "Rosto de cachorro", "cão pet animal cachorro"],
    ["🐱", "Rosto de gato", "gato pet animal felino"],
    ["🦄", "Unicórnio", "magia fantasia cavalo animal"]
  ],
  food: [
    ["🍎", "Maçã vermelha", "fruta comida saúde apple"],
    ["🍕", "Pizza", "comida fatia queijo"],
    ["🍔", "Hambúrguer", "comida lanche carne"],
    ["🍟", "Batata frita", "comida lanche batata"],
    ["🍩", "Rosca doce", "donut comida doce sobremesa"],
    ["🍪", "Biscoito", "cookie comida doce sobremesa"],
    ["☕", "Café", "bebida quente café manhã"],
    ["🍺", "Caneca de cerveja", "bebida cerveja bar brinde"],
    ["🥑", "Abacate", "fruta comida saúde"],
    ["🍉", "Melancia", "fruta comida verão"]
  ]
};

const emojis = Object.entries(emojiGroups).flatMap(([category, items]) =>
  items.map(([char, name, keywords]) => ({ char, name, keywords, category }))
);

const customEmojis = [];
const platformConfig = {
  android: {
    folder: "google",
    package: "emoji-datasource-google",
    label: "Android",
    defaultNote: "Desenho usado no Android"
  },
  apple: {
    folder: "apple",
    package: "emoji-datasource-apple",
    label: "iPhone",
    defaultNote: "Desenho usado no iPhone"
  }
};

const elements = {
  search: document.querySelector("#emoji-search"),
  clearSearch: document.querySelector("#clear-search"),
  random: document.querySelector("#random-emoji"),
  name: document.querySelector("#emoji-name"),
  code: document.querySelector("#emoji-code"),
  grid: document.querySelector("#emoji-grid"),
  resultCount: document.querySelector("#result-count"),
  empty: document.querySelector("#empty-state"),
  emptyClear: document.querySelector("#empty-clear"),
  size: document.querySelector("#emoji-size"),
  sizeOutput: document.querySelector("#size-output"),
  copy: document.querySelector("#copy-emoji"),
  download: document.querySelector("#download-comparison"),
  status: document.querySelector("#comparison-status"),
  helpDialog: document.querySelector("#help-dialog"),
  helpOpen: document.querySelector("#help-open"),
  helpClose: document.querySelector("#help-close"),
  toast: document.querySelector("#toast")
};

let activeCategory = "all";
let currentEmoji = emojis[0];
let selectionVersion = 0;
let toastTimer;

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function emojiToCode(emoji) {
  return Array.from(emoji)
    .map((character) => character.codePointAt(0).toString(16))
    .join("-")
    .toLowerCase();
}

function codeForDisplay(code) {
  return code.split("-").map((part) => `U+${part.toUpperCase()}`).join(" ");
}

function allEmojis() {
  return [...emojis, ...customEmojis];
}

function findEmojiByCode(code) {
  return allEmojis().find((item) => emojiToCode(item.char) === code);
}

function getFilteredEmojis() {
  const query = normalizeText(elements.search.value);
  return allEmojis().filter((item) => {
    const inCategory = activeCategory === "all" || item.category === activeCategory;
    const searchableText = normalizeText(`${item.name} ${item.keywords} ${item.char}`);
    return inCategory && (!query || searchableText.includes(query));
  });
}

function getAssetCandidates(emoji) {
  const code = emojiToCode(emoji);
  const withoutVariation = code.replace(/-fe0f/g, "");
  const candidates = [code, withoutVariation];

  if (!code.includes("-")) {
    candidates.push(`${code}-fe0f`);
  }

  return [...new Set(candidates)];
}

function getAssetUrl(platform, code) {
  const config = platformConfig[platform];
  return `https://cdn.jsdelivr.net/npm/${config.package}@15.1.2/img/${config.folder}/64/${code}.png`;
}

function renderGallery() {
  const filtered = getFilteredEmojis();
  const fragment = document.createDocumentFragment();

  filtered.forEach((item) => {
    const code = emojiToCode(item.char);
    const button = document.createElement("button");
    const isSelected = code === emojiToCode(currentEmoji.char);

    button.type = "button";
    button.className = `emoji-choice${isSelected ? " is-selected" : ""}`;
    button.dataset.code = code;
    button.textContent = item.char;
    button.title = item.name;
    button.setAttribute("aria-label", item.name);
    button.setAttribute("aria-pressed", String(isSelected));
    fragment.appendChild(button);
  });

  elements.grid.replaceChildren(fragment);
  elements.grid.hidden = filtered.length === 0;
  elements.empty.hidden = filtered.length !== 0;
  elements.resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "emoji" : "emojis"}`;
}

function syncSelectedButton() {
  const selectedCode = emojiToCode(currentEmoji.char);
  elements.grid.querySelectorAll(".emoji-choice").forEach((button) => {
    const isSelected = button.dataset.code === selectedCode;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function updateCategoryButtons() {
  document.querySelectorAll(".category").forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function loadPlatformImage(platform, item, version) {
  const config = platformConfig[platform];
  const image = document.querySelector(`#${platform}-image`);
  const fallback = document.querySelector(`#${platform}-fallback`);
  const note = document.querySelector(`#${platform}-note`);
  const candidates = getAssetCandidates(item.char);
  let candidateIndex = 0;

  image.alt = `${item.name} no ${config.label}`;
  image.classList.add("is-loading");
  image.hidden = false;
  fallback.hidden = true;
  note.classList.remove("is-error");
  note.textContent = config.defaultNote;

  function tryNextImage() {
    if (version !== selectionVersion) return;

    if (candidateIndex >= candidates.length) {
      image.hidden = true;
      image.classList.remove("is-loading");
      fallback.textContent = item.char;
      fallback.hidden = false;
      note.textContent = "Arte indisponível; exibindo o emoji deste aparelho";
      note.classList.add("is-error");
      return;
    }

    const code = candidates[candidateIndex];
    image.onload = () => {
      if (version !== selectionVersion) return;
      image.classList.remove("is-loading");
    };
    image.onerror = () => {
      if (version !== selectionVersion) return;
      candidateIndex += 1;
      tryNextImage();
    };
    image.src = getAssetUrl(platform, code);
  }

  tryNextImage();
}

function updateComparison(item, announce = true) {
  currentEmoji = item;
  selectionVersion += 1;
  const code = emojiToCode(item.char);

  elements.name.textContent = item.name;
  elements.code.textContent = codeForDisplay(code);
  loadPlatformImage("android", item, selectionVersion);
  loadPlatformImage("apple", item, selectionVersion);
  syncSelectedButton();

  if (announce) {
    elements.status.textContent = `${item.name} selecionado. Comparando Android e iPhone.`;
  }
}

function selectEmoji(item, options = {}) {
  updateComparison(item);

  if (options.clearFilters) {
    activeCategory = "all";
    elements.search.value = "";
    elements.clearSearch.hidden = true;
    updateCategoryButtons();
    renderGallery();
  }
}

function extractEmoji(value) {
  if (!value || !/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(value)) {
    return null;
  }

  let graphemes;
  if (typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter("pt-BR", { granularity: "grapheme" });
    graphemes = Array.from(segmenter.segment(value), (part) => part.segment);
  } else {
    graphemes = Array.from(value);
  }

  return graphemes.find((part) => /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(part)) || null;
}

function findOrCreateEmoji(char) {
  const normalizedCode = emojiToCode(char);
  const existing = allEmojis().find((item) => {
    const itemCode = emojiToCode(item.char);
    return itemCode === normalizedCode || itemCode.replace(/-fe0f/g, "") === normalizedCode.replace(/-fe0f/g, "");
  });

  if (existing) return existing;

  const custom = {
    char,
    name: `Emoji ${char}`,
    keywords: char,
    category: "custom"
  };
  customEmojis.push(custom);
  return custom;
}

function clearFilters() {
  activeCategory = "all";
  elements.search.value = "";
  elements.clearSearch.hidden = true;
  updateCategoryButtons();
  renderGallery();
  elements.search.focus();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2800);
}

async function copyCurrentEmoji() {
  const text = currentEmoji.char;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // O método alternativo abaixo também cobre navegadores que negam esta permissão.
    }
  }

  if (!copied) {
    try {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = text;
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      copied = document.execCommand("copy");
      temporaryInput.remove();
    } catch {
      copied = false;
    }
  }

  if (copied) {
    showToast(`${text} copiado para a área de transferência`);
  } else {
    showToast(`Não foi possível copiar automaticamente. O emoji é ${text}`);
  }
}

function loadImageForCanvas(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Não foi possível carregar uma das artes."));
    image.src = url;
  });
}

function roundedRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function fitCanvasText(context, text, maxWidth, initialSize) {
  let size = initialSize;
  do {
    context.font = `700 ${size}px Manrope, sans-serif`;
    if (context.measureText(text).width <= maxWidth) break;
    size -= 2;
  } while (size > 24);
  return size;
}

async function downloadComparison() {
  const buttonText = elements.download.querySelector("span");
  elements.download.disabled = true;
  buttonText.textContent = "Preparando...";

  try {
    if (document.fonts) await document.fonts.ready;

    const [androidImage, appleImage] = await Promise.all([
      loadImageForCanvas(document.querySelector("#android-image").src),
      loadImageForCanvas(document.querySelector("#apple-image").src)
    ]);

    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 920;
    const context = canvas.getContext("2d");
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.fillStyle = "#f4f7f5";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = "#188a52";
    context.beginPath();
    context.arc(84, 65, 19, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 0.9;
    context.fillStyle = "#3569d4";
    roundedRect(context, 88, 43, 40, 44, 20);
    context.fill();
    context.globalAlpha = 1;

    context.fillStyle = "#1b2821";
    context.font = "800 26px Manrope, sans-serif";
    context.fillText("Lado a lado", 146, 75);

    fitCanvasText(context, currentEmoji.name, 1230, 48);
    context.fillText(currentEmoji.name, 70, 155);
    context.fillStyle = "#66736c";
    context.font = "400 19px Consolas, monospace";
    context.fillText(codeForDisplay(emojiToCode(currentEmoji.char)), 70, 195);

    const panelY = 240;
    const panelWidth = 615;
    const panelHeight = 540;
    const panels = [
      { x: 70, color: "#edf7f1", dot: "#188a52", title: "Android", maker: "Google", image: androidImage, note: "Desenho usado no Android" },
      { x: 715, color: "#f0f4fd", dot: "#3569d4", title: "iPhone", maker: "Apple", image: appleImage, note: "Desenho usado no iPhone" }
    ];

    panels.forEach((panel) => {
      context.fillStyle = panel.color;
      roundedRect(context, panel.x, panelY, panelWidth, panelHeight, 28);
      context.fill();

      context.fillStyle = panel.dot;
      context.beginPath();
      context.arc(panel.x + 43, panelY + 52, 7, 0, Math.PI * 2);
      context.fill();

      context.fillStyle = "#1b2821";
      context.font = "800 25px Manrope, sans-serif";
      context.fillText(panel.title, panel.x + 62, panelY + 61);
      context.fillStyle = "#66736c";
      context.font = "500 19px Manrope, sans-serif";
      context.fillText(panel.maker, panel.x + panelWidth - 115, panelY + 60);

      const imageSize = 290;
      context.drawImage(
        panel.image,
        panel.x + (panelWidth - imageSize) / 2,
        panelY + 105,
        imageSize,
        imageSize
      );

      context.fillStyle = "#66736c";
      context.font = "400 18px Manrope, sans-serif";
      context.textAlign = "center";
      context.fillText(panel.note, panel.x + panelWidth / 2, panelY + 470);
      context.textAlign = "left";
    });

    context.fillStyle = "#66736c";
    context.font = "400 17px Manrope, sans-serif";
    context.fillText("Comparação no padrão Emoji 15.1 · Imagens de Google e Apple via Emoji Data", 70, 850);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Não foi possível gerar a imagem.");

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `comparacao-${emojiToCode(currentEmoji.char)}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Comparação baixada em PNG");
  } catch (error) {
    showToast("Não foi possível baixar. Verifique sua conexão e tente novamente.");
  } finally {
    elements.download.disabled = false;
    buttonText.textContent = "Baixar comparação";
  }
}

elements.search.addEventListener("input", () => {
  const value = elements.search.value;
  const pastedEmoji = extractEmoji(value);

  elements.clearSearch.hidden = value.length === 0;

  if (pastedEmoji) {
    const item = findOrCreateEmoji(pastedEmoji);
    selectEmoji(item, { clearFilters: true });
    return;
  }

  activeCategory = "all";
  updateCategoryButtons();
  renderGallery();
});

elements.search.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && elements.search.value) {
    clearFilters();
  }
});

elements.clearSearch.addEventListener("click", clearFilters);
elements.emptyClear.addEventListener("click", clearFilters);

document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    elements.search.value = "";
    elements.clearSearch.hidden = true;
    updateCategoryButtons();
    renderGallery();
  });
});

elements.grid.addEventListener("click", (event) => {
  const button = event.target.closest(".emoji-choice");
  if (!button) return;
  const item = findEmojiByCode(button.dataset.code);
  if (item) selectEmoji(item);
});

elements.random.addEventListener("click", () => {
  const available = getFilteredEmojis();
  const choices = available.length ? available : emojis;
  let next = currentEmoji;

  if (choices.length > 1) {
    do {
      next = choices[Math.floor(Math.random() * choices.length)];
    } while (emojiToCode(next.char) === emojiToCode(currentEmoji.char));
  } else {
    next = choices[0];
  }

  if (!available.length) {
    selectEmoji(next, { clearFilters: true });
  } else {
    selectEmoji(next);
  }
});

elements.size.addEventListener("input", () => {
  const size = Number(elements.size.value);
  document.documentElement.style.setProperty("--emoji-size", `${size}px`);
  elements.sizeOutput.textContent = `${size} px`;
  elements.size.setAttribute("aria-valuetext", `${size} pixels`);
});

elements.copy.addEventListener("click", copyCurrentEmoji);
elements.download.addEventListener("click", downloadComparison);

elements.helpOpen.addEventListener("click", () => {
  if (typeof elements.helpDialog.showModal === "function") {
    elements.helpDialog.showModal();
  } else {
    elements.helpDialog.setAttribute("open", "");
  }
});

elements.helpClose.addEventListener("click", () => elements.helpDialog.close());
elements.helpDialog.addEventListener("click", (event) => {
  if (event.target === elements.helpDialog) elements.helpDialog.close();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elements.search.focus();
  }
});

renderGallery();
updateComparison(currentEmoji, false);
