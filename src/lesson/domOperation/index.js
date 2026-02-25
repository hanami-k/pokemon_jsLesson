import 'animate.css';

// ここにコードを書きながら確認しましょう！

// 取得した要素に動きを加える
// 「animation」ボタンをクリックで、タイトルの「DOM Operation」が落下する
// 対象の要素.addEventListener('イベントの種類', イベント発生後に実行する関数, オプション);    ▶︎ クリックや入力など特定のイベントが発生した時に実行する関数を設定

// ①要素の取得
const title = document.getElementById('title');
const button = document.getElementById('button');
const NodeType = document.querySelector('.card-type--mocha');// ⭐️
const EventType = document.querySelector('.card-type--yellow');// ⭐️

console.log(NodeType)//⭐️確認用

// ②取得したbutton要素を「対象の要素」に設定
button.addEventListener('click', () => {
  title.classList.add('animate__hinge');   // title要素に.animate__hingeクラスを付与
  
  setTimeout(() => {                       // 2秒後にtitle要素から.animate__hingeクラスを削除
    title.classList.remove('animate__hinge');
    EventType.style.display='block';// ⭐️
    NodeType .classList.add('card-animation');// ⭐️
    EventType.classList.add('animate__fadeInUp');// ⭐️
  },2000);
});



// ↑ 練習問題はここまで書いてきたコードに追記する形で実装してください。 ↑
