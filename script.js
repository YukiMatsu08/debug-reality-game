// 画面を描画する関数（これは外に置いたままでOK！）
function renderCleanStage(data) {
    const grid = document.getElementById('icon-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const now = new Date(); //[cite: 1]
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
    const day = dayNames[now.getDay()];

    data.forEach(item => {
        const slot = document.createElement('div');
        slot.className = `icon-slot type-${item.type}`;
        slot.style.gridRow = item.r;
        slot.style.gridColumn = item.span ? `${item.c} / span ${item.span}` : item.c;

        if (item.img) {
            const img = document.createElement('img');
            img.src = item.img;
            img.className = 'icon-image';
            slot.appendChild(img);
        }

        if (item.type === "widget") {
            const span = document.createElement('span');
            span.textContent = (item.id === "W1") ? `${hours}:${minutes}` : `${month}月${date}日 (${day})`; //[cite: 1]
            span.style.fontSize = (item.id === "W1") ? "24px" : "16px";
            slot.appendChild(span);
        } else if (item.label) {
            const span = document.createElement('span');
            span.textContent = item.label;
            span.className = 'icon-label';
            slot.appendChild(span);
        }
        grid.appendChild(slot);
    });
}

// ---------------------------------------------------------
// 全てを一つのDOMContentLoadedの中にまとめるよ！[cite: 5]
// ---------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const screens = {
        catalog: document.getElementById('catalog-screen'),
        main: document.getElementById('main-screen'),
        manual: document.getElementById('manual-screen')
    };
    const navButtons = document.querySelectorAll('.nav-btn');
    const btnNormal = document.getElementById('btn-normal');
    const btnDebug = document.getElementById('btn-debug');

    // 共通の画面切り替えルール[cite: 5]
    function showScreen(targetKey) {
        // 1. もしカタログや仕様書を開こうとしたら、デバッグモードを強制解除！
        if (targetKey === 'catalog' || targetKey === 'manual') {
            btnNormal.classList.add('active'); // NORMALを光らせる
            btnDebug.classList.remove('active'); // DEBUGを消す
            document.getElementById('icon-grid').classList.remove('mode-debug'); // 赤枠を消す[cite: 1]
        }

        // 2. 画面を切り替える（いつもの処理）
        Object.values(screens).forEach(s => {
            if (s) s.style.display = 'none';
        });
        if (screens[targetKey]) {
            screens[targetKey].style.display = 'block';
        }
    }

    // --- メインメニューのボタン ---
    navButtons[0].onclick = () => showScreen('catalog'); // カタログ
    navButtons[1].onclick = () => { // メイン
        showScreen('main');
        renderCleanStage(STAGE_MASTER_DATA); // 戻ったら描き直す！[cite: 4, 5]
    };
    navButtons[2].onclick = () => showScreen('manual'); // 仕様書

    // --- デバッグメニューのボタン ---
    btnNormal.onclick = () => {
        btnNormal.classList.add('active');
        btnDebug.classList.remove('active');
        document.getElementById('icon-grid').classList.remove('mode-debug'); //[cite: 1]
        console.log("ノーマルモードに戻ったよ！");
    };

    btnDebug.onclick = () => {
        btnDebug.classList.add('active');
        btnNormal.classList.remove('active');
        document.getElementById('icon-grid').classList.add('mode-debug');

        // 別の「箱」じゃないから、showScreenを直接呼べるよ！
        showScreen('main');
        renderCleanStage(STAGE_MASTER_DATA);
        console.log("デバッグモード起動！メインへGO！");
    };

    // 最初に1回描画[cite: 5]
    renderCleanStage(STAGE_MASTER_DATA);
});