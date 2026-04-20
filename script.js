let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const nameInp = document.getElementById("name");
const priceInp = document.getElementById("price");
const qtyInp = document.getElementById("qty");
const catInp = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("expenseList");
const totalDisplay = document.getElementById("grandTotal");
const filterInp = document.getElementById("filter");
const sortInp = document.getElementById("sort");

function addExpense() {
    const name = nameInp.value.trim();
    // Force conversion to numbers
    const price = Number(priceInp.value);
    const qty = Number(qtyInp.value);
    const category = catInp.value;

    if (!name || isNaN(price) || isNaN(qty) || price <= 0 || qty <= 0) {
        alert("Please enter a valid name, price, and quantity!");
        return;
    }

    const newExpense = {
        id: Date.now(),
        name,
        price: price,
        qty: qty,
        total: price * qty, // Logic: Price times Quantity
        category,
        date: Date.now()
    };

    expenses.push(newExpense);
    saveAndRender();
    
    nameInp.value = "";
    priceInp.value = "";
    qtyInp.value = "1";
    nameInp.focus();
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
    render();
}

function render() {
    let filtered = [...expenses];

    if (filterInp.value !== "All") {
        filtered = filtered.filter(e => e.category === filterInp.value);
    }

    // Sort Logic
    if (sortInp.value === "new") filtered.sort((a, b) => b.id - a.id);
    if (sortInp.value === "high") filtered.sort((a, b) => b.total - a.total);
    if (sortInp.value === "low") filtered.sort((a, b) => a.total - b.total);

    list.innerHTML = "";
    let grandTotalCounter = 0; // Reset counter to 0

    filtered.forEach(exp => {
        // Ensure we are adding numbers, not strings
        grandTotalCounter += Number(exp.total);

        const div = document.createElement("div");
        div.className = "expense-item";
        div.innerHTML = `
            <div class="expense-info">
                <strong>${exp.name}</strong>
                <small>${exp.category} • ${exp.qty} units @ $${Number(exp.price).toFixed(2)}</small>
            </div>
            <div class="expense-math">
                <span class="total-line">$${Number(exp.total).toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteExpense(${exp.id})">🗑️</button>
            </div>
        `;
        list.appendChild(div);
    });

    // Update the actual DOM element
    totalDisplay.innerText = grandTotalCounter.toFixed(2);
}

addBtn.addEventListener("click", addExpense);
filterInp.addEventListener("change", render);
sortInp.addEventListener("change", render);

render();