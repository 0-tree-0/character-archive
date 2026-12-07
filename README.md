# WHITE NOËL — Character Archive

모바일 화면을 우선으로 구성한 정적 웹사이트입니다.

## 파일 구성
- `index.html` — 메인 화면과 페이지 구조
- `style.css` — 색상, 배치, 반응형 디자인
- `gallery.js` — SNOW / BLUE 이름, 이미지 경로, 소개 문구
- `images/white-noel-main.png` — 메인 이미지
- `images/snow.png` — SNOW 이미지
- `images/blue.png` — BLUE 이미지

## GitHub 저장소에 올리는 방법
1. 압축을 풀고 `white-noel-site` 폴더 안의 항목을 확인합니다.
2. 기존 GitHub 저장소의 최상위(root)에 `index.html`, `style.css`, `gallery.js`와 `images` 폴더를 업로드합니다.
3. 기존 파일을 교체할 때는 같은 이름의 파일을 덮어씁니다.
4. GitHub Pages가 `main` 브랜치의 `/ (root)`를 배포하도록 설정되어 있는지 확인합니다.
5. 커밋 후 잠시 기다렸다가 기존 GitHub Pages 주소를 새로고침합니다.

## 캐릭터 소개 수정
`gallery.js`를 열어 각 캐릭터의 `description` 문구를 수정하면 됩니다.
이미지 파일명을 바꾸는 경우 `image` 경로도 함께 바꿔야 합니다.

## 참고
이 사이트는 HTML/CSS/JavaScript만 사용하는 정적 페이지입니다. ChatGPT 앱 연결이나 별도 서버 연결은 필요하지 않습니다.
