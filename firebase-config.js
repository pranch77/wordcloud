// ============================================================================
// [1단계] Firebase 설정 및 데이터베이스 초기화 (firebase-config.js)
// ============================================================================

// 아래 따옴표("") 안에 Firebase 콘솔 > 프로젝트 설정에서 복사한 값을 붙여 넣으세요.
const firebaseConfig = {
  apiKey: "AIzaSyAxwVhNy91zfKWhFF7SQl4Yk82KyeL2EA4",
  authDomain: "wordcloud-e17e9.firebaseapp.com",
  databaseURL: "https://wordcloud-e17e9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "wordcloud-e17e9",
  storageBucket: "wordcloud-e17e9.firebasestorage.app",
  messagingSenderId: "596777167913",
  appId: "1:596777167913:web:d1bc0c9abb503f7c970038"
};

// 위 설정값을 바탕으로 Firebase 앱을 실행(초기화)합니다.
firebase.initializeApp(firebaseConfig);

// 다른 HTML 파일에서도 'db'라는 이름으로 실시간 데이터베이스를 바로 쓸 수 있게 변수에 담습니다.
const db = firebase.database();