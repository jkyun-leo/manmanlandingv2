/* QR·광고 캠페인 주소 → 연결할 지점
   - 키는 랜딩 주소의 경로입니다. 예) https://manmanlandingv2.vercel.app/q-elv-focus
   - 랜딩에 들어오면 해당 지점 카톡방 바로 입장 카드가 뜹니다.
   - 입장 버튼은 /go-(키에서 q- 뺀 이름) 페이지를 거쳐 카톡방으로 이동하므로,
     GA4(G-P352146SXP) 페이지 보고서에서 /q-... 방문 수 = QR 스캔 수, /go-... 방문 수 = 카톡방 입장 클릭 수로 볼 수 있습니다.
   - 새 캠페인은 아래에 한 줄 추가하면 됩니다. (키는 q- 로 시작, 영문 소문자·숫자·- 만 사용)
   - store: stores-data.js의 카카오 오픈채팅 코드 */
window.MM_CAMPAIGNS={
  'q-elv-focus':  {store:'gYoWbNUi', label:'엘리베이터 광고 · 포커스'},
  'q-elv-kttown': {store:'gYoWbNUi', label:'엘리베이터 광고 · KT타운보드'},
  'q-elv-ktl':    {store:'gYoWbNUi', label:'엘리베이터 광고 · KT_L보드'}
};
