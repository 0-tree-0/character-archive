
/* ========================================
   WHITE NOËL - CHARACTER ARCHIVE
   Character Gallery
======================================== */

const characters = window.CHARACTERS || [];
const characterList = document.getElementById("character-list");

// 캐릭터 카드 생성
if (characterList) {
  characterList.innerHTML = "";

  characters.forEach((character, index) => {
    const card = document.createElement("article");
    card.className = "character-card";
    card.dataset.index = index;

    card.innerHTML = `
      <button class="character-visual" type="button" aria-expanded="false">
        <img
          src="${character.image}"
          alt="${character.alt || character.name}"
          loading="lazy"
        >
        <span class="character-name">${character.name}</span>
      </button>

      <div class="character-details">
        <p>${character.description || ""}</p>
      </div>
    `;

    const visual = card.querySelector(".character-visual");

    // 캐릭터 선택
    function selectCharacter() {
      const wasOpen = card.classList.contains("is-open");

      document.querySelectorAll(".character-card").forEach((item) => {
        item.classList.remove("is-open");

        const button = item.querySelector(".character-visual");
        if (button) {
          button.setAttribute("aria-expanded", "false");
        }
      });

      if (!wasOpen) {
        card.classList.add("is-open");
        visual.setAttribute("aria-expanded", "true");
      }
    }

    visual.addEventListener("click", selectCharacter);

    card.addEventListener("keydown", (event) => {
      if (
        event.target === visual &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        selectCharacter();
      }
    });

    characterList.appendChild(card);
  });
}


/* ========================================
   WHITE NOËL - BGM PLAYER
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

// 곡 불러오기
function loadTrack(index) {
  if (!audio) return;

  currentTrack = (index + tracks.length) % tracks.length;

  const trackName = tracks[currentTrack];

  audio.src = `./audio/audio/${trackName}.mp3`;

  if (bgmTitle) {
    bgmTitle.textContent = trackName.replace(/^\d+-/, "");
  }
}

// 재생
function playTrack() {
  if (!audio) return;

  audio.play().catch((error) => {
    console.log("BGM 재생을 시작하지 못했습니다.", error);
  });

  if (bgmToggle) {
    bgmToggle.textContent = "Ⅱ";
  }
}

// 재생 및 일시정지
if (bgmToggle && audio) {
  bgmToggle.addEventListener("click", () => {
    if (audio.paused) {
      playTrack();
    } else {
      audio.pause();
      bgmToggle.textContent = "▶";
    }
  });
}

// 이전 곡
if (bgmPrev) {
  bgmPrev.addEventListener("click", () => {
    loadTrack(currentTrack - 1);
    playTrack();
  });
}

// 다음 곡
if (bgmNext) {
  bgmNext.addEventListener("click", () => {
    loadTrack(currentTrack + 1);
    playTrack();
  });
}

// 음량 조절
if (bgmVolume && audio) {
  audio.volume = Number(bgmVolume.value);

  bgmVolume.addEventListener("input", () => {
    audio.volume = Number(bgmVolume.value);
  });
}

// 곡이 끝나면 다음 곡 재생
if (audio) {
  audio.addEventListener("ended", () => {
    loadTrack(currentTrack + 1);
    playTrack();
  });

  loadTrack(currentTrack);
}

