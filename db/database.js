//get() : 조회 결과중 첫번쨰 행을 객체 형태로 반환
//.n : 반환된 객체에서 n 속성의 값을 가져옴
const count = db.prepare('SELECT COUNT(*) AS n FROM parts').get().n;

//테이블에 저장된 데이터가 하나도 없는 경우
if(count == 0) {
    //부품 정보를 추가하기 위한 SQL문을 준비
    //INSERT INTO : 테이블에 새로운 데이터를 추가하는 SQL 명령어
    //VALUES : 각 컬럼에 저장할 값을 지정
    //(?, ?, ?, ?) : 실제 데이터를 전달받기 위한 매개 변수 자리 표시자
    const insert = db.prepare(
        'INSERT INTO parts (name, model, quantity, location) VALUES (?, ?, ?, ?)'
    );

    //run() : 준비된 SQL문을 실행
    //각 매개 변수는 SQL 문의 ? 위치에 순서대로 바인딩 됨
    insert.run('저항 10k', 'CF-1/4W', 100, 'A-1 서랍');  //예시 데이터 1
    insert.run('ESP32 보드', 'ESP32-DevKitC', 3, 'B-2 서랍');  //예시 데이터 2
}

//생성된 데이터 베이스 객체를 외부 모듈로 내보냄
module.export = db;