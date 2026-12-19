// テスト用の最小ゲーム（部品入り）：5秒のあいだ、動く的をタップした数で点数が決まる
// 部品の「ゲーム部分ここから」と MG_DIAGNOSES の中身だけを、この内容に差し替えて使う
module.exports.DIAGNOSES = `const MG_DIAGNOSES = [
  { min: 0, label: "のんびりマイペース型", text: "あせらず自分のペースで進む人です。" },
  { min: 30, label: "コツコツ堅実型", text: "一つずつ確実に積み上げる人です。" },
  { min: 60, label: "反射神経タイプ", text: "目の前の変化にすばやく反応できる人です。" },
  { min: 80, label: "集中ハンター型", text: "ねらった獲物は逃さない集中力の持ち主です。" },
  { min: 100, label: "神の指先", text: "すべてを捉える、とんでもない指先の持ち主です。" }
];`;

module.exports.GAME = `
let tapTimer = null;
function mgOnStart(area) {
  area.innerHTML = '<p id="tap-info" style="font-size:20px;margin:8px 0">残り 5.0 秒　0 点</p>' +
    '<div id="tap-field" style="position:relative;width:100%;flex:1;min-height:360px">' +
    '<button id="tap-target" type="button" style="position:absolute;width:84px;height:84px;border-radius:50%;border:0;background:#E0603A;color:#FFF;font-size:18px;font-weight:bold">タップ</button></div>';
  const field = document.getElementById("tap-field");
  const target = document.getElementById("tap-target");
  const info = document.getElementById("tap-info");
  let score = 0;
  const end = Date.now() + 5000;
  function move() {
    target.style.left = Math.random() * Math.max(0, field.clientWidth - 84) + "px";
    target.style.top = Math.random() * Math.max(0, field.clientHeight - 84) + "px";
  }
  move();
  target.addEventListener("pointerdown", function () { score = Math.min(100, score + 10); move(); });
  clearInterval(tapTimer);
  tapTimer = setInterval(function () {
    const left = Math.max(0, end - Date.now());
    info.textContent = "残り " + (left / 1000).toFixed(1) + " 秒　" + score + " 点";
    if (left <= 0) { clearInterval(tapTimer); mgShowResult(score, mgDiagnose(score).text); }
  }, 100);
}
`;
