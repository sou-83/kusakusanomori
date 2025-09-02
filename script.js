const addBtn = document.getElementById("add");
const countEl = document.getElementById("count");
const listEl = document.getElementById("list");

let grasses = [];

function makeGrass() {
  const n = Math.random();
  if (n < 0.001) return "クサクサの森"; // クサクサの森
  if (n < 0.05) return "🌵";      // サボテン
  if (n < 0.2) return "草草";   // 草草
  const k = Math.floor(Math.random() * 5) + 1;    // 1〜5のランダムな整数 
  return "w".repeat(k);  // w, ww, www, wwww, wwwww 
};

function render() {
  const frag = document.createDocumentFragment();
  grasses.forEach((text, i) => {
    const span = document.createElement("span");
    span.textContent = text;
    if (text === "クサクサの森") span.classList.add("legend");
    if (text === "🌵") span.classList.add("cactus");
    span.className = "badge";
    span.dataset.index = i;
    frag.appendChild(span);
  });
  listEl.innerHTML = "";
  listEl.appendChild(frag);
  countEl.textContent = "合計: " + grasses.length;
}

addBtn.addEventListener("click", () => {    // クリックされたら
  const grass = makeGrass();             // 草を作って
  grasses.push(grass);          // リストに追加
  render();                 // 画面を更新
});

document.getElementById("clear").addEventListener("click", () => {
  grasses = [];
  const grass = makeGrass();             // 草を作って
  grasses.push(grass);          // リストに追加
  render();
});

listEl.addEventListener("click", (e) => {
  const target = e.target.closest(".badge");
  if (!target) return;                     // .badge じゃなかったら無視
  const i = Number(target.dataset.index);
  grasses.splice(i,1);               // i 番目の要素を 1 個削除
  render();
});

//3秒ごとに草を倍に増やす
setInterval(() => {       // 3秒ごとに
  grasses.forEach(g => {  // 今ある草を一つずつ
    const grass = makeGrass();         // 草を作って
    grasses.push(grass);          // リストに追加
  });
  if (grasses.length > 100000) {    // 草が多すぎたら
    grasses = grasses.slice(-Math.floor(Math.random() * 3000) + 1); // ランダムに減らす
  }
  render();            // 画面を更新  
}, 3000);

//初期表示
const initialGrass = makeGrass(); // 最初の草を作って
grasses.push(initialGrass);  // リストに追加 


render();