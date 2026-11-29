"use strict";

function renderOutline() {
  const count = questions.length;
  const articles = questions.map(question => {
    const options = question.options.map((text, index) => {
      const correct = index === question.answer;
      return `<li${correct ? ' class="outline-correct"' : ""}>
        <strong>${letters[index]}.</strong>
        <span>${escaped(text)}${correct ? ' <small>✓ Đáp án đúng</small>' : ""}</span>
      </li>`;
    }).join("");
    return `<article class="outline-question" id="outline-q-${question.id}">
      <h2 tabindex="-1"><span>Câu ${question.id}.</span> ${escaped(question.text)}</h2>
      <ul>${options}</ul>
    </article>`;
  }).join("");

  app.innerHTML = `<div class="inner-page outline">
    ${titleBlock("Đề cương", `${count} câu theo thứ tự trong tài liệu.`)}
    <form class="outline-jump">
      <label for="outline-number">Đến câu</label>
      <input type="number" inputmode="numeric" id="outline-number" min="1" max="${count}" step="1" required placeholder="1–${count}">
      <button class="button secondary" type="submit">Đi tới</button>
    </form>
    <div class="card outline-pages">${articles}</div>
  </div>`;

  const form = app.querySelector(".outline-jump");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const id = form.querySelector("input").valueAsNumber;
    const heading = app.querySelector(`#outline-q-${id} h2`);
    if (heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: "start" });
    }
  });
}
