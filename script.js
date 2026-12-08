/* ========================================
   WHITE NOËL - CHARACTER GALLERY
   Responsive Character Carousel
======================================== */

(() => {
  const characters = Array.isArray(window.CHARACTERS) ? window.CHARACTERS : [];
  const characterList = document.getElementById("character-list");

  if (!characterList) return;

  characterList.innerHTML = "";

  if (characters.length === 0) {
    characterList.textContent = "등록된 캐릭터 데이터가 없습니다.";
    return;
  }

  characterList.classList.add("character-carousel");

  const viewport = document.createElement("div");
  viewport.className = "character-viewport";
  viewport.setAttribute("aria-label", "캐릭터 이미지");

  const track = document.createElement("div");
  track.className = "character-track";
  viewport.appendChild(track);

  const controls = document.createElement("div");
  controls.className = "carousel-controls";

  const prevButton = document.createElement("button");
  prevButton.type = "button";
  prevButton.className = "carousel-arrow";
  prevButton.textContent = "‹";
  prevButton.setAttribute("aria-label", "이전 캐릭터");

  const currentName = document.createElement("span");
  currentName.className = "carousel-current-name";
  currentName.setAttribute("aria-live", "polite");

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "carousel-arrow";
  nextButton.textContent = "›";
  nextButton.setAttribute("aria-label", "다음 캐릭터");

  controls.append(prevButton, currentName, nextButton);

  const detailsPanel = document.createElement("section");
  detailsPanel.className = "character-paper";
  detailsPanel.setAttribute("aria-live", "polite");
  detailsPanel.setAttribute("aria-label", "캐릭터 상세 정보");

  characterList.append(viewport, controls, detailsPanel);

  characters.forEach((character, index) => {
    const card = document.createElement("article");
    card.className = "character-card";

    const visual = document.createElement("button");
    visual.type = "button";
    visual.className = "character-visual";
    visual.setAttribute("aria-label", `${character.name || "캐릭터"} 선택`);
    visual.setAttribute("aria-pressed", "false");

    const image = document.createElement("img");
    image.src = character.image || "";
    image.alt = character.alt || character.name || "캐릭터 이미지";
    image.loading = index < 2 ? "eager" : "lazy";
    image.addEventListener("error", () => {
      console.error("캐릭터 이미지를 불러오지 못했습니다:", character.image);
    });

    const name = document.createElement("span");
    name.className = "character-name";
    name.textContent = character.name || `CHARACTER ${index + 1}`;

    visual.appendChild(image);
    card.append(visual, name);
    track.appendChild(card);
  });

  const cards = Array.from(track.children);
  let currentIndex = 0;
  let resizeFrame = 0;

  function updatePosition() {
    const activeCard = cards[currentIndex];
    if (!activeCard) return;

    const viewportCenter = viewport.clientWidth / 2;
    const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;
    track.style.transform = `translate3d(${viewportCenter - cardCenter}px, 0, 0)`;
  }

  function renderDetails(character, index) {
    detailsPanel.replaceChildren();

    const number = document.createElement("span");
    number.className = "paper-number";
    number.textContent = `ARCHIVE FILE / ${String(index + 1).padStart(2, "0")}`;

    const heading = document.createElement("h3");
    heading.textContent = character.name || `CHARACTER ${index + 1}`;

    const divider = document.createElement("div");
    divider.className = "paper-divider";

    const description = document.createElement("p");
    description.textContent =
      character.description || "캐릭터 소개를 추가할 수 있습니다.";

    detailsPanel.append(number, heading, divider, description);
  }

  function selectCharacter(index) {
    currentIndex = (index + characters.length) % characters.length;

    cards.forEach((card, cardIndex) => {
      const active = cardIndex === currentIndex;
      card.classList.toggle("is-active", active);
      const button = card.querySelector(".character-visual");
      if (button) button.setAttribute("aria-pressed", String(active));
    });

    const selected = characters[currentIndex];
    currentName.textContent = selected.name || `CHARACTER ${currentIndex + 1}`;
    renderDetails(selected, currentIndex);

    requestAnimationFrame(updatePosition);
  }

  cards.forEach((card, index) => {
    card.querySelector(".character-visual").addEventListener("click", () => {
      selectCharacter(index);
    });
  });

  prevButton.addEventListener("click", () => selectCharacter(currentIndex - 1));
  nextButton.addEventListener("click", () => selectCharacter(currentIndex + 1));

  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(updatePosition);
  });

  cards.forEach(card => {
    const image = card.querySelector("img");
    if (image) image.addEventListener("load", updatePosition);
  });

  selectCharacter(0);
})();



/* ========================================
   BGM PLAYER
======================================== */

const audio = document.getElementById("bgm");
const bgmTitle = document.getElementById("bgm-title");
const bgmToggle = document.getElementById("bgm-toggle");
const bgmPrev = document.getElementById("bgm-prev");
const bgmNext = document.getElementById("bgm-next");
const bgmVolume = document.getElementById("bgm-volume");

const tracks = [
  "1-Snowlight",
  "2-White Reverie",
  "3-Ivory Dream",
  "4-Somewhere in White",
  "5-Winter's Hush",
  "6-Fading White",
  "7-Melt Away",
  "8-After the Snowfall",
  "9-Softly, Nowhere"
];

let currentTrack = 0;

function loadTrack(index) {

  if (!audio) return;

  currentTrack = (index + tracks.length) % tracks.length;

  const trackName = tracks[currentTrack];

  audio.src = "./audio/audio/" + encodeURIComponent(trackName) + ".mp3";

  if (bgmTitle) {
    bgmTitle.textContent = trackName.replace(/^\d+-/, "");
  }

}

async function playTrack() {

  if (!audio) return;

  try {

    await audio.play();

    if (bgmToggle) {
      bgmToggle.textContent = "Ⅱ";
      bgmToggle.setAttribute("aria-label", "일시정지");
    }

  } catch (error) {

    console.error("BGM 재생 실패:", error);

  }

}

if (audio) {

  audio.volume = bgmVolume ? Number(bgmVolume.value) : 0.4;

  loadTrack(0);

  audio.addEventListener("ended", () => {
    loadTrack(currentTrack + 1);
    playTrack();
  });

}

if (bgmToggle && audio) {

  bgmToggle.addEventListener("click", () => {

    if (audio.paused) {

      playTrack();

    } else {

      audio.pause();
      bgmToggle.textContent = "▶";
      bgmToggle.setAttribute("aria-label", "재생");

    }

  });

}

if (bgmPrev) {

  bgmPrev.addEventListener("click", () => {
    loadTrack(currentTrack - 1);
    playTrack();
  });

}

if (bgmNext) {

  bgmNext.addEventListener("click", () => {
    loadTrack(currentTrack + 1);
    playTrack();
  });

}

if (bgmVolume && audio) {

  bgmVolume.addEventListener("input", () => {
    audio.volume = Number(bgmVolume.value);
  });

}
