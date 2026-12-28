const form = document.getElementById("qidiruvForm");
const input = document.getElementById("davlatInput");
const btn = document.getElementById("qidirBtn");
const holat = document.getElementById("holat");
const natijalar = document.getElementById("natijalar");

// Kalit talab qilmaydigan ochiq ma'lumotlar (world-countries to'plami)
const DAVLATLAR_URL = "https://cdn.jsdelivr.net/npm/world-countries@5.1.0/countries.json";

function chiqar(davlatlar) {
  natijalar.innerHTML = davlatlar
    .map((d) => {
      const nomi = d.name.common;
      const poytaxt = d.capital && d.capital.length > 0 ? d.capital.join(", ") : "Yo'q";
      const mintaqa = d.region || "Noma'lum";
      const maydon = d.area.toLocaleString("uz-UZ");
      const bayroq = `https://flagcdn.com/w320/${d.cca2.toLowerCase()}.png`;

      return `
        <article class="card">
          <img src="${bayroq}" alt="${nomi} bayrog'i" />
          <h3>${nomi}</h3>
          <p><strong>Poytaxt:</strong> ${poytaxt}</p>
          <p><strong>Mintaqa:</strong> ${mintaqa}</p>
          <p><strong>Maydoni:</strong> ${maydon} km²</p>
        </article>
      `;
    })
    .join("");
}

async function qidir(nom) {
  natijalar.innerHTML = "";
  holat.textContent = "Yuklanmoqda...";
  btn.disabled = true;

  try {
    const res = await fetch(DAVLATLAR_URL);
    if (!res.ok) {
      throw new Error(`Server xatosi (${res.status})`);
    }
    const barchasi = await res.json();
    const izlangan = nom.toLowerCase();
    const topilgan = barchasi.filter((d) => d.name.common.toLowerCase().includes(izlangan));

    chiqar(topilgan);
    holat.textContent = topilgan.length > 0 ? `${topilgan.length} ta natija topildi.` : "Davlat topilmadi";
  } catch (xato) {
    holat.textContent = `Xatolik: ${xato.message || "Tarmoqqa ulanib bo'lmadi"}`;
  } finally {
    btn.disabled = false;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = input.value.trim();
  if (!nom) return;
  qidir(nom);
});