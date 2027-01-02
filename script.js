const acticheckSteps = [
  {
    key: "skinType",
    question: "Cili eshte tipi yt i lekures?",
    hint: "Baza per perzgjedhjen e tekstures.",
    options: [
      { value: "normale", label: "Normale" },
      { value: "yndyrshme", label: "E yndyrshme" },
      { value: "thate", label: "E thate" },
      { value: "kombinuar", label: "E kombinuar" }
    ]
  },
  {
    key: "sensitivity",
    question: "Sa e ndjeshme eshte lekura jote?",
    hint: "Ndihmon per te shmangur irritimin.",
    options: [
      { value: "ulet", label: "E ulet" },
      { value: "mesme", label: "Mesatare" },
      { value: "larte", label: "E larte (skuqem / djegem lehte)" }
    ]
  },
  {
    key: "goal",
    question: "Cili eshte objektivi kryesor tani?",
    hint: "Zgjedh prioritetin #1.",
    options: [
      { value: "barrier", label: "Barrierë e shendoshe & hidratim" },
      { value: "acne", label: "Akne & pore te bllokuara" },
      { value: "tone", label: "Njolla & ton i pabarabarte" },
      { value: "antiage", label: "Teksture & anti-age" }
    ]
  },
  {
    key: "experience",
    question: "Sa eksperience ke me aktive te forta?",
    hint: "Retinol, AHA (glikolik), BHA (salicilik).",
    options: [
      { value: "fillestar", label: "Fillestar (vetem bazat)" },
      { value: "mesatar", label: "Mesatar (1-2 aktive ne jave)" },
      { value: "avancuar", label: "I avancuar (rutine e konsoliduar)" }
    ]
  },
  {
    key: "spf",
    question: "A perdor SPF ne mengjes?",
    hint: "E domosdoshme kur ka aktive ne rutine.",
    options: [
      { value: "po", label: "Po, cdo dite" },
      { value: "nganjehere", label: "Rralle / vetem ne diell te fort" },
      { value: "jo", label: "Jo ende" }
    ]
  },
  {
    key: "irritationHistory",
    question: "A ke pasur irritim ose qerim nga produkte te meparshme?",
    hint: "Per te vendosur nese duhet pauze.",
    options: [
      { value: "jo", label: "Jo" },
      { value: "lehte", label: "Lehte (vetem tharje)" },
      { value: "po", label: "Po, shpesh" }
    ]
  },
  {
    key: "sunReaction",
    question: "Si reagon lekura jote ne diell?",
    hint: "Per mbrojtjen ditore.",
    options: [
      { value: "ulet", label: "Rralle skuqem" },
      { value: "mesme", label: "Mbeten njolla pas diellit" },
      { value: "larte", label: "Skuqem / digjem shpejt" }
    ]
  },
  {
    key: "routineLength",
    question: "Sa hapa don ne rutinen tende?",
    hint: "Qendrueshmeria fiton.",
    options: [
      { value: "minimal", label: "Minimale (3-4 hapa)" },
      { value: "full", label: "Me te plote (me aktive te ndara)" }
    ]
  }
];

let stepIndex = 0;
const quizAnswers = {};

const elCounter = document.getElementById("stepCounter");
const elQuestion = document.getElementById("stepQuestion");
const elHint = document.getElementById("stepHint");
const elProgress = document.getElementById("progressFill");
const elOptions = document.getElementById("stepOptions");
const btnPrev = document.getElementById("prevStepBtn");
const btnNext = document.getElementById("nextStepBtn");
const genBox = document.getElementById("generateRoutineBox");
const btnGenerate = document.getElementById("generateRoutineBtn");
const elOutput = document.getElementById("routineOutput");

function renderQuizStep() {
  const step = acticheckSteps[stepIndex];
  elCounter.textContent = "Pyetja " + (stepIndex + 1) + " nga " + acticheckSteps.length;
  elQuestion.textContent = step.question;
  elHint.textContent = step.hint;
  elProgress.style.width = ((stepIndex + 1) / acticheckSteps.length) * 100 + "%";

  elOptions.innerHTML = step.options
    .map((opt) => {
      const selected = quizAnswers[step.key] === opt.value ? "is-selected" : "";
      return '<button type="button" class="option-card ' + selected + '" data-value="' + opt.value + '">' + opt.label + "</button>";
    })
    .join("");

  elOptions.querySelectorAll(".option-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      quizAnswers[step.key] = btn.dataset.value;
      renderQuizStep();
    });
  });

  btnPrev.disabled = stepIndex === 0;
  btnNext.textContent =
    stepIndex === acticheckSteps.length - 1 ? "Perfundo pyetjet" : "Vazhdo";
}

function renderFinalRoutine() {
  const sensitive =
    quizAnswers.sensitivity === "larte" || quizAnswers.irritationHistory === "po";

  const amSteps = [
    "1. Pastrues i bute (ose vetem uje nese je shume e thate)",
    sensitive
      ? "2. Acid Hialuronik ose Niacinamide (qetesim & balance)"
      : quizAnswers.goal === "tone"
        ? "2. Vitamin C (antioksidant & shkelqim)"
        : "2. Niacinamide (pore & barriere)",
    "3. Krem hidratues",
    quizAnswers.spf === "po"
      ? "4. SPF 30+ (mbrojtje ditore)"
      : "4. SPF 30+ — SHTIM I MENJEDHERSHEM (mos kalo aktive pa SPF)"
  ];

  let pmActive = "Hidratim barrieror (pa aktive te forta per 1-2 jave)";
  if (!sensitive) {
    if (quizAnswers.goal === "acne") {
      pmActive = "Acid Salicilik (BHA) ose Acid Azelaik (2-3 nete/jave)";
    } else if (quizAnswers.goal === "tone") {
      pmActive = "Acid Glikolik (AHA) ose Acid Azelaik (2 nete/jave)";
    } else if (quizAnswers.goal === "antiage" && quizAnswers.experience !== "fillestar") {
      pmActive = "Retinol (fillo 2 nete/jave, jo bashke me AHA/BHA)";
    }
  }

  const pmSteps = [
    "1. Pastrues i bute (ose double cleanse nese ke SPF/grim)",
    "2. " + pmActive,
    "3. Krem hidratues (ose shtrese me e trashe ne netet pa aktive)"
  ];

  elOutput.classList.remove("hidden");
  elOutput.innerHTML =
    "<h3>Rutina jote e personalizuar</h3>" +
    '<div class="routine-grid">' +
    '<div class="routine-box am-box"><h4>Ne mengjes (AM)</h4><ul>' +
    amSteps.map((x) => "<li>" + x + "</li>").join("") +
    "</ul></div>" +
    '<div class="routine-box pm-box"><h4>Ne mbremje (PM)</h4><ul>' +
    pmSteps.map((x) => "<li>" + x + "</li>").join("") +
    "</ul></div>" +
    "</div>" +
    '<p class="routine-warning">Kujdes: Mos i perziej Retinol, AHA dhe BHA ne te njejten nate; fut vetem nje aktiv te ri ne jave.</p>' +
    '<button type="button" class="btn-secondary" id="resetQuizBtn">Nisja nga e para</button>';

  document.getElementById("resetQuizBtn").addEventListener("click", () => {
    stepIndex = 0;
    genBox.classList.add("hidden");
    elOutput.classList.add("hidden");
    renderQuizStep();
  });
}

if (btnPrev && btnNext && elOptions) {
  btnPrev.addEventListener("click", () => {
    if (stepIndex > 0) {
      stepIndex--;
      genBox.classList.add("hidden");
      renderQuizStep();
    }
  });

  btnNext.addEventListener("click", () => {
    const step = acticheckSteps[stepIndex];
    if (!quizAnswers[step.key]) {
      quizAnswers[step.key] = step.options[0].value;
    }
    if (stepIndex < acticheckSteps.length - 1) {
      stepIndex++;
      renderQuizStep();
    } else {
      genBox.classList.remove("hidden");
      genBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  btnGenerate?.addEventListener("click", renderFinalRoutine);
  renderQuizStep();
}

const checkBtn = document.getElementById("check-btn");
if (checkBtn) {
  checkBtn.addEventListener("click", function () {
    const a1 = document.getElementById("active-1").value;
    const a2 = document.getElementById("active-2").value;
    const result = document.getElementById("check-result");

    if (a1 === a2) {
      result.textContent = "E verdhe: Ke zgjedhur te njejtin perberes dy here. Nuk ka nevoje per dyfishim.";
      result.style.color = "#eab308";
      return;
    }

    const pair = [a1, a2].sort().join("+");

    const redPairs = ["aha+retinol", "bha+retinol", "aha+bha"];
    const yellowPairs = ["retinol+vitc", "aha+vitc", "bha+vitc", "azelaic+retinol", "aha+azelaic"];

    if (redPairs.includes(pair)) {
      result.textContent = "E kuqe: Kombinim me rrezik te larte irritimi. Mos i perdor ne te njejten kohe.";
      result.style.color = "#ef4444";
    } else if (yellowPairs.includes(pair)) {
      result.textContent = "E verdhe: Kerkon kujdes. Ndaji mes mengjesit (Vitamin C) dhe mbremjes , mos i perdor ne te njejten kohe.";
      result.style.color = "#eab308";
    } else {
      result.textContent = "E gjelber: Kombinim i sigurt per shumicen e lekurave.";
      result.style.color = "#4ade80";
    }
  });
}

const adminForm = document.getElementById("admin-add-form");
const adminBody = document.getElementById("admin-table-body");
const adminMsg = document.getElementById("admin-msg");
const adminCount = document.getElementById("admin-count");

function loadAdminItems() {
  if (!adminBody) return;
  const items = JSON.parse(localStorage.getItem("acticheck_admin_items") || "[]");
  adminBody.innerHTML = "";

  items.forEach((item, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + item.name + "</td>" +
      "<td>" + item.role + "</td>" +
      "<td>" + item.time + "</td>" +
      "<td>" + item.risk + "</td>" +
      '<td><button type="button" data-idx="' + idx + '" class="del-item">Fshij</button></td>';
    adminBody.appendChild(tr);
  });

  if (adminCount) {
    adminCount.textContent = String(7 + items.length);
  }
}

if (adminForm) {
  loadAdminItems();

  adminForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("ing-name").value.trim();
    const role = document.getElementById("ing-role").value.trim();
    const time = document.getElementById("ing-time").value;
    const risk = document.getElementById("ing-risk").value;

    if (!name || !role) return;

    const items = JSON.parse(localStorage.getItem("acticheck_admin_items") || "[]");
    items.push({ name, role, time, risk });
    localStorage.setItem("acticheck_admin_items", JSON.stringify(items));

    adminForm.reset();
    if (adminMsg) adminMsg.textContent = "Perberesi u shtua ne listen lokale.";
    loadAdminItems();
  });
}

if (adminBody) {
  adminBody.addEventListener("click", function (e) {
    if (!e.target.classList.contains("del-item")) return;
    const idx = Number(e.target.getAttribute("data-idx"));
    const items = JSON.parse(localStorage.getItem("acticheck_admin_items") || "[]");
    items.splice(idx, 1);
    localStorage.setItem("acticheck_admin_items", JSON.stringify(items));
    loadAdminItems();
  });
}