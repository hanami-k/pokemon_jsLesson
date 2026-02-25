// 必要な関数をモジュールからインポートする
import { $axios } from "./axiosHelper";   //引数にリクエストURLを渡せば、サーバーにAPIリクエストを送りレスポンスを返す。
import { createErrorElement } from "../../lesson/ajax/js/createElement";    //エラーメッセージを表示するHTML要素を作成する関数
//HTMLの読み込みが終わった瞬間に、この中の処理を実行
window.addEventListener('DOMContentLoaded', () => {
  //ここに処理を書いていく
  //表示させる場所（ul）を取ってくる
  const list = document.getElementById("list");
  // 🌷全部のポケモンデータを一時的にためる箱を準備
  const pokemonDataList = [];
  //ポケモンの一覧情報を取得
  $axios("https://pokeapi.co/api/v2/pokemon/?limit=151")
    //処理が成功した場合１（ポケモンの一覧取得）
    .then(response => {
      //（ポケモンの一覧情報をconsoleに表示。）
      console.log("一覧の取得OK！");
      //一覧データの中のresults（ポケモンの配列）を取り出す
      const results = response.data.results;
      // return $axios(results[0].url);
      //forEachで全ポケモンの詳細情報を順番に取得。
      results.forEach(pokemon => {
        $axios(pokemon.url)

          //処理が成功した場合２（ポケモンの詳細取得）
          //詳細情報取得成功
          .then(detailResponse => {
            console.log("詳細の取得OK！")

            //🌱データ取得(画像・名前)
            //ポケモンの画像URLを取得
            const imageUrl = detailResponse.data.sprites.other["official-artwork"].front_default;
            console.log("画像URL", imageUrl);
            //ポケモンの名前(多言語)を取得
            return $axios(detailResponse.data.species.url)
              .then(speciesResponse => {

                const names = speciesResponse.data.names;
                const japaneseData = names.find(n => n.language.name === "ja");
                const japaneseName = japaneseData.name;
                console.log(japaneseName);

                // 🌷表示用データをためる
                pokemonDataList.push({
                  id: detailResponse.data.id,   // 図鑑番号
                  imageUrl: imageUrl,
                  japaneseName: japaneseName
                });

                // 🌷151匹全部そろったら実行
                if (pokemonDataList.length === 151) {

                  // 🌷図鑑番号で並び替え
                  pokemonDataList.sort((a, b) => a.id - b.id);

                  // 🌷まとめて表示
                  pokemonDataList.forEach(pokemonItem => {

                    //🌱DOM要素作成
                    //liタグを作成
                    const liElement = document.createElement("li");
                    //imgタグを作成
                    const imgElement = document.createElement("img");
                    //imgタグのsrc属性に、画像のurlを入れる
                    imgElement.src = pokemonItem.imageUrl;
                    //pタグを作成
                    const nameElement = document.createElement("p");
                    //pタグの中に名前を入れる
                    nameElement.textContent = pokemonItem.japaneseName;

                    //🌱HTMLに追加
                    //liElent(liタグの中)に、imgタグを追加
                    liElement.appendChild(imgElement);
                    //liElent(liタグの中）に、pタグを追加
                    liElement.appendChild(nameElement);
                    //liタグをlist（ulタグに追加）▶︎ブラウザに表示される
                    list.appendChild(liElement);
                  });
                }
              });
          })
          .catch(error => {
            //（エラーをコンソールに表示）
            console.error("詳細取得エラー：", error);
            //ブラウザに表示させるためエラー用HTMLを作成
            const errorElement = createErrorElement("エラーが発生しました。時間をおいて再度お試しください。");
            //list（ulタグの中)にエラー用HTMLを追加 ▶︎ブラウザに表示される
            list.appendChild(errorElement);

          });
      });
    })

    //どこかで失敗した場合
    .catch(error => {
      //（エラーをコンソールに表示）
      console.error("一覧取得エラー：", error);
      //ブラウザに表示させるためエラー用HTMLを作成
      const errorElement = createErrorElement("エラーが発生しました。時間をおいて再度お試しください。");
      //list（ulタグの中)にエラー用HTMLを追加 ▶︎ブラウザに表示される
      list.appendChild(errorElement);
    });
});