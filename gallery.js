/*
  이미지 등록 방법
  1) 이미지 파일을 images 폴더에 넣습니다.
  2) 아래 예시처럼 캐릭터와 이미지 경로를 추가합니다.
  3) 저장 후 Vercel에 다시 배포하면 사이트에 반영됩니다.

  이미지 경로 예시: "./images/character-01-portrait.jpg"
*/

window.CHARACTERS = [
  {
    name: "캐릭터 이름",
    note: "CHARACTER 01",
    images: [
      { src: "./images/qeen.png", alt: "qeen"},
{ src: "./images/elf.png", alt: "elf"},
{ src: "./images/empress-test.png", alt: "여제 테스트"}
    ]
  }

  /*
  ,{
    name: "두 번째 캐릭터",
    note: "CHARACTER 02",
    images: [
      { src: "./images/character-02-01.png", alt: "캐릭터 이미지" }
    ]
  }
  */
];
