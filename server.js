//Express 모듈을 불러옴(웹서버를 생성하고 관리하기 위한 프레임 워크)
const express = require('express');

//path 모듈을 불러옴(파일 및 디렉터리 경로를 처리하기 위한 node.js 내장 모듈)
const path = require('path');

//Express 애플리케이션 객체 생성(서버 설정, 요청처리, 미들웨어 등록등에 사용)
const app = express();

//웹서버에서 사용할 포트 번호 설정
const PORT = 3000;

