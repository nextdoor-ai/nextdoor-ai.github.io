# 넥스트도어 홈페이지

GitHub Pages로 운영하는 회사 홈페이지입니다. `master`에 반영되면 [nextdoor-ai.github.io](https://nextdoor-ai.github.io)에 배포됩니다.

## 구성

- `/` 메인
- `/about/` 회사소개
- `/service/` 사업영역
- `/tech/` 기술
- `/news/` 소식
- `/career/` 채용
- `/contact/` 문의

## 소식 추가

1. `news/` 아래에 새 폴더를 만듭니다. 예: `news/example-2027/`
2. 기존 소식 페이지(`news/blockcare-launch/index.html`)를 복사해 `index.html`을 만듭니다.
3. 제목, 날짜, 본문, 이미지를 수정합니다.
4. `news/index.html`과 메인 `index.html`의 소식 목록에 카드를 추가합니다.
5. 이미지는 `img/news/`에 넣습니다.

## 로컬 확인

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다.
