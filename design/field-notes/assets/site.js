"use strict";

const stageCopy = {
  source: {
    label: "Source documents",
    text: "A reader remembers a phrase imperfectly. The path starts with searchable passages, before any ranking happens.",
  },
  index: {
    label: "Index and candidate set",
    text: "PostgreSQL full-text matching and trigram similarity offer two routes into the same candidate set: exact words and approximate character fragments.",
  },
  reader: {
    label: "Reader-facing result",
    text: "The reader receives inspectable source passages, not an ungrounded answer. The result has to lead back to the document it came from.",
  },
};

function initPathPlates() {
  document.querySelectorAll("[data-path-plate]").forEach(function (plate) {
    const buttons = Array.from(plate.querySelectorAll("[data-stage-btn]"));
    const label = plate.querySelector("[data-stage-label]");
    const note = plate.querySelector("[data-stage-note]");

    function setStage(stage) {
      const copy = stageCopy[stage];
      if (!copy) return;
      plate.dataset.stage = stage;
      buttons.forEach(function (button) {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.stageBtn === stage),
        );
      });
      if (label) label.textContent = copy.label;
      if (note) note.textContent = copy.text;
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        setStage(button.dataset.stageBtn);
      });
    });
  });
}

function initRetrievalLab() {
  const lab = document.querySelector("[data-lab]");
  if (!lab) return;

  const query = lab.querySelector("#query");
  const weight = lab.querySelector("#weight");
  const mix = lab.querySelector("#mix");
  const ranking = lab.querySelector("#ranking");
  const status = lab.querySelector("#lab-status");
  const passages = [
    "Medicine stock is recorded in the inventory ledger.",
    "A reader searches the document collection.",
    "The volunteer records a consultation.",
    "The index maps words to source passages.",
    "Trigram similarity tolerates a misspelled query.",
  ];

  function tokens(value) {
    return value.toLowerCase().match(/[a-z0-9]+/g) || [];
  }

  function trigrams(word) {
    const padded = "  " + word + " ";
    const set = new Set();
    for (let i = 0; i < padded.length - 2; i += 1) {
      set.add(padded.slice(i, i + 3));
    }
    return set;
  }

  function similarity(a, b) {
    const left = trigrams(a);
    const right = trigrams(b);
    if (!left.size && !right.size) return 0;
    let shared = 0;
    left.forEach(function (gram) {
      if (right.has(gram)) shared += 1;
    });
    return shared / (left.size + right.size - shared);
  }

  function render() {
    const words = Array.from(new Set(tokens(query.value)));
    const exactWeight = Number(weight.value) / 100;
    const items = passages.map(function (text) {
      const passageWords = tokens(text);
      const total = words.reduce(function (sum, word) {
        const exact = passageWords.includes(word) ? 1 : 0;
        const best = passageWords.length
          ? Math.max.apply(
              null,
              passageWords.map(function (candidate) {
                return similarity(candidate, word);
              }),
            )
          : 0;
        return sum + exactWeight * exact + (1 - exactWeight) * best;
      }, 0);
      return {
        text: text,
        score: words.length ? total / words.length : 0,
      };
    });

    items.sort(function (a, b) {
      return b.score - a.score;
    });

    mix.textContent = weight.value + "%";
    if (status) {
      status.textContent =
        words.length + " query word" + (words.length === 1 ? "" : "s");
    }

    ranking.replaceChildren(
      ...items.map(function (item, index) {
        const li = document.createElement("li");
        const rank = document.createElement("span");
        rank.className = "rank";
        rank.textContent = String(index + 1).padStart(2, "0");
        const text = document.createElement("span");
        text.className = "text";
        text.textContent = item.text;
        const score = document.createElement("span");
        score.className = "score";
        score.textContent = item.score.toFixed(2);
        const meter = document.createElement("span");
        meter.className = "meter";
        const fill = document.createElement("span");
        fill.style.width = Math.round(item.score * 100) + "%";
        meter.append(fill);
        li.append(rank, text, score, meter);
        return li;
      }),
    );
  }

  query.addEventListener("input", render);
  weight.addEventListener("input", render);
  lab.querySelectorAll("[data-try]").forEach(function (button) {
    button.addEventListener("click", function () {
      query.value = button.dataset.try;
      render();
      query.focus();
    });
  });

  render();
}

function initHandoffDemo() {
  const demo = document.querySelector("[data-handoff]");
  if (!demo) return;

  const stateMain = demo.querySelector("#state");
  const stateSub = demo.querySelector("#next-view");
  const change = demo.querySelector("#change");
  const reset = demo.querySelector("#reset");
  const plate = document.querySelector("[data-handoff-plate]");
  const log = demo.querySelector("#log");
  let available = true;

  function render() {
    demo.dataset.state = available ? "available" : "off";
    if (plate) plate.dataset.available = String(available);
    stateMain.textContent = available
      ? "Doctor A is available for assignment."
      : "Doctor A is off duty and absent from the assignment list.";
    stateSub.textContent = available
      ? "The next volunteer sees Doctor A in the assignment list."
      : "The next volunteer cannot assign Doctor A until availability is restored.";
    change.textContent = available ? "Unregister Doctor A" : "Restore availability";
    reset.disabled = available;
    if (log) {
      log.textContent = available
        ? "State: requested → confirmed → visible to the next volunteer."
        : "State: change requested → shared state updated → list refreshed.";
    }
  }

  change.addEventListener("click", function () {
    available = !available;
    render();
  });
  reset.addEventListener("click", function () {
    available = true;
    render();
  });

  render();
}

initPathPlates();
initRetrievalLab();
initHandoffDemo();
