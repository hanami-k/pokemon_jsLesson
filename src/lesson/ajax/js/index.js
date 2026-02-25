// ⭐️ DOMとは？？
// ⭐️ Ajaxとは？？
// ⭐️　API
// ⭐️ それぞれのデータ型がわかるようになるといい（定数なのか何なのかわからないものはファイル内で検索とか）

import axios from 'axios';
import { createErrorElement, createElements } from './createElement.js';

window.addEventListener('DOMContentLoaded', () => {             // ⭐️ 'DOMContentLoaded' ▶︎ ？？
  // HTMLのバース（解析）が完了したら実行される(='DOMContentLoaded')

  // formタグを取得
    const formElement = document.forms['search-form'];

  formElement.addEventListener('submit', (event) => {
    // 「検索」ボタンをクリックした後の処理（🔍'submit'=クリック ではなく、フォームが送信された時。クリックは'click'）
    // console.log(formElement.elements['id'].value);
    // formのデフォルトの動作をキャンセル
    event.preventDefault();                     // ⭐️ ？？

    console.log('検索ボタンがクリックされました！');
    // Nodeと図鑑番号の取得
    const characterElement = document.getElementById('character');
    const messageElement = document.getElementById('error-message');
    const pictureBookId = formElement.elements['id'].value;

    // 表示の初期化
    if (messageElement !== null) messageElement.remove();
    while (characterElement.lastChild) {                     //🔍while
      characterElement.removeChild(characterElement.lastChild);      //⭐️？？
    }

    // 入力されたポケモン図鑑番号の情報をAPIリクエスト  
    axios.get(`https://pokeapi.co/api/v2/pokemon/${pictureBookId}`).then(({ data }) => {    //⭐️axios
      // API通信が成功した時の処理

      // ポケモンの画像url
      const imgPath = data.sprites.other['official-artwork'].front_default;     //⭐️
      // 日本語訳のリクエスト先url
      const jaRequestUrl = data.species.url;    //data.species.

      // ポケモン名の日本語訳を取得するためにAPIリクエスト
      axios.get(jaRequestUrl).then(({ data }) => {
        // ポケモン名の日本語訳
        const characterName = data.names[0].name;

        //取得したポケモンの情報をもとに表示するHTML要素を作成
        const imgElement = `<img src="${imgPath}" width="475" height="475" alt="" class="character__img">`;
        const nameElement = `<p class="character__name">${characterName}</p>`;
        const fragment = createElements(imgElement + nameElement);

        // 作成したHTML要素をDOMに反映
        characterElement.appendChild(fragment);

      }).catch(() => {
        // リクエストに失敗した場合はエラーメッセージを表示
        formElement.after(createErrorElement('エラーが発生しました。時間をおいて再度お試しください。'));

      });
    }).catch(error => {
      console.log(error)
      // API通信が失敗した時の処理
      // リクエストに失敗した場合はエラーメッセージを表示
      switch (error.response && error.response.status) {
        case 404:
          formElement.after(createErrorElement(error.message));
          break;
        default:
          formElement.after(createErrorElement('エラーが発生しました。時間をおいて再度お試しください。'));
          break;
      }
    });
  });
});
