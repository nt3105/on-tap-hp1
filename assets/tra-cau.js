"use strict";

function normalizeLookupText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/đ/g, "d").replace(/\s+/g, " ").trim();
}

function renderLookup() {
  const index = questions.map(question => ({
    question,
    searchable: normalizeLookupText([question.text, ...question.options].join(" "))
  }));
  app.innerHTML = `<div class="inner-page">
    ${titleBlock("Tra câu hỏi", "Tìm theo số câu, nội dung câu hỏi hoặc phương án trả lời.")}
    <section class="card lookup">
      <label for="lookup-query"><strong>Tìm câu hỏi</strong></label>
      <input id="lookup-query" type="search" placeholder="Nhập số câu hoặc từ khóa" autocomplete="off">
      <fieldset class="setup-group">
        <legend>Lọc theo đáp án đúng</legend>
        <div class="filters" id="lookup-filters">
          ${["Tất cả", ...letters].map((label, index) =>
            `<button class="filter" type="button" data-answer="${index - 1}" aria-pressed="${index === 0}">${label}</button>`).join("")}
        </div>
      </fieldset>
      <p class="muted lookup-count" role="status"></p>
      <div class="review-list"></div>
      <button type="button" class="button secondary lookup-more" hidden>Xem thêm câu</button>
    </section>
  </div>`;

  const input = app.querySelector("#lookup-query");
  const filters = app.querySelector("#lookup-filters");
  const count = app.querySelector(".lookup-count");
  const list = app.querySelector(".review-list");
  const more = app.querySelector(".lookup-more");
  let answer = -1;
  let matches = [];
  let shown = 0;

  function appendResults() {
    const page = matches.slice(shown, shown + 25);
    list.insertAdjacentHTML("beforeend", page.map(({ question }) => {
      const letter = letters[question.answer];
      return reviewMarkup(question, `Câu ${question.id}`,
        `<span class="tag good">Đáp án ${letter}</span>`,
        `Đáp án đúng: ${letter}. ${escaped(question.options[question.answer])}`);
    }).join(""));
    shown += page.length;
    more.hidden = shown >= matches.length;
    if (matches.length === 1) list.firstElementChild.open = true;
  }

  function search() {
    const query = normalizeLookupText(input.value);
    const number = /^(?:(cau)\s*|#)?(\d+)$/.exec(query);
    const useId = number && (number[1] || query.startsWith("#") || Number(number[2]) <= questions.length);
    matches = index.filter(({ question, searchable }) =>
      (answer === -1 || question.answer === answer) &&
      (useId ? question.id === Number(number[2]) : searchable.includes(query)));
    shown = 0;
    list.replaceChildren();
    count.textContent = matches.length ? `${matches.length} câu hỏi` : "Không tìm thấy câu nào. Thử đổi từ khóa hoặc chọn Tất cả.";
    appendResults();
  }

  input.addEventListener("input", search);
  filters.addEventListener("click", event => {
    const selected = event.target.closest("[data-answer]");
    if (!selected) return;
    answer = Number(selected.dataset.answer);
    for (const button of filters.children) button.setAttribute("aria-pressed", String(button === selected));
    search();
  });
  more.addEventListener("click", appendResults);
  search();
}
