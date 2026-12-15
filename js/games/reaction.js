//반응속도 테스트 게임

const REACTION_MIN_WAIT = 1500; //최소대기시간 밀리초 단위
const REACTION_MAX_WAIT = 4000; //최대대기시간 밀리초 단위

let reactionBest = null;
let reactionTimeoutId = null;

games.reaction = {
  start: function (stage) {
    let state = "ready";
    let goAt = 0;

    stage.innerHTML = `
    <div class="reaction-area" id="reaction-area">
      <p class="game-msg" id="reaction-msg"></p>
      <p class="game-panel" id="reaction-panel"></p>
      <p class="game-info" id="reaction-info"></p>
    </div>
    `;

    const message = stage.querySelector("#reaction-msg");
    const panel = stage.querySelector("#reaction-panel");
    const info = stage.querySelector("#reaction-info");
    const area = stage.querySelector("#reaction-area");
    const gameScreen = document.getElementById("game");

    function showBest() {
      if (reactionBest === null) {
        info.textContent = "최고 기록 없음";
      } else {
        info.textContent = `최고 기록 : ${reactionBest}ms`;
      }
    }

    function setColor(colorClass) {
      gameScreen.classList.remove("red", "green");

      if (colorClass) {
        gameScreen.classList.add(colorClass);
      }
    }

    function setReady() {
      state = "ready";
      setColor("");
      message.textContent = "화면을 누르면 시작합니다";
      panel.textContent = "시작";
    }

    function wait() {
      state = "waiting";
      setColor("red");
      message.textContent = "초록색이 되면 눌러요!!";
      panel.textContent = "기다리세요...";

      const delay = REACTION_MIN_WAIT + Math.random() * (REACTION_MAX_WAIT - REACTION_MIN_WAIT);
      reactionTimeoutId = setTimeout(go, delay);
    }

    function go() {
      state = "go";
      setColor("green");
      message.textContent = "지금!!";
      panel.textContent = "클릭!!";
      goAt = performance.now();
    }

    function record() {
      const reactionMs = Math.round(performance.now() - goAt);

      if (reactionBest === null || reactionMs < reactionBest) {
        reactionBest = reactionMs;
      }

      state = "result";
      setColor("");
      message.textContent = "다시 할려면 화면을 누르세요";
      panel.textContent = `${reactionMs}ms`;
      showBest();
    }

    function tooEarly() {
      clearTimeout(reactionTimeoutId);
      state = "result";
      setColor("");
      message.textContent = "너무 빠릅니다! 초록색이 된 후에 누르세요";
      panel.textContent = "다시!";
      showBest();
    }

    function press() {
      if (state === "ready" || state === "result") {
        wait();
      } else if (state === "waiting") {
        tooEarly();
      } else if (state === "go") {
        record();
      }
    }

    area.addEventListener("click", press);

    setReady();
    showBest();
    panel.focus();
  },

  stop: function () {
    clearTimeout(reactionTimeoutId);
    document.getElementById("game").classList.remove("red", "green")
  }
};