// ここにコードを書きながら確認しましょう！

const hoge = 'hoge';

export function testFn(text){   //宣言とエクスポートを一緒にすることも可能
  return 'Hello ${text}';
};

export { hoge };   //変数hogeをnamed exportによってエクスポート

// 宣言ごとにエクスポートか、まとめてエクスポートかは、ファイル内で統一（見通しの良さのため）


// 練習問題
// 問題 1
export const nameFn = () => {
  return 'Gizumo taro';
};

export const calcFn = (num) => {
  return num * 10;
};