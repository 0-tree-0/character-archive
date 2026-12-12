/* ========================================
   WHITE NOËL - MAIN IMAGE POPUP
======================================== */

const mainPopup = document.getElementById("main-popup");
const mainPopupEnter = document.getElementById("main-popup-enter");
const characterSection = document.getElementById("characters");

function closeMainPopup() {
  if (!mainPopup || mainPopup.hidden) return;

  mainPopup.hidden = true;
  document.body.classList.remove("popup-open");

  if (characterSection) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      characterSection.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  }
}

if (mainPopup && mainPopupEnter) {
  document.body.classList.add("popup-open");
  mainPopupEnter.addEventListener("click", closeMainPopup);
}

/* ========================================
   WHITE NOËL - CHARACTER GALLERY
   Two-column archive with consistent presentation for every character
======================================== */

const characters = Array.isArray(window.CHARACTERS)
  ? window.CHARACTERS
  : [];

const characterList = document.getElementById("character-list");

if (characterList) {
  characterList.innerHTML = "";
  characterList.classList.add("character-carousel");

  if (characters.length === 0) {
    characterList.textContent = "등록된 캐릭터 데이터가 없습니다.";
  } else {
    // 좌측 기록 패널 + 우측 캐러셀을 하나의 레이아웃으로 구성
    const layout = document.createElement("div");
    layout.className = "character-layout";

    const infoColumn = document.createElement("aside");
    infoColumn.className = "character-info-column";

    const detailsPanel = document.createElement("section");
    detailsPanel.className = "character-paper";
    detailsPanel.setAttribute("aria-live", "polite");
    infoColumn.appendChild(detailsPanel);

    const carouselColumn = document.createElement("div");
    carouselColumn.className = "character-carousel-column";

    const viewport = document.createElement("div");
    viewport.className = "character-viewport";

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

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "carousel-arrow";
    nextButton.textContent = "›";
    nextButton.setAttribute("aria-label", "다음 캐릭터");

    controls.append(prevButton, currentName, nextButton);
    carouselColumn.append(viewport, controls);
    layout.append(infoColumn, carouselColumn);
    characterList.appendChild(layout);

    let currentIndex = 0;

    characters.forEach((character, index) => {
      const card = document.createElement("article");
      card.className = "character-card";

      const visual = document.createElement("button");
      visual.type = "button";
      visual.className = "character-visual";
      visual.setAttribute("aria-label", character.name + " 선택");

      const image = document.createElement("img");
      image.src = character.image;
      image.alt = character.alt || character.name;
      image.loading = index < 3 ? "eager" : "lazy";
      image.addEventListener("error", () => {
        console.error("이미지를 불러오지 못했습니다:", character.image);
      });

      const name = document.createElement("span");
      name.className = "character-name";
      name.textContent = character.name;

      visual.appendChild(image);
      card.append(visual, name);
      track.appendChild(card);

      visual.addEventListener("click", () => selectCharacter(index));
    });

    const cards = Array.from(track.children);

    function updatePosition() {
      const activeCard = cards[currentIndex];
      if (!activeCard) return;

      const offset =
        viewport.clientWidth / 2 -
        (activeCard.offsetLeft + activeCard.offsetWidth / 2);

      track.style.transform = `translateX(${offset}px)`;
    }

    function renderDetails(character, index) {
      detailsPanel.innerHTML = "";

      const number = document.createElement("span");
      number.className = "paper-number";
      number.textContent =
        "ARCHIVE FILE / " + String(index + 1).padStart(2, "0");

      const heading = document.createElement("h3");
      heading.textContent = character.name;

      const line = document.createElement("div");
      line.className = "paper-divider";

      const description = document.createElement("p");
      description.className = "character-comment";
      description.textContent =
        character.description || "캐릭터 소개를 추가할 수 있습니다.";

      detailsPanel.append(number, heading, line, description);
    }

    function selectCharacter(index) {
      currentIndex = (index + characters.length) % characters.length;

      cards.forEach((card, i) => {
        const active = i === currentIndex;
        card.classList.toggle("is-active", active);
        const button = card.querySelector(".character-visual");
        button.setAttribute("aria-pressed", String(active));
      });

      const character = characters[currentIndex];
      const factionByCharacter = {
        "권이헌": "REVERIE", "이로운": "REVERIE", "한유담": "REVERIE", "남도하": "REVERIE", "남도혁": "REVERIE",
        "차도진": "REGRET", "주형진": "REGRET",
        "윤시우": "CELESTE", "강태오": "CELESTE", "서이현": "CELESTE",
        "준태향": "DELIGHT", "SNOW": "DELIGHT"
      };
      currentName.textContent = factionByCharacter[character.name] || character.name;
      renderDetails(character, currentIndex);

      requestAnimationFrame(updatePosition);
    }

    prevButton.addEventListener("click", () => selectCharacter(currentIndex - 1));
    nextButton.addEventListener("click", () => selectCharacter(currentIndex + 1));

    let resizeFrame;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(updatePosition);
    });

    selectCharacter(0);
    window.addEventListener("load", updatePosition);
  }
}


/* ========================================
   BGM PLAYER — autoplay attempt + browser-policy fallback
======================================== */

const audio = document.getElementById("bgm");
const bgmTitle = document.getElementById("bgm-title");
const bgmToggle = document.getElementById("bgm-toggle");
const bgmPrev = document.getElementById("bgm-prev");
const bgmNext = document.getElementById("bgm-next");
const bgmVolume = document.getElementById("bgm-volume");
const bgmOpen = document.getElementById("bgm-open");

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
let autoplayStarted = false;
let autoplayFallbackBound = false;

function updateBgmButton(isPlaying) {
  if (!bgmToggle) return;
  const icon = bgmToggle.querySelector(".bgm-play-icon");
  const label = bgmToggle.querySelector(".bgm-play-label");
  if (icon) icon.textContent = isPlaying ? "Ⅱ" : "▶";
  if (label) label.textContent = isPlaying ? "일시정지" : "재생";
  bgmToggle.setAttribute("aria-label", isPlaying ? "일시정지" : "재생");
}

function loadTrack(index) {
  if (!audio) return;

  currentTrack = (index + tracks.length) % tracks.length;
  const trackName = tracks[currentTrack];
  audio.src = "./audio/audio/" + encodeURIComponent(trackName) + ".mp3";
  audio.load();

  if (bgmTitle) {
    bgmTitle.textContent = trackName.replace(/^\d+-/, "");
  }
}

async function playTrack() {
  if (!audio) return false;

  try {
    await audio.play();
    autoplayStarted = true;
    updateBgmButton(true);
    return true;
  } catch (error) {
    updateBgmButton(false);
    if (bgmTitle) bgmTitle.textContent = error && error.name === "NotAllowedError" ? "재생 버튼을 눌러주세요" : "음원을 불러오지 못했습니다";
    console.error("BGM playback failed:", error);
    return false;
  }
}

function bindAutoplayFallback() {
  if (autoplayFallbackBound) return;
  autoplayFallbackBound = true;

  const startOnFirstGesture = async () => {
    if (!audio || !audio.paused) {
      removeFallbackListeners();
      return;
    }
    const started = await playTrack();
    if (started) removeFallbackListeners();
  };

  function removeFallbackListeners() {
    document.removeEventListener("pointerdown", startOnFirstGesture, true);
    document.removeEventListener("touchstart", startOnFirstGesture, true);
    document.removeEventListener("keydown", startOnFirstGesture, true);
  }

  document.addEventListener("pointerdown", startOnFirstGesture, true);
  document.addEventListener("touchstart", startOnFirstGesture, true);
  document.addEventListener("keydown", startOnFirstGesture, true);
}

if (audio) {
  audio.volume = bgmVolume ? Number(bgmVolume.value) : 0.4;
  audio.preload = "auto";
  loadTrack(0);

  audio.addEventListener("error", () => {
    if (bgmTitle) bgmTitle.textContent = "음원을 불러오지 못했습니다";
  });

  audio.addEventListener("ended", () => {
    if (playlistShuffle && tracks.length > 1) {
      let nextTrack = currentTrack;
      while (nextTrack === currentTrack) nextTrack = Math.floor(Math.random() * tracks.length);
      loadTrack(nextTrack);
    } else loadTrack(currentTrack + 1);
    playTrack();
  });
}

if (bgmToggle && audio) {
  bgmToggle.addEventListener("click", () => {
    if (audio.paused) {
      playTrack();
    } else {
      audio.pause();
      updateBgmButton(false);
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
    if (playlistShuffle && tracks.length > 1) {
      let nextTrack = currentTrack;
      while (nextTrack === currentTrack) nextTrack = Math.floor(Math.random() * tracks.length);
      loadTrack(nextTrack);
    } else loadTrack(currentTrack + 1);
    playTrack();
  });
}

if (bgmVolume && audio) {
  bgmVolume.addEventListener("input", () => {
    audio.volume = Number(bgmVolume.value);
  });
   if (bgmOpen) {
  bgmOpen.addEventListener("click", () => {
const player = document.querySelector(".bgm-player");
if (!player) return;

const isCollapsed = player.classList.toggle("is-collapsed");
if (!isCollapsed && audio && audio.paused) playTrack();

    bgmOpen.setAttribute("aria-expanded", String(!isCollapsed));
    bgmOpen.setAttribute(
      "aria-label",
      isCollapsed ? "음악 플레이어 열기" : "음악 플레이어 닫기"
    );
  });
}
}


// Build a selectable playlist for the expanded player.
const bgmTrackList = document.getElementById("bgm-track-list");
if (bgmTrackList && typeof tracks !== "undefined") {
  tracks.forEach((trackName, trackIndex) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = trackName.replace(/^\d+-/, "");
    button.addEventListener("click", () => {
      loadTrack(trackIndex);
      playTrack();
    });
    item.appendChild(button);
    bgmTrackList.appendChild(item);
  });
}

// Playlist close and keyboard dismissal.
const bgmClose = document.getElementById("bgm-close");
if (bgmClose) bgmClose.addEventListener("click", () => {
  const player = document.querySelector(".bgm-player");
  if (player) player.classList.add("is-collapsed");
  const launcher = document.getElementById("bgm-open");
  if (launcher) { launcher.setAttribute("aria-expanded", "false"); launcher.focus(); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const player = document.querySelector(".bgm-player");
    if (player && !player.classList.contains("is-collapsed")) {
      player.classList.add("is-collapsed");
      const launcher = document.getElementById("bgm-open");
      if (launcher) launcher.setAttribute("aria-expanded", "false");
    }
  }
});

// Playlist progress, shuffle and repeat.
const bgmProgress = document.getElementById("bgm-progress");
const bgmNow = document.getElementById("bgm-current-time");
const bgmDuration = document.getElementById("bgm-duration");
const bgmShuffleButton = document.getElementById("bgm-shuffle");
const bgmRepeatButton = document.getElementById("bgm-repeat");
let playlistShuffle = false;
if (bgmProgress && audio) {
  const formatTime = value => Number.isFinite(value) ? Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0") : "--:--";
  audio.addEventListener("loadedmetadata", () => { bgmDuration.textContent = formatTime(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    if (audio.duration > 0) {
      bgmProgress.value = String(audio.currentTime / audio.duration * 100);
      bgmNow.textContent = formatTime(audio.currentTime);
      bgmDuration.textContent = formatTime(audio.duration);
    }
  });
  bgmProgress.addEventListener("input", () => {
    if (audio.duration > 0) audio.currentTime = audio.duration * Number(bgmProgress.value) / 100;
  });
}
if (bgmShuffleButton) bgmShuffleButton.addEventListener("click", () => {
  playlistShuffle = !playlistShuffle;
  bgmShuffleButton.setAttribute("aria-pressed", String(playlistShuffle));
  bgmShuffleButton.setAttribute("aria-label", "셔플 " + (playlistShuffle ? "켜짐" : "꺼짐"));
});
if (bgmRepeatButton && audio) bgmRepeatButton.addEventListener("click", () => {
  audio.loop = !audio.loop;
  bgmRepeatButton.setAttribute("aria-pressed", String(audio.loop));
  bgmRepeatButton.setAttribute("aria-label", "반복 " + (audio.loop ? "켜짐" : "꺼짐"));
});








