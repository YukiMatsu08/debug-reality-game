
const STAGE_MASTER_DATA = [
    // --- 1行目：ステータスバー ---
    // S1, S2はアイコンのみ。W1(時計)はテキストのみ。
    { r: 1, c: 1, id: "S1", type: "status", img: "images/status_4g.png" },
    { r: 1, c: 2, id: "W1", type: "widget" }, 
    { r: 1, c: 3, id: "E1", type: "empty" },
    { r: 1, c: 4, id: "S2", type: "status", img: "images/status_battery.png" },

    // --- 2行目：日付ウィジェット ---
    // W2(日付)はテキストのみ。1行（4列分）を丸ごと使うよ。
    { r: 2, c: 1, id: "W2", type: "widget", span: 4 },

    // --- 3行目：アプリ1列目 ---
    // アプリは画像とラベルの両方を表示。[cite: 3, 4]
    { r: 3, c: 1, id: "A1", label: "ｶﾒﾗ", type: "app", img: "images/app_camera.png" },
    { r: 3, c: 2, id: "A2", label: "写真", type: "app", img: "images/app_photo.png" },
    { r: 3, c: 3, id: "A3", label: "時計", type: "app", img: "images/app_clock.png" },
    { r: 3, c: 4, id: "A4", label: "ﾏｯﾌﾟ", type: "app", img: "images/app_map.png" },

    // --- 4行目：アプリ2列目 ---
    { r: 4, c: 1, id: "A5", label: "LINE", type: "app", img: "images/app_line.png" },
    { r: 4, c: 2, id: "A6", label: "MUSIC", type: "app", img: "images/app_music.png" },
    { r: 4, c: 3, id: "A7", label: "動画", type: "app", img: "images/app_video.png" },
    { r: 4, c: 4, id: "A8", label: "GAME", type: "app", img: "images/app_game.png" },

    // --- 5行目：空きスペース ---
    // ここは何も表示しない「空き地」だね。[cite: 3]
    { r: 5, c: 1, id: "E2", type: "empty" },
    { r: 5, c: 2, id: "E3", type: "empty" },
    { r: 5, c: 3, id: "E4", type: "empty" },
    { r: 5, c: 4, id: "E5", type: "empty" },

    // --- 6行目：下部ドック ---
    // ここも画像とラベルをセットで表示するよ。[cite: 3, 4]
    { r: 6, c: 1, id: "D1", label: "電話", type: "dock", img: "images/dock_phone.png" },
    { r: 6, c: 2, id: "D2", label: "ﾒｰﾙ", type: "dock", img: "images/dock_mail.png" },
    { r: 6, c: 3, id: "D3", label: "ﾌﾞﾗｳｻﾞ", type: "dock", img: "images/dock_browser.png" },
    { r: 6, c: 4, id: "D4", label: "設定", type: "dock", img: "images/dock_settings.png" }
];