const $ = id => document.getElementById(id);
let goals = [];

function el(tag, text, attrs = {}) {
  const node = document.createElement(tag);
  node.textContent = text;
  Object.assign(node, attrs);
  return node;
}

function render() {
  const free = Number($("hours").value);
  const board = $("board");
  board.replaceChildren();

  if (!(free >= 1 && free <= 100)) {
    $("summary").textContent = "Enter free hours between 1 and 100.";
    return;
  }
  if (!goals.length) {
    $("summary").textContent = "Your board is empty. Add a goal or try the example.";
    return;
  }

  const odds = simulate(free, goals);
  const needed = goals.reduce((sum, g) => sum + g.need, 0);
  $("summary").textContent = needed > free
    ? `You planned ${needed} hours but have ${free}. Lower goals get squeezed: reorder or trim.`
    : `You planned ${needed} of ${free} free hours. ${free - needed < free * 0.2 ? "Little room for bad weeks." : "You have some breathing room."}`;

  goals.forEach((goal, i) => {
    const card = el("li", "");
    card.style.setProperty("--odds", odds[i] + "%");

    const step = el("input", "", {
      value: goal.step, maxLength: 80,
      placeholder: "First 10-minute step",
      oninput: e => (goal.step = e.target.value)
    });
    step.setAttribute("aria-label", "First step for " + goal.name);

    const up = el("button", "Move up", {
      disabled: i === 0,
      onclick: () => { [goals[i - 1], goals[i]] = [goals[i], goals[i - 1]]; render(); }
    });
    const remove = el("button", "Remove", {
      onclick: () => { goals.splice(i, 1); render(); }
    });

    card.append(
      el("strong", odds[i] + "%"),
      el("h2", goal.name),
      el("span", `${goal.need} hours a week`),
      step, up, remove
    );
    board.append(card);
  });
}

$("add").onsubmit = e => {
  e.preventDefault();
  const name = $("name").value.trim();
  const need = Number($("need").value);
  if (!name || !(need > 0)) return;
  if (goals.length >= 6) {
    $("summary").textContent = "Six goals is the limit. Remove one first.";
    return;
  }
  goals.push({ name, need, step: "" });
  e.target.reset();
  render();
};

$("example").onclick = () => {
  $("hours").value = 15;
  goals = [
    { name: "Get an internship", need: 6, step: "Update one resume line" },
    { name: "Get fit", need: 4, step: "Walk for 10 minutes" },
    { name: "Learn guitar", need: 3, step: "Tune the guitar" },
    { name: "Start a blog", need: 4, step: "List 3 post ideas" }
  ];
  render();
};

$("hours").oninput = render;
render();