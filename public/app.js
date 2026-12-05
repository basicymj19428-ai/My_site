//nav 태그 내부에 존재하는 모든 button 요소를 가져옴
const buttons = document.querySelectorAll('nav button');

//tab 클래스를 가진 모든 HTML 요소를 가져옴
const tabs = document.querySelectorAll('.tab');

//buttions 에 저장된 모든 버튼을 하나씩 순회(btn : 현재 순회중인 버튼 요소)
buttons.forEach(btn => {
    //각 버튼에 클릭 이벤트 리스너를 등록
    btn.addEventListener('click', () => {
        //모든 버튼에서 active 클래스를 제거(기존에 선택되어 있던 버튼의 활성화 스타일 제거)
        buttons.forEach(b => b.classList.remove('active'));

        //모든 탭 화면에서 active 클래스 제거
        tabs.forEach(t => t.classList.remove('active'));

        //현재 클릭한 버튼에 active 클래스를 추가(선택된 버튼의 활성화 스타일을 적용)
        btn.classList.add('active');

        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});