// 必要な関数をモジュールからインポートする
import { $axios } from "./axiosHelper";   //引数にリクエストURLを渡せば、サーバーにAPIリクエストを送りレスポンスを返す。
import { createErrorElement } from "../../lesson/ajax/js/createElement";    //エラーメッセージを表示するHTML要素を作成する関数

window.addEventListener('DOMContentLoaded', () => {
  //ここに処理を書いていく
  const list = document.getElementById("list");
  const pokemonDataList = [];
  //ポケモンの一覧情報を取得
  $axios("https://pokeapi.co/api/v2/pokemon/?limit=151")

    .then(response => {
      const results = response.data.results;
      //全ポケモンの詳細情報を順番に取得。
      results.forEach(pokemon => {
        $axios(pokemon.url)

          .then(detailResponse => {

            //🌱データ取得(画像・名前)
            //ポケモンの画像URLを取得
            const imageUrl = detailResponse.data.sprites.other["official-artwork"].front_default;
            //ポケモンの名前(多言語)を取得
            $axios(detailResponse.data.species.url)
              .then(speciesResponse => {

                const names = speciesResponse.data.names;
                const japaneseData = names.find(n => n.language.name === "ja");
                const japaneseName = japaneseData.name;

                pokemonDataList.push({
                  id: detailResponse.data.id,
                  imageUrl: imageUrl,
                  japaneseName: japaneseName
                });

                if (pokemonDataList.length === 151) {
                  pokemonDataList.sort((a, b) => a.id - b.id);

                  pokemonDataList.forEach(pokemonItem => {

                    //🌱DOM要素作成
                    const liElement = document.createElement("li");
                    const imgElement = document.createElement("img");
                    imgElement.src = pokemonItem.imageUrl;
                    const nameElement = document.createElement("p");
                    nameElement.textContent = pokemonItem.japaneseName;

                    //🌱HTMLに追加
                    liElement.appendChild(imgElement);
                    liElement.appendChild(nameElement);
                    list.appendChild(liElement);
                  });
                }
              })
              .catch(error => {
                console.error("日本語名取得エラー：", error);
                const errorElement = createErrorElement(error);
                list.appendChild(errorElement);
              });
          })

          .catch(error => {
            console.error("詳細取得エラー：", error);
            const errorElement = createErrorElement(error);
            list.appendChild(errorElement);
          });
      });
    })

    .catch(error => {
      console.error("一覧取得エラー：", error);
      const errorElement = createErrorElement(error);
      list.appendChild(errorElement);
    });
});