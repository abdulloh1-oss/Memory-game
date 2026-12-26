import { value } from "./activeButton.js";
import { gameZone, gameZoneTitle, setup, scoreEl } from "./htmlElements.js";
import { randomPush } from "./randomPush.js";
let result = randomPush(value);
function startGame() {
  let isChecking = false;
  let ActiveValues = [];
  let score = 0;

  result.map((value) => {
    let div = document.createElement("div");
    gameZoneTitle.classList.add("hidden");
    setup.classList.add("hidden");

    div.textContent = value;
    div.classList.add("card");

    div.setAttribute("value", value);

    gameZone.append(div);
    div.addEventListener("click", () => {
      if (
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
            score++;
            scoreEl.textContent = score;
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
            isChecking = false;
          }, 500);
          ActiveValues = [];
        }
      }
    });
  });
}

export { startGame };
