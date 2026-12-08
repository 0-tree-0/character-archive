
/* ========================================
   WHITE NOËL - CHARACTER ARCHIVE
   Character Gallery + BGM Player
======================================== */


/* ========================================
   CHARACTER GALLERY
======================================== */

const characters = Array.isArray(window.CHARACTERS)
  ? window.CHARACTERS
  : [];

const characterList = document.getElementById("character-list");

if (characterList) {

  characterList.innerHTML = "";

  if (characters.length === 0) {

    characterList.textContent = "등록된 캐릭터 데이터가 없습니다.";

  } else {

    characters.forEach((character, index) => {

      const card = document.createElement("article");
      card.className = "character-card";
      card.id = "character-" + (index + 1);

      // 이미지 선택 영역
      const visual = document.createElement("button");
      visual.className = "character-visual";
      visual.type = "button";
      visual.setAttribute("aria-expanded", "false");

      // 이미지
      const image = document.createElement("img");
      image.src = character.image;
      image.alt = character.alt || character.name;
      image.loading = "lazy";

      image.addEventListener("error", () => {
        console.error("이미지를 불러오지 못했습니다:", character.image);
      });

      // 캐릭터 이름
      const name = document.createElement("span");
      name.className = "character-name";
      name.textContent = character.name;

      visual.append(image, name);

      // 상세 정보
      const details = document.createElement("div");
      details.className = "character-details";

      const number = document.createElement("span");
      number.className = "character-number";
      number.textContent = "FILE " + String(index + 1).padStart(2, "0");

      const heading = document.createElement("h3");
      heading.textContent = character.name;

      const line = document.createElement("div");
      line.className = "detail-line";

      const description = document.createElement("p");
      description.textContent =
        character.description || "캐릭터 소개를 추가할 수 있습니다.";

      details.append(number, heading, line, description);

      // 캐릭터 선택
      visual.addEventListener("click", () => {

        const wasOpen = card.classList.contains("is-open");

        document.querySelectorAll(".character-card").forEach(item => {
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

      });

      card.append(visual, details);
      characterList.appendChild(card);

    });

  }

}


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
