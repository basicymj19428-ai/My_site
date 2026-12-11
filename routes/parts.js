//웹 서버를 구성하기 위한 Express 모듈 불러오기
const express = require('express');

//database.js에서 내보낸 SQLite 데이터베이스 객체 불러오기
const db = require('../db/database');

//Express와 Router 객체 생성(부품관리와 관련된 API 요청을 별도로 분리하여 관리하기 위해 사용)
const router = express.Router();

///부품 목록 조회
//GET /api/parts 요청처리
router.get('/', (req, res) => {
    //parts 테이블에 저장된 모든 부품 정보를 조회
    const parts = db.prepare('SELECT * FROM parts ORDER BY id DESC').all();

    //조회된 부품 목록을 JSON 형식으로 클라이언트에게 응답
    res.json(parts);
});

///부품 추가
//POST /api/parts 요청 처리
router.post('/', (req, res) => {
    //클라이언트가 전송한 요청 본문(req.body)에서 필요한 데이터를 추출
    const { name, model, quantity, location } = req.body;

    //부품명이 입력되지 않은 경우 HTTP 상태코드 400(Bad Request)과 오류 메시지를 반환하고 함수 종료
    if(!name) return res.status(400).json({error: '부품명이 입력되지 않았습니다. '});

    //새로운 부품 정보를 데이터베이스에 추가
    const result = db

        //부품 정보를 추가하기 위한 SQL 문 준비(? : 실제 데이터가 바인딩될 자리 표시자)
        .prepare('INSERT INTO parts (name, model, quantity, location) VALUES (?, ?, ?, ?)')
        
        //준비된 SQL문 실행
        //name : 부품명
        //model || null : 모델명이 없거나 falsy 값이면 NULL 저장
        //Number(quantity) || 0 : 보관위치가 없거나 falsy값이면 NULL 저장
        //location || null : 보관위치가 없거나 falsy 값이면 NULL 저장
        .run(name, model || null, Number(quantity) || 0, location || null);

    //HTTP 상태 코드 201(Created) 반환하고 새로 등록된 부품의 ID를 JSON 형식으로 응답
    res.status(201).json({ id: result.lastInsertRowid });
});

///부품 수정
//PUT /api/parts/ : id(URL을 통해 수정할 부품의 ID를 전달받는 경로 매개변수) 요청 처리
router.put('/:id', (req, res) => {
    //요청 본문에서 수정할 부품 정보를 추출
    const { name, model, quantity, location } = req.body;

    //부품명이 입력되지 않은 경우 오류 응답을 반환하고 함수 종료
    if(!name) return res.status(400).json({ error: '부품명이 입력되지 않았습니다. '});

    //기존 부품 정보를 수정
    const result = db

        //부품 정보를 수정하기 위한 SQL 문 준비
        //UPDATE : 기존 데이터 수정
        //SET : 수정할 컬럼과 값 지정
        //WHERE id = ? : 지정된 ID를 가진 부품만 수정 
        .prepare('UPDATE parts SET name = ?, model = ?, quantity = ?, location = ? WHERE id = ?')

        //준비된 SQL문 실행
        //req.params.id : URL을 통해 전달받은 부품의 ID
        .run(name, model || null, Number(quantity) || 0, location || null, req.params.id);

    //수정된 행이 없다면 해당 ID의 부품이 존재하지 않는것으로 처리
    //HTTP 상태 코드 404(Not Found)와 오류메시지 반환
    //changes : SQL실행으로 변경된 행의 개수
    if(result.changes === 0) return res.status(404).json({ error: '존재하지 않는 부품입니다. '});

    //부품 정보 수정 성공 여부를 JSON 형식으로 응답
    res.json({ ok: true });
});

///부품 삭제
//DELETE /api/parts/: id 요청처리
router.delete('/:id', (req, res) => {
    
    //지정된 ID를 가진 부품 정보를 데이터베이스에서 삭제
    //DELETE FROM : 테이블에서 데이터 삭제
    //WHERE id = ? : 삭제할 데이터의 조건 지정
    //req.params.id : URL을 통해 전달받은 부품 ID
    const result = db.prepare('DELETE FROM parts WHERE id = ?').run(req.params.id);

    //삭제된 행이 없다면 해당 부품이 존재하지 않는 것으로 처리
    //HTTP 상태코드 404(Not Found)와 오류 메시지 반환
    if(result.changes === 0) return res.status(404).json({ error: '없는 부품입니다. '});

    //부품 삭제 성공여부를 JSON 형식으로 응답
    res.json({ ok: true});
});

//생성한 Router 객체를 외부 모듈로 내보냄
module.exports = router;