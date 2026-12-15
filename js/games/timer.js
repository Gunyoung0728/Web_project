//10초 맞추기 게임

const TIMER_GOAL = 10;
const TIMER_PEEK = 3; //몇 초동안 보여줄지

const TIMER_GRADES = [
  { within: 0.1, text: "대단합니다. 시계인가요?"},
  { within: 0.5, text: "감이 좋습니다. 한 번 더?"},
  { within: Infinity, text: "조금 더 멍때리러 가실까요...."}
];

//기록 저장용
let timerBest = null;
let timerFrameId = null;

games.timer = {
  start: function (stage) {
    let state = "ready";
    let startedAt = 0;

    stage.innerHTML = `
      <p class="game-msg" id="timer-msg"></p>
      <div class="game-panel" id="timer-panel"></div>
      <button class="game-button" id="timer-button" type="button"></button>
      <p class="game-info" id="timer-info"></p>
    `;

    const message = stage.querySelector("#timer-msg");
    const panel = stage.querySelector("#timer-panel");
    const button = stage.querySelector("#timer-button");
    const info = stage.querySelector("#timer-info");
    
    function getElapsed() {
      return (performance.now() - startedAt) / 1000;
    }

    function showBest() {
      if (timerBest === null) {
        info.textContent = "최고 기록 없음";
      } else {
        info.textContent = `최고 기록 : ${timerBest.toFixed(2)}초 차이`;
      }
    }

    function tick() {
      const elapsed = getElapsed();

      if (elapsed < TIMER_PEEK) {
        panel.textContent = elapsed.toFixed(2);
      } else {
        panel.textContent = "??.??";
      }

      timerFrameId = requestAnimationFrame(tick);
    }

    function setReady() {
      state = "ready";
      message.textContent = `${TIMER_GOAL}초에 멈춰보세요!!`;
      panel.textContent = "0.00";
      button.textContent = "시작";
    }

    function begin() {
      state = "running";
      startedAt = performance.now();
      message.textContent = "멈추고 싶을 때 누르세요";
      button.textContent = "멈춤";
      tick();
    }

    function finish() {
      cancelAnimationFrame(timerFrameId);

      const elapsed = getElapsed();
      const gap = Math.abs(elapsed - TIMER_GOAL);

      const grade = TIMER_GRADES.find(function (item) {
        return gap <= item.within;
      });

      if (timerBest === null || gap < timerBest) {
        timerBest = gap;
      }

      state = "done";
      panel.textContent = elapsed.toFixed(2);
      message.textContent = `${grade.text} (${gap.toFixed(2)}초 차이)`;
      button.textContent = "다시하기";
      showBest();
    }

    button.addEventListener("click", function (){
      if (state === "ready") {
        begin();
      } else if (state === "running") {
        finish();
      } else {
        setReady();
      }
    });

    setReady();
    showBest();
    button.focus();
  },

  stop: function () {
    cancelAnimationFrame(timerFrameId);
  }
};
