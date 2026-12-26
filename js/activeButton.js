import { sizeButtons } from "./htmlElements.js";

function activeButton(callback) {
  callback(sizeButtons[0].value);
  sizeButtons[1].addEventListener("click", () => {
    if (sizeButtons[0].getAttribute("aria-pressed")) {
      sizeButtons[1].setAttribute("aria-pressed", true);
      sizeButtons[0].setAttribute("aria-pressed", false);
      callback(sizeButtons[1].value);
    }
  });

  sizeButtons[0].addEventListener("click", () => {
    if (sizeButtons[1].getAttribute("aria-pressed")) {
      sizeButtons[0].setAttribute("aria-pressed", true);
      sizeButtons[1].setAttribute("aria-pressed", false);
      callback(sizeButtons[0].value);
    }
  });
}
let value;
activeButton((selected) => {
  value = selected;
});
export { activeButton, value };
