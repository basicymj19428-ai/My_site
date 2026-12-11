//better-sqlite3 모듈을 불러옴(Node.js에서 SQLite 데이터베이스를 생성하고 관리하기 위한 라이브러리)
const Database = require('better-sqlite3');

//파일 및 디렉터리 경로를 처리하기 위한 Node.js 내장 모듈
const path = require('path');

//SQLite 데이터베이스 객체 생성 및 연결
//__dirname : 현재 JavaScript 파일이 위치한 디렉터리의 절대 경로
//path.join() : 파일이 존재하면 기존 데이터 베이스에 연결, 존재하지 않으면 새로운 데이터 베이스 파일 생성
const db = new Database(path.join(__dirname, 'site.db'));

//exec() : SQL문을 실행하는 메서드
//parts : 부품 정보를 저장하기 위한 테이블 이름
db.exec(
    //테이블이 존재하지 않을 경우에만 생성
    `CREATE TABLE IF NOT EXISTS parts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    model TEXT,
    quantity INTEGER NOT NULL DEFAULT 0,
    location TEXT,
    created_at TEXT DEFAULT(datetime('now', 'localtime'))
    )
`);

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