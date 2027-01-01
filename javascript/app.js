// BookRoom - cover otomatis via API (cepat, non-blocking, aman dari hang)
const CATEGORIES = {
  "Semua Novel": "popular:subject:novel",
  "Fiksi": "popular:subject:fiction",
  "Non-Fiksi": "popular:subject:nonfiction",
  "Romansa": "popular:subject:romance_novel",
  "Misteri & Thriller": "popular:subject:detective_and_mystery_stories",
  "Fantasi": "popular:subject:fantasy_fiction",
  "Sci-Fi": "popular:subject:science_fiction",
  "Sastra Klasik": "popular:subject:literary_fiction",
  "Biografi & Memoar": "popular:subject:biography",
  "Sejarah": "popular:subject:history",
  "Esai & Jurnal": "popular:subject:essays"
};

const DEFAULT_TOP = [
  ["Seporsi Mie Ayam Sebelum Mati", "Brian Khrisna"],
  ["Laut Bercerita", "Leila S. Chudori"],
  ["Home Sweet Loan", "Almira Bastari"],
  ["Bumi Manusia", "Pramoedya Ananta Toer"],
  ["Cantik Itu Luka", "Eka Kurniawan"],
  ["Orang-Orang Proyek", "Ahmad Tohari"],
  ["Negeri 5 Menara", "Ahmad Fuadi"],
  ["Perahu Kertas", "Dee Lestari"],
  ["Gadis Kretek", "Ratih Kumala"],
  ["Pulang", "Leila S. Chudori"]
];

const ID_POPULAR_NOVELS = [
  ["Seporsi Mie Ayam Sebelum Mati", "Brian Khrisna"],
  ["Laut Bercerita", "Leila S. Chudori"],
  ["Home Sweet Loan", "Almira Bastari"],
  ["Bumi Manusia", "Pramoedya Ananta Toer"],
  ["Cantik Itu Luka", "Eka Kurniawan"],
  ["Orang-Orang Proyek", "Ahmad Tohari"],
  ["Negeri 5 Menara", "Ahmad Fuadi"],
  ["Perahu Kertas", "Dee Lestari"],
  ["Gadis Kretek", "Ratih Kumala"],
  ["Pulang", "Leila S. Chudori"],
  ["Ronggeng Dukuh Paruk", "Ahmad Tohari"],
  ["Hujan", "Tere Liye"],
  ["Laskar Pelangi", "Andrea Hirata"],
  ["Seperti Dendam, Rindu Harus Dibayar Tuntas", "Eka Kurniawan"],
  ["Aroma Karsa", "Dee Lestari"],
  ["Entrok", "Okky Madasari"],
  ["Saman", "Ayu Utami"],
  ["Keluarga Cemara", "Arswendo Atmowiloto"]
];

const NOVEL_DESCRIPTIONS = {
  "Seporsi Mie Ayam Sebelum Mati": "Kisah reflektif tentang kesepian, luka batin, dan pencarian makna hidup melalui perjumpaan sederhana menjelang akhir hari.",
  "Laut Bercerita": "Novel sejarah fiksi tentang aktivis mahasiswa era 1998, persahabatan, penghilangan paksa, dan duka keluarga yang tak kunjung usai.",
  "Home Sweet Loan": "Potret kehidupan pekerja muda urban di Jakarta yang berjuang menabung demi rumah impian di tengah tekanan keluarga dan biaya hidup.",
  "Bumi Manusia": "Tetralogi pembuka karya Pramoedya Ananta Toer yang mengikuti Minke di era kolonial Hindia Belanda, cinta, harga diri, dan kesadaran kebangsaan.",
  "Cantik Itu Luka": "Drama keluarga lintas generasi berbalut realisme magis tentang Dewi Ayu, kutukan kecantikan, dan sejarah kelam Nusantara.",
  "Orang-Orang Proyek": "Kisah satir dan menyentuh tentang insinyur proyek pembangunan jembatan di daerah terpencil yang berhadapan dengan korupsi dan birokrasi.",
  "Negeri 5 Menara": "Perjalanan santri di pondok pesantren dengan semboyan man jadda wajada yang menumbuhkan mimpi besar menembus batas.",
  "Perahu Kertas": "Romansa Kugy dan Keenan tentang seni, impian, dan keberanian memilih jalan hidup yang paling jujur.",
  "Gadis Kretek": "Kisah cinta, rahasia keluarga, dan sejarah industri kretek Indonesia yang berpusat pada sosok Jeng Yah.",
  "Pulang": "Perjalanan Dimas dan keluarganya menelusuri eksil politik, identitas, dan arti pulang ke tanah air.",
  "Ronggeng Dukuh Paruk": "Trilogi tentang Srintil, penari ronggeng yang menjadi simbol jiwa desa di tengah gejolak sosial-politik.",
  "Hujan": "Fiksi ilmiah romantis tentang ingatan, kehilangan, dan ketabahan menghadapi bencana alam serta kemajuan teknologi.",
  "Laskar Pelangi": "Kisah persahabatan anak-anak Belitung yang penuh semangat belajar di tengah keterbatasan fasilitas sekolah.",
  "Seperti Dendam, Rindu Harus Dibayar Tuntas": "Balada keras tentang Ajo Kawir, maskulinitas, dan luka masa lalu yang dibalut humor gelap.",
  "Aroma Karsa": "Novel tentang penciuman luar biasa, pusaka botani, dan pencarian jati diri di tanah Jawa.",
  "Entrok": "Pergulatan seorang ibu dan anaknya melawan penindasan ekonomi, agama, dan kekuasaan di Jawa Timur.",
  "Saman": "Novel kontemporer yang memadukan kisah cinta, aktivisme, dan pergulatan batin tokoh-tokohnya.",
  "Keluarga Cemara": "Hangatnya kisah Abah, Emak, dan anak-anak dalam mempertahankan martabat serta kebersamaan saat diterpa kebangkrutan."
};

const BLOCKED_WORDS = [
  "self-help", "workbook", "guide", "dictionary", "encyclopedia",
  "textbook", "tax", "investing", "accounting", "programming", "cookbook",
  "manual", "handbook", "tutorial"
];
const isNovelLike = book => {
  const t = `${book.title || ""} ${book.desc || ""}`.toLowerCase();
  return !BLOCKED_WORDS.some(w => t.includes(w));
};

const TOP_LIST = (typeof TOP_BOOKS !== "undefined" && Array.isArray(TOP_BOOKS) && TOP_BOOKS.length)
  ? TOP_BOOKS : DEFAULT_TOP;
const POP_LIST = (typeof ID_POPULAR_BOOKS !== "undefined" && Array.isArray(ID_POPULAR_BOOKS) && ID_POPULAR_BOOKS.length)
  ? ID_POPULAR_BOOKS : ID_POPULAR_NOVELS;

const SAMPLE = TOP_LIST.map(([title, author], i) => ({
  id: "s" + i, title, author, desc: NOVEL_DESCRIPTIONS[title] || "", img: "", rating: 0, year: "", buy: ""
}));
const ID_POPULAR_SAMPLE = POP_LIST.map(([title, author], i) => ({
  id: "id" + i, title, author, desc: NOVEL_DESCRIPTIONS[title] || "", img: "", rating: 0, year: "", buy: ""
}));

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const load = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d; }
  catch { return d; }
};
const save = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); }
  catch {}
};

const KEY = (typeof API_KEY === "string") ? API_KEY.trim() : "";
const USE_BIGBOOK = KEY !== "" && !KEY.startsWith("AIza");

let favs = load("br_favs", []).filter(Boolean);
let reviews = load("br_reviews", {});
let featured = SAMPLE.slice();
let slide = 0;
let request = 0;
const known = new Map();
const coverCache = new Map();

function getDesc(b){
  if(!b) return "";
  const raw = String(b.desc || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return raw || NOVEL_DESCRIPTIONS[b.title] || "";
}

async function fetchTimeout(url, ms = 2200){
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { signal: ctrl.signal }); }
  finally { clearTimeout(t); }
}

async function fetchGoogle(q, start = 0){
  if(USE_BIGBOOK){
    const author = q.match(/^inauthor:"(.*)"$/);
    const params = new URLSearchParams({ "api-key": KEY, number: 20, offset: Math.min(start, 1000) });
    params.set(author ? "authors" : "query", author ? author[1] : q);
    const res = await fetchTimeout("https://api.bigbookapi.com/search-books?" + params, 2500);
    if(!res.ok) throw new Error(res.status);
    return ((await res.json()).books || []).flat().map(d => ({
      id: "bb" + d.id,
      title: d.title || "Tanpa judul",
      author: (d.authors || []).map(a => a.name).join(", "),
      desc: "",
      img: d.image || "",
      rating: d.rating?.average ? Math.round(d.rating.average * 50) / 10 : 0,
      year: "",
      buy: ""
    }));
  }
  const url = `https://www.googleapis.com/books/v1/volumes?maxResults=10&startIndex=${start}&q=${encodeURIComponent(q)}${KEY ? "&key=" + encodeURIComponent(KEY) : ""}`;
  const res = await fetchTimeout(url, 2200);
  if(!res.ok) throw new Error(res.status);
  return ((await res.json()).items || []).map(({ id, volumeInfo: v = {}, saleInfo: s = {} }) => ({
    id,
    title: v.title || "Tanpa judul",
    author: (v.authors || []).join(", "),
    desc: v.description || "",
    img: (v.imageLinks?.thumbnail || v.imageLinks?.smallThumbnail || "").replace("http://", "https://"),
    rating: v.averageRating || 0,
    year: (v.publishedDate || "").slice(0, 4),
    buy: s.buyLink || "",
    google: true
  }));
}

async function fetchOpenLibrary(q, start = 0, sort = ""){
  const fields = "key,title,author_name,first_publish_year,cover_i,ratings_average";
  const res = await fetchTimeout(
    `https://openlibrary.org/search.json?limit=15&offset=${start}&fields=${fields}${sort ? "&sort=" + sort : ""}&q=${encodeURIComponent(q)}`,
    2200
  );
  if(!res.ok) throw new Error(res.status);
  return ((await res.json()).docs || []).map(d => ({
    id: "ol" + d.key,
    title: d.title || "Tanpa judul",
    author: (d.author_name || []).join(", "),
    desc: "",
    img: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : "",
    rating: d.ratings_average ? Math.round(d.ratings_average * 10) / 10 : 0,
    year: d.first_publish_year || "",
    buy: ""
  }));
}

const norm = s => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

function applyCover(b){
  if(!b) return;
  if(!b.img && coverCache.has(b.title)){
    b.img = coverCache.get(b.title);
  }
}

// Hidrasi cover otomatis: pakai Google Books API key dulu, fallback Open Library, update per batch
async function hydrateAutoCovers(list, onUpdate, opts = {}){
  const cacheKey = "br_auto_covers_v2:" + norm(list.map(b => b.title).join("|"));
  const saved = load(cacheKey, null);
  if(saved && saved.map && Date.now() - saved.at < 86400000){
    Object.entries(saved.map).forEach(([k, v]) => {
      if(v) coverCache.set(k, v);
    });
  }

  const books = list.map(b => {
    const copy = { ...b, desc: NOVEL_DESCRIPTIONS[b.title] || "" };
    applyCover(copy);
    return copy;
  });

  if(books.some(b => b.img) && typeof onUpdate === "function"){
    onUpdate(books);
  }

  const pending = books.filter(b => !b.img);
  if(!pending.length) return;

  const concurrency = opts.concurrency || 6;
  const batchSize = opts.batchSize || 4;
  let cursor = 0;
  let resolvedCount = 0;
  let anyChanged = false;

  const flush = () => {
    const obj = {};
    for(const b of books) if(b.img) obj[b.title] = b.img;
    save(cacheKey, { at: Date.now(), map: obj });
    if(typeof onUpdate === "function") onUpdate(books);
  };

  async function worker(){
    while(cursor < pending.length){
      const b = pending[cursor++];
      let foundImg = "";
      let foundDesc = "";

      // 1. Prioritas Google Books (menggunakan API_KEY jika tersedia)
      try{
        const items = await fetchGoogle(`intitle:${b.title} ${b.author}`);
        const hit = items.find(f => f.img && norm(f.title).includes(norm(b.title).slice(0, 7)))
          || items.find(f => f.img);
        if(hit?.img){
          foundImg = hit.img;
          foundDesc = hit.desc || "";
        }
      }catch{}

      // 2. Fallback Open Library jika Google Books tidak punya sampul
      if(!foundImg){
        try{
          const docs = await fetchOpenLibrary(`${b.title} ${b.author}`);
          const hit = docs.find(f => f.img && norm(f.title).includes(norm(b.title).slice(0, 7)))
            || docs.find(f => f.img);
          if(hit?.img) foundImg = hit.img;
        }catch{}
      }

      if(foundImg){
        b.img = foundImg;
        if(foundDesc && !b.desc) b.desc = foundDesc;
        coverCache.set(b.title, foundImg);
        anyChanged = true;
        resolvedCount++;
        if(resolvedCount % batchSize === 0) flush();
      }
    }
  }

  await Promise.race([
    Promise.allSettled(Array.from({ length: concurrency }, worker)),
    new Promise(resolve => setTimeout(resolve, opts.maxMs || 4500))
  ]);

  if(anyChanged) flush();
}

async function fetchBooks(q, start = 0){
  if(q.startsWith("popular:")){
    const books = await fetchOpenLibrary(q.slice(8), start, "readinglog");
    return books.filter(isNovelLike);
  }
  const results = await Promise.allSettled([fetchGoogle(q, start), fetchOpenLibrary(q, start)]);
  const merged = results.flatMap(r => r.status === "fulfilled" ? r.value : []);
  return merged.filter(isNovelLike);
}

function cover(b, eager = false){
  applyCover(b);
  const hue = [...String(b.title || "")].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  const loadingAttr = eager ? "eager" : "lazy";
  return `<div class="cover" style="background:linear-gradient(150deg,hsl(${hue} 45% 38%),hsl(${hue + 50} 50% 14%))">${
    b.img ? `<img src="${esc(b.img)}" alt="${esc(b.title)}" loading="${loadingAttr}" onerror="this.style.display='none'">` : esc(b.title)
  }</div>`;
}

const isFav = id => favs.some(f => f && f.id === id);
const buyUrl = b => b.buy || "https://www.gramedia.com/search?q=" + encodeURIComponent(`${b.title} ${b.author}`);

function rating(b){
  const mine = reviews[b.id] || [];
  if(mine.length) return (mine.reduce((a, r) => a + r.stars, 0) / mine.length).toFixed(1) + "/5";
  return b.rating ? b.rating + "/5" : "Belum ada rating";
}

function score(b){
  const r = rating(b);
  return r.includes("/") ? r : "-";
}

function actions(b){
  return `<div class="actions">
    <a class="btn red" target="_blank" rel="noopener" href="${esc(buyUrl(b))}">Beli Novel</a>
    <button type="button" class="btn ${isFav(b.id) ? "on" : ""}" data-fav="${esc(b.id)}">${isFav(b.id) ? "✓ Favorit" : "+ Favorit"}</button>
  </div>`;
}

function cards(el, books, numbered, eagerFirst = false){
  if(!el) return;
  const safeBooks = (books || []).filter(Boolean);
  safeBooks.forEach(b => known.set(b.id, b));
  el.innerHTML = safeBooks.map((b, i) => `
    <div class="card" role="button" tabindex="0" data-id="${esc(b.id)}">
      <div class="poster">
        ${numbered ? `<span class="badge">#${i + 1}</span>` : ""}
        ${cover(b, eagerFirst && i < 6)}
        <span class="score"><i>★</i> ${score(b)}</span>
        <button type="button" class="mark ${isFav(b.id) ? "on" : ""}" data-fav="${esc(b.id)}" aria-label="Favorit" aria-pressed="${isFav(b.id)}">
          <svg viewBox="0 0 24 24"><path d="M5 2h14v20l-7-5-7 5z"/></svg>
        </button>
      </div>
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.author)}</p>
    </div>`).join("");
}

function hero(){
  const heroEl = $("hero");
  if(!heroEl || !featured.length) return;
  const b = featured[slide] || featured[0];
  if(!b) return;
  known.set(b.id, b);
  applyCover(b);
  const bgEl = $("bg");
  if(bgEl){
    bgEl.style.background = b.img
      ? `url("${String(b.img).replace(/"/g, "%22")}") center/cover`
      : "linear-gradient(120deg,#3b2a6b,#14305c,#0b0b1a)";
  }
  heroEl.innerHTML = `
    <div class="hero-info">
      <h1>${esc(b.title)}</h1>
      <p class="meta"><b>★</b> ${rating(b)} | ${esc(b.author)} ${b.year ? "| " + esc(b.year) : ""}</p>
      <p class="desc">${esc(getDesc(b) || "Sinopsis belum tersedia.")}</p>
      ${actions(b)}
    </div>
    ${cover(b, true)}`;
}

function favorites(){
  const grid = $("favGrid");
  if(!grid) return;
  document.body.classList.add("fav-page");
  cards(grid, favs);
  const empty = $("empty");
  if(empty) empty.hidden = favs.length > 0;
}

function detail(id){
  const b = known.get(id);
  const modal = $("modal");
  if(!b || !modal) return;
  modal.dataset.id = id;
  modal.innerHTML = `
    <h2>${esc(b.title)}</h2>
    <p class="meta"><b>★</b> ${rating(b)} | ${esc(b.author)}</p>
    <p class="desc-full">${esc(getDesc(b) || "Sinopsis belum tersedia.")}</p>
    ${actions(b)}
    <form id="review">
      <select name="stars" aria-label="Rating">
        ${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${"★".repeat(n)}</option>`).join("")}
      </select>
      <textarea name="text" rows="3" placeholder="Tulis komentarmu..." required></textarea>
      <button class="btn on">Kirim</button>
      <button class="btn" type="button" data-close>Tutup</button>
    </form>
    ${(reviews[id] || []).map(r => `<div class="review">${"★".repeat(r.stars)}<p>${esc(r.text)}</p></div>`).join("")}`;
  if(!modal.open) modal.showModal();
}

const gridEl = $("grid");

async function show(q, title){
  const mine = ++request;
  if($("title")) $("title").textContent = title;
  if($("status")) $("status").textContent = "Memuat...";
  if(gridEl) gridEl.innerHTML = "";
  try{
    const books = await fetchBooks(q);
    if(mine !== request) return;
    if($("status")) $("status").textContent = books.length ? "" : "Novel tidak ditemukan.";
    cards(gridEl, books, false, true);
  }catch{
    if(mine !== request) return;
    const term = Object.values(CATEGORIES).includes(q) ? "" : q.toLowerCase();
    const found = [...SAMPLE, ...ID_POPULAR_SAMPLE].filter(b => (b.title + " " + b.author).toLowerCase().includes(term));
    if($("status")) $("status").textContent = "Menampilkan daftar novel lokal.";
    cards(gridEl, found, false, true);
  }
}

document.addEventListener("click", e => {
  const fav = e.target.closest("[data-fav]");
  const card = e.target.closest(".card");
  const chip = e.target.closest(".chip");
  const modal = $("modal");

  if(fav){
    const id = fav.dataset.fav;
    const book = known.get(id);
    if(isFav(id)){
      favs = favs.filter(f => f && f.id !== id);
    } else if(book){
      favs = [...favs, book];
    }
    save("br_favs", favs);
    favorites();
    hero();
    document.querySelectorAll(".mark").forEach(m => {
      const on = isFav(m.dataset.fav);
      m.classList.toggle("on", on);
      m.setAttribute("aria-pressed", on);
    });
    if(modal?.open) detail(modal.dataset.id);
  } else if(card){
    detail(card.dataset.id);
  } else if(chip && !chip.closest(".sidebar")){
    location.href = "perpustakaan.html?kategori=" + encodeURIComponent(chip.textContent);
  }

  if(e.target.closest("[data-close]") && modal?.open) modal.close();
});

document.addEventListener("keydown", e => {
  if((e.key === "Enter" || e.key === " ") && e.target.matches(".card")){
    e.preventDefault();
    detail(e.target.dataset.id);
  }
});

document.addEventListener("submit", e => {
  e.preventDefault();
  if(e.target.id === "search"){
    const q = $("q")?.value.trim() || "";
    if(q) location.href = "perpustakaan.html?q=" + encodeURIComponent(q);
  } else if(e.target.id === "review"){
    const modal = $("modal");
    const id = modal?.dataset.id;
    const data = new FormData(e.target);
    const text = String(data.get("text") || "").trim();
    if(!id || !text) return;
    (reviews[id] ||= []).unshift({ stars: Number(data.get("stars")), text });
    save("br_reviews", reviews);
    detail(id);
    hero();
  }
});

const params = new URLSearchParams(location.search);
const query = (params.get("q") || "").trim();
const category = Object.hasOwn(CATEGORIES, params.get("kategori")) ? params.get("kategori") : "Semua Novel";

if($("chips")){
  const active = gridEl ? (query ? "" : category) : "Semua Novel";
  $("chips").innerHTML = Object.keys(CATEGORIES)
    .map(c => `<button type="button" class="chip ${c === active ? "on" : ""}">${esc(c)}</button>`)
    .join("");
}

if($("hero")){
  const move = n => {
    if(!featured.length) return;
    slide = (slide + n + featured.length) % featured.length;
    hero();
  };
  if($("prev")) $("prev").onclick = () => move(-1);
  if($("next")) $("next").onclick = () => move(1);
  hero();
  cards($("top"), SAMPLE, true, true);
  hydrateAutoCovers(SAMPLE, books => {
    featured = books;
    slide = 0;
    hero();
    cards($("top"), books, true, true);
  }, { concurrency: 6, batchSize: 3, maxMs: 4500 });
}

if($("popular")){
  cards($("popular"), ID_POPULAR_SAMPLE, false, true);
  hydrateAutoCovers(ID_POPULAR_SAMPLE, books => {
    cards($("popular"), books, false, true);
  }, { concurrency: 6, batchSize: 4, maxMs: 5500 });
}

if(gridEl){
  if($("q")) $("q").value = query;
  if(query) show(query, `Hasil: ${query}`);
  else show(CATEGORIES[category], category === "Semua Novel" ? "Novel Populer" : category);
}

favorites();
