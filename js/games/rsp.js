//가위바위보 게임

const RSP_HANDS = {
  rock: "👊",
  scissors: "✌️",
  paper: "🖐️"
};

//이기는 수(왼쪽이 이기는)
const RSP_WINS = {
  rock: "scissors",
  scissors: "paper",
  paper: "rock"
}

//승패 판정
function WinLoseRsp(me, computer) {
  if (me === computer) {
    return "draw";
  }

  if (RSP_WINS[me] === computer) {
    return "win";
  }

  return "lose";
}

games.rsp = {
  start: function (stage) {
    let winCount = 0;
    let drawCount = 0;
    let loseCount = 0;

    //게임 화면 html
    stage.innerHTML = `
      <p class="game-msg" id="rsp-msg">무엇을 낼까요?</p>
      <p class="game-display" id="rsp-display">🤩 vs 🤖</p>
      <div class="game-choices">
        <button class="game-choice" type="button" data-hand="rock" aria-label="바위">👊</button>
        <button class="game-choice" type="button" data-hand="scissors" aria-label="가위">✌️</button>
        <button class="game-choice" type="button" data-hand="paper" aria-label="보">🖐️</button>
      </div>
      <p class="game-info" id="rsp-score">승 0 : 무 0 : 패 0</p>
      `;

      const message = stage.querySelector("#rsp-msg");
      const display = stage.querySelector("#rsp-display");
      const score = stage.querySelector("#rsp-score");
      const buttons = stage.querySelectorAll(".game-choice");

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          const me = button.dataset.hand;

          const handNames = Object.keys(RSP_HANDS);
          const computer = handNames[Math.floor(Math.random() * handNames.length)];

          const result = WinLoseRsp(me, computer);

          display.textContent = `🤩 ${RSP_HANDS[me]} vs ${RSP_HANDS[computer]} 🤖`;

          if (result === "win") {
            winCount = winCount + 1;
            message.textContent = "이겼습니다!!";
          } else if (result === "lose") {
            loseCount = loseCount + 1;
            message.textContent = "졌습니다..ㅠㅠ";
          } else {
            drawCount = drawCount + 1;
            message.textContent = "무승부";
          }

          score.textContent = `승 ${winCount} : 무 ${drawCount} : 패 ${loseCount}`;
        });
      });
  },

  stop: function () {
    //일단 다른게임에서 사용할 예정
  }
}
