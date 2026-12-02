# 만만마켓 온보딩 랜딩 페이지

빌드 과정이 없는 정적 사이트입니다. 이 폴더를 그대로 Vercel에 배포하면 됩니다.

- `index.html` — 온보딩 랜딩 (풀페이지 스크롤, 이용 방법 단계 전환, 상품 애니메이션)
- `stores.html` — 지점 찾기 (검색, 서울/경기 필터, 카카오톡방 링크 44곳)
- `assets/` — 로고와 상품 이미지 (배경 투명 webp/png)
- `vercel.json` — `/stores`처럼 확장자 없는 주소 사용, 이미지 캐시 설정

## Vercel 배포

방법 1. 웹에서: vercel.com → Add New → Project → 이 폴더를 올린 GitHub 저장소 선택 → Framework Preset은 "Other", Build Command는 비워 두고 Deploy.

방법 2. 터미널에서 (이 폴더 안에서):

    npx vercel        # 미리보기 배포 (처음엔 로그인/프로젝트 설정 질문이 나옵니다)
    npx vercel --prod # 실제 배포

## 수정할 때
- 지점 목록: `stores.html` 안의 `MM_STORES` 목록 (한 줄에 `시도|구|지점명|주소|카카오 오픈채팅 코드`)
- 가맹 문의 링크: `index.html`의 `https://biz.manmanmarket.com/`
