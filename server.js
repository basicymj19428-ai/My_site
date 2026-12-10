//Express 모듈을 불러옴(웹서버를 생성하고 관리하기 위한 프레임 워크)
const express = require('express');

//path 모듈을 불러옴(파일 및 디렉터리 경로를 처리하기 위한 node.js 내장 모듈)
const path = require('path');

//부품관리 API를 처리하는 Router 객체 불러오기
const  partsRouter = require('./routes/parts');

//Express 애플리케이션 객체 생성(서버 설정, 요청처리, 미들웨어 등록등에 사용)
const app = express();

//웹서버에서 사용할 포트 번호 설정
const PORT = 3000;

//정적 파일을 제공하기 위한 미들웨어 등록
/*
__dirname : 현재 자바스크립트 파일이 위치한 디렉터링의 절대경로
path.join() : 여러 경로를 운영체제에 맞게 하나의 경로로 결합
express.static() : 지정된 디렉터리의 HTML, CSS, JS, 이미지 등을 제공
app.use : 애플리케이션에 미들웨어를 등록
*/
app.use(express.static(path.join(__dirname, 'public')));

//부품관리 API 라우터 등록(/api/parts 경로 및 하위 경로로 들어오는 요청을 partsRouter에 전달)
//parts.js에서 GET, POST, PUT, DELETE 요청을 구분하여 처리
app.use('/api/parts', partsRouter);

//지정된 포트 번호로 웹서버를 실행하고 클라이언트의 요청을 대기
app.listen(PORT, () => {
    //서버가 정상적으로 실행되면 콜백 함수가 호출(서버 접속 주소를 콘솔에 출력)
    console.log(`서버 실행중: http://localhost:${PORT}`);
});