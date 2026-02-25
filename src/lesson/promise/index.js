// ここにコードを書きながら確認しましょう！
// 基本
// const promise = new Promise((resolve, reject) => {
   // 非同期処理を書く
//   resolve();
//   reject();
// });

const num = 10;
const promise = new Promise((resolve, reject) => {
  if(num > 0){
    resolve('成功です')
  }
  else{
    reject('失敗です')
  }
});

console.log(promise);

//  thenメソッドに処理内容を書く。（成功時の非同期処理になっている。いくつか書くこともある）
// catchメソッドにはエラー処理を書く。（失敗時の非同期処理。最後に書く。）
// finallyメソッドは成功、失敗ともに実行したい処理を書く（DBとの切断など）
promise
  .then((result) => {
  console.log(result);
})
  .catch((result) => {
  console.log(result);
}).finally(()=>{
  console.log('もう終わりです');
});

// promiseを返す ▶︎ API取得やDB接続に使うは、開発者やユーザーでは成功を保証できない。（パソコンと離れた場所で行う、自分でコントロールできない）
// 成功と失敗の２パターンを想定する必要がある。
// 成功する前提で作るが、何かが起こってダメだった時のために。











// 練習問題
// 問題 1

const returnPromise = () => {
  return new Promise((_resolve, reject) => {
    setTimeout(() => {
      reject('エラーが発生しました');
    }, 3000);
  })
};

  // console.log(returnPromise())

  returnPromise()
  .catch(error => {
    console.log(error);
  });