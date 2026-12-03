// ページが開かれたら解放フラグを保存
localStorage.setItem('hashimotoStationUnlocked', 'true');

// 2040年 橋本駅エリア コレクションデータ
const TOTAL_ITEMS = 9;
const SCULPTURES = [
    {
        id: 1,
        name: "透明ディスプレイ",
        image: "images/pace-01.png",
        story: "リニアの時刻表や自分の予定などが透明ディスプレイで見れるように",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 2,
        name: "エンタメロボ",
        image: "images/pace-02.png",
        story: "人を楽しませることに特化したロボ。彼はラップが得意。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 3,
        name: "ドローンの荷物運び",
        image: "images/pace-03.png",
        story: "重い荷物もあっという間に届けてくれます。",
        link: "https://www.yamaha-motor.co.jp/mobilites/",
    },
    {
        id: 4,
        name: "荷物もちロボ",
        image: "images/pace-04.png",
        story: "人は多くの荷物を手に持ちながら移動する必要がなくなった。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 5,
        name: "相棒ロボ",
        image: "images/pace-05.png",
        story: "ヒト一人につきロボット一体。個人の理想のロボットを相棒にしている。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 6,
        name: "専用車両ロボ",
        image: "images/pace-06.png",
        story: "リニアにはロボット専用車両がある。目的地に着くとロボットも一緒に降車して人についていく。リニア内でロボットが幅をとることもなく、目的地にもロボットを連れていくことが可能である。ロボがいることで子供を連れての遠出もしやすくなった",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 7,
        name: "庭師ロボ",
        image: "images/pace-07.png",
        story: "彼の手にかかれば手の込んだ木々のお手入れも一瞬です。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 8,
        name: "食事提供ロボ",
        image: "images/pace-08.png",
        story: "栄養抜群な食事を作ってくれる。盛り付けだってお手のもの。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    },
    {
        id: 9,
        name: "農作業ロボ",
        image: "images/pace-09.png",
        story: "農作業をサポートしてくれる。水やり特化型や雑草除去特化型などタイプは様々。農作業ロボの導入は市が補助してくれている。",
        link: "https://www.yamaha-motor.co.jp/mobilites/"
    }
];

// 解放済みのIDを保存するためのキー
const STORAGE_KEY = "hashimoto-unlocked-area1";
let unlockedSet = new Set();

// localStorage から読み込み
function loadUnlocked() {
    try {
        const res = localStorage.getItem(STORAGE_KEY);
        if (res) return new Set(JSON.parse(res));
    } catch (e) { }
    return new Set();
}

function saveUnlocked(set) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

function openPopup(id) {
    const item = SCULPTURES.find(s => s.id === id);
    if (!item) return;

    document.getElementById("popNo").textContent = `No.${item.id}`;
    document.getElementById("popTitle").textContent = item.name;
    document.getElementById("popImg").src = item.image;
    document.getElementById("popStory").textContent = item.story;
    document.getElementById("popLink").href = item.link;

    document.getElementById("popupOverlay").classList.add("show");
    document.getElementById("popup").classList.add("show");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("show");
    document.getElementById("popup").classList.remove("show");
}

function renderGrid() {
    const grid = document.getElementById("grid");
    grid.innerHTML = "";

    SCULPTURES.forEach(s => {
        const isUnlocked = unlockedSet.has(s.id);
        const itemDiv = document.createElement("div");

        if (isUnlocked) {
            itemDiv.className = "stamp-item unlocked";
            itemDiv.onclick = () => openPopup(s.id);
            itemDiv.innerHTML = `
                <span class="stamp-no">No.${s.id}</span>
                <img src="${s.image}" class="unlocked-img" alt="${s.name}" onerror="this.style.display='none'">
            `;
        } else {
            itemDiv.className = "stamp-item locked";
            itemDiv.onclick = () => showToast("未解放です！");
            itemDiv.innerHTML = `
                <span class="stamp-no">No.${s.id}</span>
                <div class="lock-icon">
                    <img src="images/archive_lockicon.png" style="width: 114px; height: auto;" alt="鍵アイコン">
                </div>
            `;
        }
        grid.appendChild(itemDiv);
    });
    

    const count = unlockedSet.size;
    const progressFill = document.getElementById("progressFill");
    const progressContainer = document.querySelector(".progress-bar-container");
    const percentage = (count / TOTAL_ITEMS) * 100;

    document.getElementById("progressCount").textContent = `${count} / ${TOTAL_ITEMS}`;
    progressFill.style.width = `${percentage}%`;

    if (count === TOTAL_ITEMS) {
        progressFill.classList.add("completed");
        if (progressContainer) progressContainer.classList.add("completed");

        const celebratedKey = STORAGE_KEY + "-celebrated";
        const isNew = localStorage.getItem(celebratedKey) !== "true";
        if (isNew) localStorage.setItem(celebratedKey, "true");
        celebrateCompletion(isNew);
    } else {
        progressFill.classList.remove("completed");
        if (progressContainer) progressContainer.classList.remove("completed");
        clearCompletionEffect();
    }
}

// 初期化処理
window.addEventListener("DOMContentLoaded", () => {
    unlockedSet = loadUnlocked();
    renderGrid();

    const urlParams = new URLSearchParams(window.location.search);
    
    const unlockId = parseInt(urlParams.get('unlock'));

    if (unlockId && !isNaN(unlockId) && unlockId >= 1 && unlockId <= TOTAL_ITEMS) {
        if (!unlockedSet.has(unlockId)) {
            const targetItem = SCULPTURES.find(s => s.id === unlockId);

            if (targetItem && targetItem.keyword) {
                setTimeout(() => {
                    const userInput = window.prompt(`【${targetItem.name}】\nキーワードを入力してください：`);
                    const cleanedInput = userInput ? userInput.trim() : "";

                    if (cleanedInput === targetItem.keyword || cleanedInput === "ニンジン") {
                        unlockedSet.add(unlockId);

                        saveUnlocked(unlockedSet);
                        renderGrid();
                        setTimeout(() => showToast(`${targetItem.name} が解放されました！`), 300);
                    } else if (userInput !== null && userInput !== "") {
                        alert("キーワードが違います。もう一度お試しください。");
                    }
                }, 100);
            } else {
                unlockedSet.add(unlockId);
                saveUnlocked(unlockedSet);
                renderGrid();

                const itemName = targetItem ? targetItem.name : "記録";
                setTimeout(() => showToast(`${itemName} が解放されました！`), 300);
            }
        } else {
            setTimeout(() => showToast("この記録は既に解放されています。"), 500);
        }

        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

/* =========================================================
    コンプリート演出 ＆ エンディング動画（ED.mp4）再生
========================================================= */
(function () {
    const style = document.createElement("style");
    style.textContent = `
    #confettiCanvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2000;
    }
    .complete-overlay {
        position: fixed;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.65);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.5s ease;
        z-index: 2001;
        padding: 20px;
    }
    .complete-overlay.show {
        opacity: 1;
        pointer-events: auto;
    }
    .complete-card {
        position: relative;
        width: min(100%, 340px);
        padding: 36px 26px 28px;
        text-align: center;
        background: #fffdf7;
        border: 2px solid #A969ED;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
        transform: scale(0.8) translateY(20px);
        opacity: 0;
        transition: transform 0.5s cubic-bezier(0.2, 1.2, 0.35, 1), opacity 0.4s ease;
    }
    .complete-overlay.show .complete-card {
        transform: scale(1) translateY(0);
        opacity: 1;
    }
    .complete-card::before {
        content: "";
        position: absolute;
        inset: 8px;
        border: 1px solid rgba(13, 139, 128, 0.4);
        border-radius: 10px;
        pointer-events: none;
    }
    .complete-seal {
        width: 104px;
        height: 104px;
        margin: 0 auto 18px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: linear-gradient(135deg, #A969ED, #F2D8F1);
        color: #fff;
        box-shadow: 0 0 0 4px #fffdf7, 0 0 0 6px #A969ED, 0 6px 16px rgba(0,0,0,.25);
        animation: sealPop 0.7s cubic-bezier(0.2, 1.5, 0.4, 1) 0.25s backwards;
    }
    .complete-seal .seal-main {
        font-size: 10px;
        font-weight: bold;
        letter-spacing: 0.04em;
        line-height: 1;
    }
    .complete-seal .seal-sub {
        margin-top: 6px;
        font-size: 26px;
        font-weight: bold;
        line-height: 1;
    }
    @keyframes sealPop {
        0%   { transform: scale(0) rotate(-45deg); opacity: 0; }
        100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .complete-card h3 {
        font-family: serif;
        font-size: 21px;
        font-weight: bold;
        letter-spacing: 0.06em;
        color: #414f9d;
        margin-bottom: 10px;
    }
    .complete-area {
        display: inline-block;
        padding: 5px 16px;
        margin-bottom: 16px;
        font-size: 13px;
        font-weight: bold;
        color: #fff;
        background: #A969ED;
        border-radius: 999px;
    }
    .complete-desc {
        font-size: 13px;
        line-height: 1.8;
        color: #414f9d;
        margin-bottom: 22px;
    }
    .complete-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        padding: 13px 16px;
        font-size: 15px;
        font-weight: bold;
        color: #fff;
        background: #A969ED;
        border: none;
        border-radius: 50px;
        cursor: pointer;
        transition: transform 0.1s ease, background-color 0.2s ease;
    }
    .complete-btn:hover { background: #A969ED; }
    .complete-btn:active { transform: translateY(2px); }

    /* --- エンディング動画モーダル --- */
    .ed-video-overlay {
        position: fixed;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.92);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.4s ease;
        z-index: 2002;
        padding: 20px;
    }
    .ed-video-overlay.show {
        opacity: 1;
        pointer-events: auto;
    }
    .ed-video-wrapper {
        position: relative;
        width: min(100%, 402px);
        background: #000;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
        border: 2px solid #A969ED;
    }
    .ed-video-wrapper video {
        display: block;
        width: 100%;
        max-height: 75vh;
        max-height: 75dvh;
        background: #000;
    }
    .ed-video-close-btn {
        margin-top: 18px;
        padding: 12px 32px;
        font-size: 14px;
        font-weight: bold;
        color: #fff;
        background: #A969ED;
        border: none;
        border-radius: 50px;
        cursor: pointer;
        transition: background-color 0.2s ease;
    }
    .ed-video-close-btn:hover {
        background: #A969ED;
    }

    @media (prefers-reduced-motion: reduce) {
        .complete-card, .complete-seal { animation: none; transition: opacity .3s ease; }
    }
    `;
    document.head.appendChild(style);

    function launchConfetti(duration = 3500) {
        const canvas = document.createElement("canvas");
        canvas.id = "confettiCanvas";
        document.body.appendChild(canvas);

        const ctx = canvas.getContext("2d");
        const dpr = window.devicePixelRatio || 1;
        function resize() {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener("resize", resize);

        const colors = ["#A969ED", "#F2D8F1", "#ffd700", "#ffffff", "#e99a25"];
        const W = window.innerWidth;
        const pieces = [];

        for (let i = 0; i < 140; i++) {
            pieces.push({
                x: Math.random() * W,
                y: Math.random() * -window.innerHeight,
                w: 6 + Math.random() * 6,
                h: 8 + Math.random() * 8,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: 1.5 + Math.random() * 3,
                drift: -1 + Math.random() * 2,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: -0.1 + Math.random() * 0.2
            });
        }

        const start = performance.now();

        function frame(now) {
            const elapsed = now - start;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            const fade = elapsed > duration - 800
                ? Math.max(0, (duration - elapsed) / 800)
                : 1;
            ctx.globalAlpha = fade;

            pieces.forEach(p => {
                p.y += p.speed;
                p.x += p.drift;
                p.rot += p.rotSpeed;

                if (p.y > window.innerHeight + 20 && elapsed < duration - 1200) {
                    p.y = -20;
                    p.x = Math.random() * window.innerWidth;
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            if (elapsed < duration) {
                requestAnimationFrame(frame);
            } else {
                window.removeEventListener("resize", resize);
                canvas.remove();
            }
        }
        requestAnimationFrame(frame);
    }

// アンケート誘導ポップアップ
function showSurveyOverlay() {
    if (document.querySelector(".survey-overlay")) return;

    const surveyOverlay = document.createElement("div");
    surveyOverlay.className = "complete-overlay survey-overlay";
    surveyOverlay.innerHTML = `
        <div class="complete-card">
            <div class="complete-seal">
                <span class="seal-main">THANK YOU</span>
                <span class="seal-sub">★</span>
            </div>
            <h3>探索お疲れさまでした！</h3>
            <div class="complete-area">アンケートのお願い</div>
            <p class="complete-desc">
                2040橋本未来探査にご参加いただき<br>
                ありがとうございました。<br>
                ぜひご感想をお聞かせください！
            </p>
            <a href="https://forms.gle/au62WYTnLDv4CS7J6" target="_blank" rel="noopener" class="complete-btn" style="text-decoration: none; margin-bottom: 10px;">
                アンケートに回答する ↗
            </a>
            <button type="button" class="btn-outline survey-close-btn" style="padding: 10px 16px; font-size: 13px; font-weight: bold; cursor: pointer;">
                コレクションに戻る
            </button>
        </div>
    `;
    document.body.appendChild(surveyOverlay);

    surveyOverlay.querySelector(".survey-close-btn").addEventListener("click", () => {
        surveyOverlay.classList.remove("show");
        setTimeout(() => surveyOverlay.remove(), 400);
    });

    requestAnimationFrame(() => {
        requestAnimationFrame(() => surveyOverlay.classList.add("show"));
    });
}

// エンディング動画（ED.mp4）再生モーダル
function openEndingVideo() {
    if (document.querySelector(".ed-video-overlay")) return;

    const videoOverlay = document.createElement("div");
    videoOverlay.className = "ed-video-overlay";
    videoOverlay.innerHTML = `
        <div class="ed-video-wrapper">
            <video id="edVideoPlayer" src="ED.mp4" controls playsinline preload="auto"></video>
        </div>
        <button type="button" class="ed-video-close-btn">次へ（アンケートへ）</button>
    `;
    document.body.appendChild(videoOverlay);

    const video = videoOverlay.querySelector("#edVideoPlayer");
    let isClosed = false;

    function closeVideoAndShowSurvey() {
        if (isClosed) return;
        isClosed = true;
        video.pause();
        videoOverlay.classList.remove("show");
        setTimeout(() => {
            videoOverlay.remove();
            showSurveyOverlay();
        }, 400);
    }

    // 動画の再生が最後まで終わったら自動で閉じてアンケートを表示
    video.addEventListener("ended", closeVideoAndShowSurvey);

    // 下のボタンを押して閉じた場合もアンケートを表示
    videoOverlay.querySelector(".ed-video-close-btn").addEventListener("click", closeVideoAndShowSurvey);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            videoOverlay.classList.add("show");
            video.play().catch(() => {});
        });
    });
}

    function showCompleteOverlay() {
        if (document.querySelector(".complete-overlay")) return;

        const banner = document.querySelector(".area-banner");
        const areaName = (banner && banner.textContent.trim()) || "2040橋本未来探査";

        const overlay = document.createElement("div");
        overlay.className = "complete-overlay";
        overlay.innerHTML = `
            <div class="complete-card">
                <div class="complete-seal">
                    <span class="seal-main">COMPLETE</span>
                    <span class="seal-sub">${TOTAL_ITEMS}/${TOTAL_ITEMS}</span>
                </div>
                <h3>コンプリート！</h3>
                <div class="complete-area">${areaName}</div>
                <p class="complete-desc">
                    すべてのピースが集まりました。<br>
                    エンディング映像が解放されました！
                </p>
                <button type="button" class="complete-btn">エンディングを見る ▶</button>
            </div>
        `;
        document.body.appendChild(overlay);

        let videoOpened = false;

        function startEnding() {
            if (videoOpened) return;
            videoOpened = true;
            overlay.classList.remove("show");
            setTimeout(() => overlay.remove(), 400);
            openEndingVideo();
        }

        overlay.querySelector(".complete-btn").addEventListener("click", startEnding);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => overlay.classList.add("show"));
        });

        setTimeout(startEnding, 2800);
    }

    window.celebrateCompletion = function (isNew) {
        const grid = document.getElementById("grid");
        if (grid) grid.classList.add("all-cleared");

        if (!isNew) return;

        launchConfetti();
        setTimeout(showCompleteOverlay, 600);
    };

    window.clearCompletionEffect = function () {
        const grid = document.getElementById("grid");
        if (grid) grid.classList.remove("all-cleared");
    };
})();
