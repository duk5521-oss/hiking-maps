# 등산 지도

폰으로 보면서 걷는 실측 등고선 등산 지도 모음. https://duk5521-oss.github.io/hiking-maps/

- `sorae/` 소래산 (시흥·인천), `namhansanseong/` 남한산성 수어장대, `jathyanggi/` 잣향기푸른숲 사방댐
- 입체 분해 지도, GPS 현재 위치와 방향, 들머리별 루트 비교, 미확인 길 표시
- 홈 화면에 앱으로 추가할 수 있고, 한 번 열면 폰에 저장돼 인터넷 없이도 열린다 (`sw.js`)

새 지도 추가: 폴더 만들기 → `maps.js`에 한 줄 → `index.html` 카드 → `sw.js`의 MAPS에 폴더 이름을 넣고 VERSION 올리기


등고선: SRTM 기반 고도 타일(Mapzen/Tilezen terrarium). 등산로: 한국등산·트레킹지원센터 GPX, © OpenStreetMap contributors (ODbL).
