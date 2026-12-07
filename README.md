# CHARACTER ARCHIVE

스마트폰 화면에 맞춘 화이트 미니멀 이미지 아카이브 템플릿입니다.
캐릭터별로 이미지를 세로로 연속 배치하며, 원본 비율을 유지합니다.

## 폴더 구성

- `index.html` : 사이트 화면과 디자인
- `gallery.js` : 캐릭터 이름 및 이미지 목록
- `images/` : 업로드할 이미지 파일

## 이미지 추가

1. 이미지 파일을 `images` 폴더에 넣습니다.
2. `gallery.js`를 열고 `window.CHARACTERS` 배열을 수정합니다.
3. 각 이미지 경로를 `./images/파일명.jpg` 형식으로 적습니다.
4. GitHub에 저장하고 Vercel에 재배포하면 반영됩니다.

예시:

```js
window.CHARACTERS = [
  {
    name: "아델 웨더비",
    note: "CHARACTER 01",
    images: [
      { src: "./images/adel-01.jpg", alt: "아델 대표 이미지" },
      { src: "./images/adel-02.jpg", alt: "아델 추가 이미지" }
    ]
  }
];
```

## Vercel 배포

1. GitHub에 새 저장소(repository)를 만듭니다.
2. 이 폴더 안의 파일을 저장소 최상위에 업로드합니다.
3. Vercel에서 GitHub 계정으로 로그인합니다.
4. `Add New` → `Project`에서 저장소를 가져옵니다.
5. Framework Preset은 `Other`, Build Command는 비워두고 배포합니다.

이 템플릿은 정적 웹사이트입니다. 이미지와 `gallery.js`를 저장소에 추가하면 Vercel이 새 버전을 배포합니다.

## 공개 범위 주의

Vercel의 공개 URL로 배포하면 이미지도 링크를 아는 사람이 볼 수 있는 공개 콘텐츠가 됩니다.
비공개 보관이 목적이라면 배포 전에 접근 제한을 별도로 설정해야 합니다.
