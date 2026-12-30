// 등산 지도 목록. 새 지도를 만들면 폴더를 추가하고 여기에 한 줄 넣는다 (첫 화면 index.html 카드도 함께).
window.HIKING_MAPS = [
  ['sorae', '소래산', '시흥·인천'],
  ['namhansanseong', '남한산성 수어장대', '광주·성남'],
  ['jathyanggi', '잣향기푸른숲 사방댐', '가평'],
];
// 제목을 누르면 다른 지도로 옮겨 갈 수 있게 한다
(() => {
  const h1 = document.querySelector('header h1'); if (!h1) return;
  const here = window.HIKING_MAPS.find(([d]) => location.pathname.includes('/' + d + '/'));
  const s = document.createElement('select'); s.className = 'pick'; s.setAttribute('aria-label', '다른 등산 지도로 이동');
  for (const [d, n, r] of window.HIKING_MAPS) s.add(new Option(`${n} (${r})`, '../' + d + '/'));
  s.add(new Option('전체 목록', '../'));
  const reset = () => { s.value = here ? '../' + here[0] + '/' : '../'; };
  reset(); addEventListener('pageshow', reset);
  s.addEventListener('change', () => { location.href = s.value; });
  h1.querySelector('em').insertAdjacentHTML('afterend', '<svg class="chev" viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5 6 6l4.500-4.500"/></svg>');
  h1.append(s);
})();
// 신호 없는 산에서도 열리게 폰에 저장 (sw.js)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(() => {});
