// ここにコードを書きながら確認しましょう！

// named exportされたhogeとtestFnをインポート
import { hoge, testFn } from './namedExport.js';

console.log(hoge);
console.log(testFn('Gizumo'));





// 練習問題
// 問題 1
import { nameFn } from './namedExport.js';
import { calcFn } from './namedExport.js';

console.log(nameFn());
console.log(calcFn(3));
