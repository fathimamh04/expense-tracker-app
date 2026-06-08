/* =====================================================
🍓 MY BUDGET CORNER - FINAL APP.JS
===================================================== */

/* =========================
   STATE (MEMORY SYSTEM)
========================= */

let budget = 0;
let expenses = [];
let expenseChart;

/* =========================
   DOM ELEMENTS
========================= */

const budgetInput = document.getElementById("budget-input");
const itemName = document.getElementById("item-name");
const itemAmount = document.getElementById("item-amount");
const category = document.getElementById("category");

const progressText = document.getElementById("progress");
const transactionList = document.getElementById("transaction-list");

const messageBox = document.getElementById("msg");
const buddyImg = document.getElementById("buddy-img");

/* =========================
   INIT
========================= */

window.onload = () => {
    loadData();
    render();
    initChart();
};

/* =========================
   LOCAL STORAGE
========================= */

function saveData() {
    localStorage.setItem("budget", budget);
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadData() {
    budget = Number(localStorage.getItem("budget")) || 0;
    expenses = JSON.parse(localStorage.getItem("expenses")) || [];
}

/* =========================
   BUDGET
========================= */

function saveBudget() {
    const value = Number(budgetInput.value);

    if (value <= 0) return;

    budget = value;
    saveData();
    render();
}

/* =========================
   ADD EXPENSE
========================= */

function addEntry() {
    const name = itemName.value.trim();
    const amount = Number(itemAmount.value);
    const cat = category.value;

    if (!name || !amount) return;

    expenses.push({
        id: Date.now(),
        name,
        amount,
        category: cat,
        date: new Date().toLocaleDateString()
    });

    itemName.value = "";
    itemAmount.value = "";

    saveData();
    render();
}

/* =========================
   DELETE EXPENSE
========================= */

function deleteExpense(id) {
    expenses = expenses.filter(e => e.id !== id);
    saveData();
    render();
}

/* =========================
   TOTAL SPENT
========================= */

function getTotalSpent() {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
}

/* =========================
   CHARACTER SYSTEM
========================= */

function updateCharacter(total) {
    const percent = budget ? (total / budget) * 100 : 0;

    if (budget === 0) {
        buddyImg.src = "assets/idleog.png";
        messageBox.textContent = "Set your budget first 💖";
    }
    else if (percent < 50) {
        buddyImg.src = "assets/happyjump.png";
        messageBox.textContent = "You're doing great ✨";
    }
    else if (percent < 80) {
        buddyImg.src = "assets/thinking.png";
        messageBox.textContent = "Careful… spending rising 👀";
    }
    else {
        buddyImg.src = "assets/worried.png";
        messageBox.textContent = "Budget almost finished 😭";
    }
}

/* =========================
   CATEGORY COLORS
========================= */

function getCategoryClass(cat) {
    switch (cat.toLowerCase()) {
        case "food": return "cat-food";
        case "tech": return "cat-tech";
        case "cute stuff": return "cat-cute";
        case "fashion": return "cat-fashion";
        default: return "cat-others";
    }
}

/* =========================
   RENDER UI
========================= */

function render() {
    const total = getTotalSpent();

    // budget text (NO fake default values)
    progressText.textContent =
        budget > 0 ? `$${total} / $${budget}` : "No budget set";

    updateCharacter(total);

    transactionList.innerHTML = "";

    expenses.slice().reverse().forEach(e => {
        const div = document.createElement("div");
        div.className = `transaction-item ${getCategoryClass(e.category)}`;

        div.innerHTML = `
            <div class="item-info">
                <h4>${e.name}</h4>
                <span>${e.date}</span>
            </div>

            <div class="item-right">
                <span class="item-amount">$${e.amount}</span>
                <button onclick="deleteExpense(${e.id})">❌</button>
            </div>
        `;

        transactionList.appendChild(div);
    });

    updateChart();
}

/* =========================
   CHART SYSTEM
========================= */

function initChart() {
    const ctx = document.getElementById("expenseChart");

    if (!ctx) return;

    expenseChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Food", "Tech", "Cute", "Fashion", "Others"],
            datasets: [{
                data: [0, 0, 0, 0, 0],
                backgroundColor: [
                    "#ffadad",
                    "#a0c4ff",
                    "#ffb3d9",
                    "#bde0fe",
                    "#fff1b6"
                ]
            }]
        },
        options: {
            responsive: true
        }
    });
}

function updateChart() {
    if (!expenseChart) return;

    let totals = {
        food: 0,
        tech: 0,
        cute: 0,
        fashion: 0,
        others: 0
    };

    expenses.forEach(e => {
        const c = e.category.toLowerCase();

        if (c === "food") totals.food += e.amount;
        else if (c === "tech") totals.tech += e.amount;
        else if (c === "cute stuff") totals.cute += e.amount;
        else if (c === "fashion") totals.fashion += e.amount;
        else totals.others += e.amount;
    });

    expenseChart.data.datasets[0].data = [
        totals.food,
        totals.tech,
        totals.cute,
        totals.fashion,
        totals.others
    ];

    expenseChart.update();
}

/* =========================
   PDF REPORT (TEXT VERSION)
========================= */

function generatePDF() {
    let report = `
🍓 MY BUDGET CORNER REPORT

Budget: $${budget}
Total Spent: $${getTotalSpent()}

-------------------------
EXPENSE LIST:
`;

    expenses.forEach(e => {
        report += `- ${e.name} | $${e.amount} | ${e.category} | ${e.date}\n`;
    });

    const blob = new Blob([report], { type: "text/plain" });
    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "budget-report.txt";
    a.click();
}
setInterval(() => {

    const current = buddyImg.src;

    if (current.includes("idleog.png")) {
        buddyImg.src = "assets/idleogblink.png";

        setTimeout(() => {
            buddyImg.src = "assets/idleog.png";
        }, 200);
    }

    else if (current.includes("worried.png")) {
        buddyImg.src = "assets/worriedblink.png";

        setTimeout(() => {
            buddyImg.src = "assets/worried.png";
        }, 200);
    }

    else if (current.includes("proud.png")) {
        buddyImg.src = "assets/proudblink.png";

        setTimeout(() => {
            buddyImg.src = "assets/proud.png";
        }, 200);
    }

    else if (current.includes("shysmile.png")) {
        buddyImg.src = "assets/shysmileblink.png";

        setTimeout(() => {
            buddyImg.src = "assets/shysmile.png";
        }, 200);
    }

}, 4000);