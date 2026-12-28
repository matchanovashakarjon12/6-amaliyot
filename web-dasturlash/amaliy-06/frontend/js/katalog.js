const API_URL = "http://localhost:3000/api/mahsulotlar";

const grid = document.getElementById("katalogGrid");
const xabar = document.getElementById("xabar");
const qidiruvInput = document.getElementById("qidiruvInput");
const kategoriyaFilter = document.getElementById("kategoriyaFilter");
const saralashSelect = document.getElementById("saralashSelect");

const qoshishForm = document.getElementById("qoshishForm");
const tahrirForm = document.getElementById("tahrirForm");
const editId = document.getElementById("editId");
const editNomi = document.getElementById("editNomi");
const editKategoriya = document.getElementById("editKategoriya");
const editNarx = document.getElementById("editNarx");
const bekorBtn = document.getElementById("bekorBtn");

let mahsulotlar = [];

// Server faqat o'z kompyuterimizda ishlaydi ("" - fayl to'g'ridan-to'g'ri ochilgan)
const LOKAL = ["localhost", "127.0.0.1", ""].includes(location.hostname);

// Bazadan kelgan matn HTML kod sifatida bajarilmasligi uchun
function xavfsiz(matn) {
  return String(matn)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function kategoriyalarniYangila(items) {
  const hozirgi = kategoriyaFilter.value;
  const unikal = [...new Set(items.map((i) => i.kategoriya).filter(Boolean))];
  kategoriyaFilter.innerHTML =
    `<option value="ALL">Barcha kategoriyalar</option>` +
    unikal.map((k) => `<option value="${xavfsiz(k)}">${xavfsiz(k)}</option>`).join("");
  if (unikal.includes(hozirgi)) kategoriyaFilter.value = hozirgi;
}

function render() {
  let korinadigan = [...mahsulotlar];

  if (kategoriyaFilter.value !== "ALL") {
    korinadigan = korinadigan.filter((i) => i.kategoriya === kategoriyaFilter.value);
  }

  if (saralashSelect.value === "price-asc") {
    korinadigan.sort((a, b) => Number(a.narx) - Number(b.narx));
  } else if (saralashSelect.value === "price-desc") {
    korinadigan.sort((a, b) => Number(b.narx) - Number(a.narx));
  }

  if (korinadigan.length === 0) {
    grid.innerHTML = "<p>Mahsulotlar topilmadi.</p>";
    return;
  }

  grid.innerHTML = korinadigan
    .map(
      (item) => `
        <article class="card">
          <h3>${xavfsiz(item.nomi)}</h3>
          <p>Kategoriya: ${xavfsiz(item.kategoriya)}</p>
          <p><strong>${Number(item.narx).toLocaleString("uz-UZ")} so'm</strong></p>
          <div class="actions">
            <button class="edit-btn" data-edit="${item.id}">Tahrirlash</button>
            <button class="danger" data-delete="${item.id}">O'chirish</button>
          </div>
        </article>
      `
    )
    .join("");
}

async function yuklaMahsulotlar(q = "") {
  if (!LOKAL) {
    xabar.textContent = "Katalog ma'lumotlari server ishga tushirilgan kompyuterda ko'rinadi.";
    qoshishForm.style.display = "none";
    return;
  }

  xabar.textContent = "Yuklanmoqda...";
  try {
    const url = q ? `${API_URL}?q=${encodeURIComponent(q)}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API xatosi: ${res.status}`);
    mahsulotlar = await res.json();
    kategoriyalarniYangila(mahsulotlar);
    render();
    xabar.textContent = "";
  } catch {
    mahsulotlar = [];
    render();
    xabar.textContent = "Server bilan aloqa yo'q (http://localhost:3000 ni tekshiring).";
  }
}

qoshishForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    nomi: document.getElementById("nomiInput").value.trim(),
    kategoriya: document.getElementById("kategoriyaInput").value.trim(),
    narx: Number(document.getElementById("narxInput").value),
  };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      xabar.textContent = `Xato (${res.status}): ${data.xato || "Ma'lumot noto'g'ri"}`;
      return;
    }
    qoshishForm.reset();
    xabar.textContent = "Yangi mahsulot qo'shildi.";
    await yuklaMahsulotlar(qidiruvInput.value.trim());
  } catch {
    xabar.textContent = "Serverga ulanib bo'lmadi.";
  }
});

tahrirForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = editId.value;
  const payload = {
    nomi: editNomi.value.trim(),
    kategoriya: editKategoriya.value.trim(),
    narx: Number(editNarx.value),
  };

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      xabar.textContent = `Xato (${res.status}): ${data.xato || "Yangilanmadi"}`;
      return;
    }
    tahrirForm.style.display = "none";
    xabar.textContent = "Mahsulot yangilandi.";
    await yuklaMahsulotlar(qidiruvInput.value.trim());
  } catch {
    xabar.textContent = "Serverga ulanib bo'lmadi.";
  }
});

bekorBtn.addEventListener("click", () => {
  tahrirForm.reset();
  tahrirForm.style.display = "none";
});

grid.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("button[data-edit]");
  if (editBtn) {
    const item = mahsulotlar.find((m) => String(m.id) === editBtn.dataset.edit);
    if (!item) return;
    editId.value = item.id;
    editNomi.value = item.nomi;
    editKategoriya.value = item.kategoriya;
    editNarx.value = item.narx;
    tahrirForm.style.display = "flex";
    editNomi.focus();
    return;
  }

  const delBtn = e.target.closest("button[data-delete]");
  if (!delBtn) return;
  if (!confirm("Ushbu mahsulotni o'chirishni tasdiqlaysizmi?")) return;

  try {
    const res = await fetch(`${API_URL}/${delBtn.dataset.delete}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      xabar.textContent = `Xato (${res.status}): ${data.xato || "O'chirilmadi"}`;
      return;
    }
    xabar.textContent = "Mahsulot o'chirildi.";
    await yuklaMahsulotlar(qidiruvInput.value.trim());
  } catch {
    xabar.textContent = "Serverga ulanib bo'lmadi.";
  }
});

qidiruvInput.addEventListener("input", () => yuklaMahsulotlar(qidiruvInput.value.trim()));
kategoriyaFilter.addEventListener("change", render);
saralashSelect.addEventListener("change", render);

yuklaMahsulotlar();