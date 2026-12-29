import { value } from "./activeButton.js";
import {
  gameZone,
  gameZoneTitle,
  setup,
  scoreEl,
  movesEl,
} from "./htmlElements.js";
import { randomPush } from "./randomPush.js";
let result = randomPush(value);
function startGame() {
  let isChecking = false;
  let ActiveValues = [];
  let score = 0;
  let moves = 0;
  let isReady = false;
  result.map((value) => {
    let div = document.createElement("div");

    setTimeout(() => {
      isReady = true;
      div.classList.add("card-hidden");
    }, 2000);

    gameZoneTitle.classList.add("hidden");
    setup.classList.add("hidden");

    div.textContent = value;
    div.classList.add("card");

    div.setAttribute("value", value);

    gameZone.append(div);

    div.addEventListener("click", () => {
      if (
        !isReady ||
        isChecking ||
        div.classList.contains("active") ||
        div.classList.contains("completed")
      )
        return;
      div.classList.add("active");
      let activeCards = document.querySelectorAll(".active");

      ActiveValues.push(div.getAttribute("value"));
      if (ActiveValues.length === 2) {
        isChecking = true;
        if (ActiveValues[0] === ActiveValues[1]) {
          console.log("togri");
          setTimeout(() => {
            for (let i = 0; i < activeCards.length; i++) {
              activeCards[i].classList.remove("active");
              activeCards[i].classList.add("completed");
            }
            moves++;
            score++;
            scoreEl.textContent = score;
            movesEl.textContent = moves;
            isChecking = false;
          }, 500);

          ActiveValues = [];
        } else {
          console.log("notogri");
          isChecking = true;
          setTimeout(() => {
            for (let i = 0; i < activeCards.length; i++) {
              activeCards[i].classList.remove("active");
            }
            moves++;
            movesEl.textContent = moves;
            isChecking = false;
          }, 500);
          ActiveValues = [];
        }
      }
    });
  });
}

export { startGame };
