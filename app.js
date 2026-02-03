const list = document.getElementById("list");

function loadReceipts() {
  list.innerHTML = "";
  const receipts = JSON.parse(localStorage.getItem("receipts") || "[]");
  receipts.forEach(r => {
    const li = document.createElement("li");
    li.textContent = `${r.date} – ${r.vendor} – $${r.total}`;
    list.appendChild(li);
  });
}

function saveReceipt() {
  const receipts = JSON.parse(localStorage.getItem("receipts") || "[]");
  receipts.push({
    vendor: vendor.value,
    date: date.value,
    total: total.value,
    notes: notes.value
  });
  localStorage.setItem("receipts", JSON.stringify(receipts));
  loadReceipts();
}

loadReceipts();
