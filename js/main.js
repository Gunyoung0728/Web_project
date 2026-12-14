//연결 확인용 JS
console.log("메인 js 연결 확인");

// =========
// 장면 전환
// =========

const heroScene = document.getElementById("hero");
const fireScene = document.getElementById("fire");
const subtitle = document.getElementById("subtitle");

//설명줄 쪼개기(흩어지는 효과를 위해서)
function splitSubtitle() {
  const text = subtitle.textContent.trim();

  //화면에서는 문장 전체를 읽도록(접근성)
  subtitle.setAttribute("aria-label", text);
  subtitle.textContent = "";

  for (const char of text) {
    const span = document.createElement("span");
    span.className = "subtitle-char";
    span.setAttribute("aria-hidden", "true");
    
    //띄워쓰기 > 공백처리, 화면에서 이렇게 해야 폭이 안 사라짐
    if (char === " ") {
      span.textContent = "\u00A0";
    } else {
      span.textContent = char;
    }

    //무작위로 흩어지게 방향, 회전 설정
    const scatterX = (Math.random() -0.5) * 120;
    const scatterY = (Math.random() -0.5) * 90;
    const scatterR = (Math.random() -0.5) * 720;

    span.style.setProperty("--scatter-x", `${scatterX}vw`);
    span.style.setProperty("--scatter-y", `${scatterY}vh`);
    span.style.setProperty("--scatter-r", `${scatterR}deg`);

    subtitle.appendChild(span);
  }
}
splitSubtitle();

//장면 전환 함수(타이틀 > 불멍)
function showScene(nextScene) {
  const currentScene = document.querySelector(".scene.is-active");

  if (currentScene) {
    currentScene.classList.remove("is-active");
  }

  nextScene.classList.add("is-active");
}

//불멍 시작 함수
function startFire() {
  //설명이 타이틀이랑 같이 작아지지 않도록 크기 고정
  subtitle.style.fontSize = getComputedStyle(subtitle).fontSize;

  document.body.classList.add("is-started");
  showScene(fireScene);
}

//타이틀 페이지에서 아무 곳이나 클릭하면 불멍 페이지로
heroScene.addEventListener("click", startFire);

//엔터랑 스페이스바로도 시작 가능하게
document.addEventListener("keydown", function(event) {
  const isStartKey = event.key === "Enter" || event.key === " ";
  const isOnHero = heroScene.classList.contains("is-active");

  if (isStartKey && isOnHero) {
    startFire();
  }
});

// =================
// 게임 아이콘 드래그
// =================

//x,y가 불 근처인지 확인
function isAroundFire(x, y) {
  const rect = fireContainer.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distance = Math.hypot(x - centerX, y - centerY);

  return distance < rect.width;
}

const gameObjects = document.querySelectorAll(".game-object");

gameObjects.forEach(function (object) {
  let startX = 0;
  let startY = 0;
  let isDragging = false;

  //잡기
  object.addEventListener("pointerdown", function (event){
    isDragging = true;
    startX = event.clientX;
    startY = event.clientY;

    object.classList.add("is-dragging");

    object.setPointerCapture(event.pointerId);
  });
  

  //끌기
  object.addEventListener("pointermove", function (event){
    if (!isDragging) {
      return;
    }

    const moveX = event.clientX - startX;
    const moveY = event.clientY - startY;

    object.style.setProperty("--drag-x", `${moveX}px`);
    object.style.setProperty("--drag-y", `${moveY}px`);

    //불 근처에 오면 불이 커지도록
    if (isAroundFire(event.clientX, event.clientY)) {
      fireContainer.classList.add("is-around");
    } else {
      fireContainer.classList.remove("is-around");
    }
  });

  //놓기
  function endDrag(event) {
    if (!isDragging) {
      return;
    }

    isDragging = false;
    object.classList.remove("is-dragging");
    fireContainer.classList.remove("is-around");

    //불 위에 위치하면 게임 실행
    if (isAroundFire(event.clientX, event.clientY)) {
      const gameId = object.dataset.game;
      const gameName = object.querySelector(".game-object-name").textContent;
      openGame(gameId, gameName);
    }

    object.style.setProperty("--drag-x", '0px');
    object.style.setProperty("--drag-y", '0px');
  }

  object.addEventListener("pointerup", endDrag);
  object.addEventListener("pointercancel", endDrag);
});

//==================
//게임 열기 / 닫기
//==================

const gameScene = document.getElementById("game");
const gameTitle = document.getElementById("game-title");
const gameStage = document.getElementById("game-stage");
const gameExit = document.getElementById("game-exit");
const fireContainer = document.getElementById("fire-container");

const games = {};

//지금 실행하고 있는 게임
let currentGameId = null;

//게임 오픈
function openGame(gameId, gameName) {
  currentGameId = gameId;
  gameTitle.textContent = gameName;
  gameStage.innerHTML = "";

  const game = games[gameId];

  if (game) {
    game.start(gameStage);
  } else {
    gameStage.textContent = "준비 중인 게임이에요";
  }

  showScene(gameScene);
}

//게임 닫기 > 불멍
function closeGame() {
  const game = games[currentGameId];

  if (game && game.stop) {
    game.stop();
  }

  currentGameId = null;
  gameStage.innerHTML = "";
  showScene(fireScene);
}

gameExit.addEventListener("click", closeGame);



