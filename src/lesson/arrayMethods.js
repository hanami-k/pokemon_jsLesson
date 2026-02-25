// ここにコードを書きながら確認しましょう！

// 練習問題
// 問題 1
const array = [
  {
    tag: 'p',
    className: 'hoge',
  },
  {
    tag: 'div',
    className: 'fuga',
  },
  {
    tag: 'h1',
    className: 'piyo',
  },
];

const newArray = array.map(obj => {
  return{
    ...obj,   //そのまま展開
    className: 'c-'+ obj.className    //上書き
  };
});

console.log(newArray);
