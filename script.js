const shortcuts = [
  { label: "عروض وبكجات", image: "assets/shortcut-offers.svg", colors: ["#d69b4b", "#b9ddcb", "#f6c66e"] },
  { label: "احسب سعراتك", image: "assets/shortcut-calories.svg", colors: ["#39b58f", "#f26b3d", "#ffd65d"] },
  { label: "استشارة مجانية", image: "assets/shortcut-consultation.svg", colors: ["#66b7cf", "#f2d5be", "#92d6b0"] },
  { label: "عجلة المكافآت", image: "assets/shortcut-rewards.svg", colors: ["#8e49d4", "#ff7db2", "#ffd553"] }
];

const categories = [
  { label: "الحبوب والمقشرات", image: "assets/category-acne.svg" },
  { label: "سيرومات البشرة", image: "assets/category-serums.svg" },
  { label: "كريمات ومرطبات", image: "assets/category-creams.svg" },
  { label: "غسولات البشرة", image: "assets/category-cleansers.svg" },
  { label: "واقيات الشمس", image: "assets/category-sunscreen.svg" },
  { label: "عناية بالأسنان", image: "assets/category-dental.svg" },
  { label: "المكملات", image: "assets/category-supplements.svg" },
  { label: "العناية بالجسم", image: "assets/category-body.svg" },
  { label: "ماسكات العناية", image: "assets/category-masks.svg" },
  { label: "تونر ومزيل مكياج", image: "assets/category-toner.svg" }
];

const routine = [
  { label: "تونر", image: "assets/routine-toner.svg" },
  { label: "سيروم", image: "assets/routine-serum.svg" },
  { label: "مرطب", image: "assets/routine-moisturizer.svg" },
  { label: "غسول", image: "assets/routine-cleanser.svg" }
];

const tabs = [
  "كل المنتجات",
  "علامات تجارية موثوقة",
  "منتجات أصلية",
  "الأفضل مبيعاً",
  "العناية اليومية"
];

const serumProducts = [
  ["CERAVE RESURFACING RETINOL SERUM 30ML", "28000 د.ع"],
  ["HYALURONIC ACID BOOSTER SERUM SIMPLE 30ML", "18000 د.ع"],
  ["SIMPLE VITAMIN B3 NIACINAMIDE 10% BOOSTER SERUM 30ML", "22000 د.ع"],
  ["LAB IN NATURE MATRIXYL SERUM 10% 30ML", "25000 د.ع"],
  ["MARU-DERM PORE MINIMIZING DAILY SERUM 30ML", "20000 د.ع"],
  ["DR.ALTHEA ABC GLOW WHIPPED SERUM 100ML", "30000 د.ع"]
];

const sections = [
  ["سيرومات البشرة", serumProducts],
  ["واقيات الشمس", [
    ["LA ROCHE-POSAY ANTHELIOS SPF50 50ML", "26000 د.ع"],
    ["CERAVE AM FACIAL MOISTURIZING LOTION SPF 30", "24000 د.ع"],
    ["BIODERMA PHOTODERM MAX SPF50", "27000 د.ع"],
    ["ISDIN FUSION WATER SPF50 50ML", "32000 د.ع"],
    ["EUCERIN OIL CONTROL SPF50 50ML", "29000 د.ع"]
  ]],
  ["كريمات ومرطبات", [
    ["CERAVE MOISTURIZING CREAM 177ML", "23000 د.ع"],
    ["SIMPLE HYDRATING LIGHT MOISTURISER 125ML", "16000 د.ع"],
    ["CETAPHIL DAILY ADVANCE LOTION 85G", "21000 د.ع"],
    ["LA ROCHE-POSAY TOLERIANE CREAM 40ML", "31000 د.ع"],
    ["NEUTROGENA HYDRO BOOST WATER GEL 50ML", "22000 د.ع"]
  ]],
  ["غسولات البشرة", [
    ["CERAVE FOAMING CLEANSER 236ML", "25000 د.ع"],
    ["SIMPLE REFRESHING FACIAL WASH 150ML", "14000 د.ع"],
    ["LA ROCHE-POSAY EFFACLAR GEL 200ML", "30000 د.ع"],
    ["BIODERMA SEBIUM GEL MOUSSANT 200ML", "27000 د.ع"],
    ["CETAPHIL GENTLE SKIN CLEANSER 236ML", "19000 د.ع"]
  ]]
];

function makeShortcut({ label, image, colors }) {
  return `
    <article class="shortcut-card">
      <div class="shortcut-art" style="--c1:${colors[0]};--c2:${colors[1]};--c3:${colors[2]}">
        <img src="${image}" alt="${label}" />
      </div>
      <span>${label}</span>
    </article>
  `;
}

function makeCircle(item, index = 0) {
  const tones = ["#dff4ff", "#f5e7da", "#e5f7f4", "#fff1d8", "#edf1ff"];
  return `
    <article class="circle-card">
      <div class="circle-art" style="--tone:${tones[index % tones.length]}">
        <img src="${item.image}" alt="${item.label}" />
      </div>
      <span>${item.label}</span>
    </article>
  `;
}

function makeTab(label, index) {
  const dots = ["#00b985", "#ff4fa2", "#ec477a", "#ffb020", "#718be8"];
  return `<span class="tab" style="--dot:${dots[index % dots.length]}">${label}</span>`;
}

function productImage(name, index) {
  if (/SPF|SUN|ANTHELIOS|PHOTODERM|SOLAIRE/i.test(name)) return "assets/product-sunscreen.svg";
  if (/CREAM|MOISTUR|LOTION|GEL|CETAPHIL|TOLERIANE|HYDRO/i.test(name)) return "assets/product-cream.svg";
  if (/CLEANSER|WASH|EFFACLAR|SEBIUM/i.test(name)) return "assets/product-cleanser.svg";
  return `assets/product-serum-0${(index % 6) + 1}.svg`;
}

function makeProduct([name, price], index) {
  return `
    <article class="product-card">
      <span class="heart">♡</span>
      <div class="product-img" style="--label:${["#13b89a", "#ec579c", "#1395c9", "#68c2bc", "#f1753b"][index % 5]}">
        <img src="${productImage(name, index)}" alt="${name}" />
      </div>
      <h3>${name}</h3>
      <div class="price">${price}</div>
      <button class="cart-btn" type="button">أضف للسلة</button>
    </article>
  `;
}

function makeProductSection([title, products]) {
  return `
    <section class="product-section">
      <div class="section-head">
        <h2>${title}</h2>
        <button class="more-btn" type="button">عرض المزيد</button>
      </div>
      <div class="product-grid">
        ${products.map(makeProduct).join("")}
      </div>
    </section>
  `;
}

document.querySelector("#shortcuts").innerHTML = shortcuts.map(makeShortcut).join("");
document.querySelector("#categories").innerHTML = categories.map(makeCircle).join("");
document.querySelector("#routine").innerHTML = routine.map(makeCircle).join("");
document.querySelector("#tabs").innerHTML = tabs.map(makeTab).join("");
document.querySelector("#product-sections").innerHTML = sections.map(makeProductSection).join("");
