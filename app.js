const list = document.getElementById("list");
const imageInput = document.getElementById("receiptImage");
const preview = document.getElementById("preview");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;
    preview.style.display = "block";
    preview.dataset.image = reader.result;
  };
  reader.readAsDataURL(file);
});

function loadReceipts() {
  list.innerHTML = "";
  const receipts = JSON.parse(localStorage.getItem("receipts") || "[]");

  receipts.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${r.date}</strong> – ${r.vendor} – $${r.total}<br>
      ${r.image ? `<img src="${r.image}" style="max-width:150px;">` : ""}
    `;
    list.appendChild(li);
  });
}

function saveReceipt() {
  const receipts = JSON.parse(localStorage.getItem("receipts") || "[]");

  receipts.push({
    vendor: vendor.value,
    date: date.value,
    total: total.value,
    notes: notes.value,
    image: preview.dataset.image || null
  });

  localStorage.setItem("receipts", JSON.stringify(receipts));

  preview.style.display = "none";
  preview.dataset.image = "";
  imageInput.value = "";

  loadReceipts();
}

loadReceipts();

