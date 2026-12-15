const UPDOWN_MAX = 1000; //숫자 범위 1 ~ 1000
const UPDOWN_LIMIT = 7 //시도 횟수 제한 : 7번만 가능

function makeUpdownAnswer() {
    return Math.floor(Math.random() * UPDOWN_MAX) + 1;
}

games.updown = {
    start: function (stage) {
        let answer = makeUpdownAnswer();
        let tryCount = 0;

        //업다운 화면 html
        stage.innerHTML = `
        <p class="game-msg" id="updown-msg"></p>
        <div class="game-panel" id="updown-panel">?</div>
        <form class="game-form" id="updown-form">
            <input class="game-input" id="updown-input" type="number" placeholder="숫자" aria-label="숫자 입력">
            <button class="game-button" type="submit">확인</button>
        </form> 
        <button class="game-button" id="updown-restart" type="button" hidden>다시하기</button>
        <p class="game-info" id="updown-info"></p>
        `;

        const message = stage.querySelector("#updown-msg");
        const panel = stage.querySelector("#updown-panel");
        const form = stage.querySelector("#updown-form");
        const input = stage.querySelector("#updown-input");
        const restart = stage.querySelector("#updown-restart");
        const info = stage.querySelector("#updown-info");

        //시작할때
        function resetUpdown() {
            answer = makeUpdownAnswer();
            tryCount = 0;

            message.textContent = `1부터 ${UPDOWN_MAX} 사이의 숫자를 맞혀보세요`;
            panel.textContent = "?";
            info.textContent = `남은 기회 : ${UPDOWN_LIMIT}`;

            form.hidden = false;
            restart.hidden = true;
            input.value = "";
            input.focus();
        }

        //끝날때
        function endUpdown() {
            form.hidden = true;
            restart.hidden = false;
        }

        //확인 버튼, 엔터
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const guess = Number(input.value);

            //잘못 입력했을때(숫자말고 글자 입력하는 경우, 숫자 범위를 벗어난 경우)
            if (!Number.isInteger(guess) || guess < 1 || guess > UPDOWN_MAX) {
                message.textContent = `1부터 ${UPDOWN_MAX} 사이의 숫자(정수)만 입력해주세요!!!`;
                input.value = "";
                return;
            }

            tryCount = tryCount + 1;
            const leftCount = UPDOWN_LIMIT - tryCount;

            panel.textContent = guess;
            info.textContent = `남은 기회 : ${leftCount}`;
            input.value = "";

            if (guess === answer) {
                message.textContent = `정답입니다! ${tryCount}}번 만에 맞혔습니다!!!`;
                endUpdown();
            } else if (leftCount <= 0) {
                message.textContent = `아깝습니다... 정답은 ${answer} 이었습니다`;
                panel.textContent = answer;
                endUpdown();
            } else if (guess < answer) {
                message.textContent = "UP!! 더 큰 숫자입니다";
            } else {
                message.textContent = "DOWN!! 더 작은 숫자입니다";
            }
        });

        restart.addEventListener("click", resetUpdown);

        resetUpdown();
    },

    stop: function () {
        //일단 다른게임에서 사용할 예정, 여기선 사용안함. 그냥 보기 편할려고
        //스타트가 있음 멈추는것도 있어야 하는법
    }
}