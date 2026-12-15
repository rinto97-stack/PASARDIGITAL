/**
 * =========================================================================
 * PASARSKANTO - FRONTEND MARKETPLACE (MTs PN 2 KEEROM)
 * =========================================================================
 * PETUNJUK INTEGRASI:
 * Tempelkan URL Web App Google Apps Script (berakhiran /exec) di variabel
 * API_URL di bawah ini. Jika dibiarkan kosong "", website otomatis
 * menjalankan Mode Demo agar tetap bisa dibuka dan diuji di Laragon.
 */
const API_URL = "https://script.google.com/macros/s/AKfycbzExiiA7AoKF6zhsDq1kg4-6C6Gcv2HMeRANjPpeM0MdoaWkDbBX67H9VhLPy1528_wiA/exec";

const CACHE_KEY = "pasarskanto_cache_v1";

const DAFTAR_KATEGORI = [
  { nama: "Semua", ikon: "🏪" },
  { nama: "Kuliner & Jajanan", ikon: "🍛" },
  { nama: "Hasil Kebun & Ternak", ikon: "🥬" },
  { nama: "Sembako & Kebutuhan Harian", ikon: "🛒" },
  { nama: "Jasa & Pertukangan", ikon: "🛠️" },
  { nama: "Fashion & Perlengkapan Sekolah", ikon: "🎒" },
  { nama: "Pertanian, Ternak & Otomotif", ikon: "🚜" }
];

function buatPlaceholderSVG(judul, warnaUtama, warnaKedua) {
  const teksAman = String(judul || "PasarSkanto").substring(0, 28);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${warnaUtama}"/>
          <stop offset="100%" stop-color="${warnaKedua}"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="520" cy="70" r="90" fill="rgba(255,255,255,0.08)"/>
      <circle cx="80" cy="340" r="110" fill="rgba(255,255,255,0.08)"/>
      <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle"
            fill="#FFFFFF" font-family="sans-serif" font-size="26" font-weight="bold">
        ${teksAman}
      </text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle"
            fill="rgba(255,255,255,0.85)" font-family="sans-serif" font-size="16">
        PasarSkanto • MTs PN 2 Keerom
      </text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const FOTO_CADANGAN = buatPlaceholderSVG("Produk Warga Skanto", "#0F766E", "#115E59");

const DATA_DEMO = {
  pengaturan: {
    nama_platform: "PasarSkanto",
    pengelola: "MTs PN 2 Keerom",
    wa_admin: "6281344181361",
    ticker_pengumuman: "Belanja produk warga Distrik Skanto sekaligus mendukung operasional pendidikan di MTs PN 2 Keerom.",
    link_form_penjual: "https://wa.me/6281344181361?text=Assalamualaikum%20Admin%20MTs%20PN%202%20Keerom,%20saya%20ingin%20mendaftar%20sebagai%20Ojek/Kurir%20Skanto",
    link_form_kurir: "https://wa.me/6281344181361?text=Assalamualaikum%20Admin%20MTs%20PN%202%20Keerom,%20saya%20ingin%20mendaftar%20sebagai%20Ojek/Kurir%20Skanto.",
    pesan_transparansi_mts: "Seluruh pendapatan dari penyewaan banner iklan dan produk unggulan dialokasikan 100% untuk menunjang operasional dan fasilitas belajar siswa-siswi MTs PN 2 Keerom."
  },
  banner: [
    {
      id: "BNR-01",
      pengiklan: "TB. Sinar Skanto Jaya",
      posisi: "Hero_Atas",
      judul: "Promo Semen, Seng & Cat Tembok — Gratis Antar Area Distrik Skanto!",
      gambar: buatPlaceholderSVG("TB. SINAR SKANTO JAYA", "#0F766E", "#042F2E"),
      link: "https://wa.me/6281344181361?text=Halo%20Admin,%20saya%20lihat%20iklan%20TB%20Sinar%20Skanto%20di%20PasarSkanto"
    },
    {
      id: "BNR-02",
      pengiklan: "MTs PN 2 Keerom",
      posisi: "Hero_Atas",
      judul: "Penerimaan Peserta Didik Baru (PPDB) MTs PN 2 Keerom Telah Dibuka!",
      gambar: buatPlaceholderSVG("PPDB MTs PN 2 KEEROM", "#B45309", "#78350F"),
      link: "https://wa.me/6281344181361?text=Assalamualaikum,%20mohon%20info%20PPDB%20MTs%20PN%202%20Keerom"
    },
    {
      id: "BNR-03",
      pengiklan: "Bengkel Motor Arsopura",
      posisi: "Sisipan_Tengah",
      judul: "Servis Ringan & Ganti Oli Motor Mulai Rp 45.000 — Buka Setiap Hari",
      gambar: buatPlaceholderSVG("BENGKEL MOTOR ARSOPURA", "#1E3A8A", "#1E40AF"),
      link: "https://wa.me/6281344181361?text=Halo%20Admin,%20info%20Bengkel%20Motor%20Arsopura"
    }
  ],
  produk: [
    {
      id: "PRD-001",
      toko: "Warung Bu Siti Jaifuri",
      nama: "Nasi Kuning Komplit Ayam Suwir & Telur",
      kategori: "Kuliner & Jajanan",
      kampung: "Jaifuri (Arso 3)",
      harga: 15000,
      satuan: "Porsi",
      deskripsi: "Nasi kuning hangat dimasak pagi hari, lengkap dengan ayam suwir bumbu merah, telur balado, kering tempe, dan sambal. Siap antar area Jaifuri & Skanto.",
      foto: buatPlaceholderSVG("Nasi Kuning Bu Siti", "#D97706", "#92400E"),
      wa: "6281344181361",
      terverifikasi: true,
      unggulan: true
    },
    {
      id: "PRD-002",
      toko: "Kebun Pak Yanto",
      nama: "Paket Sayur Segar (Kangkung, Bayam, Kacang Panjang)",
      kategori: "Hasil Kebun & Ternak",
      kampung: "Skanto",
      harga: 10000,
      satuan: "3 Ikat",
      deskripsi: "Dipetik langsung setiap pagi dari kebun warga Skanto. Segar, bersih, tanpa pestisida kimia.",
      foto: buatPlaceholderSVG("Sayur Kebun Segar", "#15803D", "#14532D"),
      wa: "6281344181361",
      terverifikasi: true,
      unggulan: true
    },
    {
      id: "PRD-003",
      toko: "Toko Berkah Arso 4",
      nama: "Beras Lokal Skanto Pulen Kemasan 10 Kg",
      kategori: "Sembako & Kebutuhan Harian",
      kampung: "Alang-Alang Raya (Arso 4)",
      harga: 135000,
      satuan: "Karung 10 Kg",
      deskripsi: "Beras panen petani lokal Keerom, pulen, bersih, tanpa pemutih. Bisa diantar ke rumah.",
      foto: buatPlaceholderSVG("Beras Lokal 10 Kg", "#0F766E", "#134E4A"),
      wa: "6281344181361",
      terverifikasi: true,
      unggulan: false
    },
    {
      id: "PRD-004",
      toko: "Jasa Las & Kanopi Mas Budi",
      nama: "Jasa Las Pagar, Teras Kanopi & Perbaikan Besi",
      kategori: "Jasa & Pertukangan",
      kampung: "Wiantre (Arso 5)",
      harga: 250000,
      satuan: "Per Meter / Jasa",
      deskripsi: "Menerima panggilan las keliling area Skanto, Arso 3, Arso 4, Arso 5, dan Arsopura. Konsultasi & ukur lokasi gratis.",
      foto: buatPlaceholderSVG("Jasa Las Kanopi", "#334155", "#0F172A"),
      wa: "6281344181361",
      terverifikasi: false,
      unggulan: false
    },
    {
      id: "PRD-005",
      toko: "Konveksi Amanah Skanto",
      nama: "Seragam Madrasah & Busana Muslim Anak",
      kategori: "Fashion & Perlengkapan Sekolah",
      kampung: "Skanto",
      harga: 85000,
      satuan: "Setel",
      deskripsi: "Tersedia berbagai ukuran untuk siswa MI, MTs, dan MA. Bahan adem dan jahitan rapi.",
      foto: buatPlaceholderSVG("Seragam & Busana Muslim", "#0D9488", "#115E59"),
      wa: "6281344181361",
      terverifikasi: true,
      unggulan: false
    },
    {
      id: "PRD-006",
      toko: "Tani Makmur Arso 9",
      nama: "Pupuk Organik Kompos & Bibit Cabai Rawit",
      kategori: "Pertanian, Ternak & Otomotif",
      kampung: "Intaimelyan (Arso 9)",
      harga: 25000,
      satuan: "Karung / Polybag",
      deskripsi: "Pupuk kompos matang siap pakai untuk pekarangan dan kebun sayur. Tersedia juga bibit cabai unggul.",
      foto: buatPlaceholderSVG("Pupuk & Bibit Unggul", "#4D7C0F", "#365314"),
      wa: "6281344181361",
      terverifikasi: false,
      unggulan: false
    },
    {
      id: "PRD-007",
      toko: "Dapur Mama Rina",
      nama: "Bakso Urat & Mie Ayam Rumahan Frozen / Matang",
      kategori: "Kuliner & Jajanan",
      kampung: "Naramben (Arso 10)",
      harga: 18000,
      satuan: "Porsi",
      deskripsi: "Bakso daging sapi asli buatan sendiri tanpa pengawet. Tersedia kemasan frozen untuk stok di rumah.",
      foto: buatPlaceholderSVG("Bakso Urat Mama Rina", "#B91C1C", "#7F1D1D"),
      wa: "6281344181361",
      terverifikasi: true,
      unggulan: false
    }
  ],
  kurir: [
    {
      id: "KUR-01",
      nama: "Mas Hendra Ojek Skanto",
      kampung: "Skanto",
      angkutan: "Motor",
      tarif: "Rp 10.000 - Rp 25.000 (sesuai jarak kampung)",
      jam: "07.00 - 20.00 WIT",
      wa: "6281344181361"
    },
    {
      id: "KUR-02",
      nama: "Pak Lukas Angkutan Pick-up",
      kampung: "Jaifuri (Arso 3)",
      angkutan: "Pick-up",
      tarif: "Mulai Rp 50.000 (muatan hasil kebun / barang besar)",
      jam: "06.00 - 18.00 WIT",
      wa: "6281344181361"
    },
    {
      id: "KUR-03",
      nama: "Bang Faisal Kurir Arsopura",
      kampung: "Arsopura",
      angkutan: "Motor",
      tarif: "Rp 10.000 - Rp 20.000 (antar makanan & paket)",
      jam: "08.00 - 21.00 WIT",
      wa: "6281344181361"
    }
  ]
};

let appState = {
  pengaturan: DATA_DEMO.pengaturan,
  banner: DATA_DEMO.banner,
  produk: DATA_DEMO.produk,
  kurir: DATA_DEMO.kurir,
  kategoriAktif: "Semua",
  kampungAktif: "Semua",
  kataKunci: "",
  heroIndex: 0,
  heroTimer: null,
  produkTerpilih: null
};

document.addEventListener("DOMContentLoaded", () => {
  inisialisasiKategori();
  ikatEventListeners();

  const cacheLokal = bacaCacheLokal();
  if (cacheLokal) {
    terapkanData(cacheLokal, false);
  } else {
    terapkanData(DATA_DEMO, false);
  }

  if (API_URL && API_URL.trim() !== "") {
    muatDataDariServer();
  }

  cekDeepLinkProduk();
});

async function muatDataDariServer() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Gagal terhubung ke server");
    const json = await response.json();

    if (json && json.status === "success") {
      const dataBaru = {
        pengaturan: { ...DATA_DEMO.pengaturan, ...(json.pengaturan || {}) },
        banner: Array.isArray(json.banner) ? json.banner : [],
        produk: Array.isArray(json.produk) ? json.produk : [],
        kurir: Array.isArray(json.kurir) ? json.kurir : []
      };

      simpanCacheLokal(dataBaru);
      terapkanData(dataBaru, true);
      cekDeepLinkProduk();
    }
  } catch (err) {
    console.warn("Menggunakan data cadangan/cache:", err);
  }
}

function bacaCacheLokal() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function simpanCacheLokal(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function terapkanData(data, isLive) {
  appState.pengaturan = data.pengaturan || DATA_DEMO.pengaturan;
  appState.banner = data.banner || [];
  appState.produk = data.produk || [];
  appState.kurir = data.kurir || [];

  const cfg = appState.pengaturan;
  const waAdmin = formatNomorWA(cfg.wa_admin || "6281344181361");

  document.getElementById("header-title").textContent = cfg.nama_platform || "PasarSkanto";
  document.getElementById("header-subtitle").textContent = "Dikelola untuk Kemajuan " + (cfg.pengelola || "MTs PN 2 Keerom");
  document.getElementById("ticker-text").textContent = cfg.ticker_pengumuman || DATA_DEMO.pengaturan.ticker_pengumuman;
  document.getElementById("mts-transparansi-text").textContent = cfg.pesan_transparansi_mts || DATA_DEMO.pengaturan.pesan_transparansi_mts;

  const statusEl = document.getElementById("connection-status");
  if (isLive) {
    statusEl.textContent = "Live Skanto";
    statusEl.className = "status-pill status-live";
  } else {
    statusEl.textContent = API_URL ? "Offline Cache" : "Mode Demo";
    statusEl.className = "status-pill status-demo";
  }

  const pesanIklan = encodeURIComponent(`Assalamualaikum Admin ${cfg.pengelola || "MTs PN 2 Keerom"}, saya tertarik memasang banner iklan / produk unggulan di ${cfg.nama_platform || "PasarSkanto"}.`);
  const linkWaIklan = `https://wa.me/${waAdmin}?text=${pesanIklan}`;

  document.getElementById("btn-pasang-iklan-hero").href = linkWaIklan;
  document.getElementById("btn-wa-iklan-mts").href = linkWaIklan;
  document.getElementById("btn-form-penjual").href = cfg.link_form_penjual || linkWaIklan;
  document.getElementById("btn-form-kurir").href = cfg.link_form_kurir || linkWaIklan;
  document.getElementById("btn-wa-daftar-manual").href = `https://wa.me/${waAdmin}?text=${encodeURIComponent("Assalamualaikum Admin MTs PN 2 Keerom, mohon dibantu mendaftarkan dagangan saya di PasarSkanto.")}`;

  renderHeroBanner();
  renderKatalogProduk();
  renderDaftarKurir();
}

function renderHeroBanner() {
  const track = document.getElementById("hero-slider-track");
  const dotsWrap = document.getElementById("hero-dots");

  const heroAds = appState.banner.filter(b => (b.posisi || "Hero_Atas") === "Hero_Atas");
  const daftarSlide = heroAds.length > 0 ? heroAds : [{
    pengiklan: "Slot Iklan Tersedia",
    judul: "Promosikan Usaha Anda di PasarSkanto — Dukung MTs PN 2 Keerom",
    gambar: buatPlaceholderSVG("PASANG IKLAN USAHA ANDA DI SINI", "#0F766E", "#042F2E"),
    link: document.getElementById("btn-pasang-iklan-hero").href
  }];

  track.innerHTML = daftarSlide.map(ad => `
    <a class="hero-slide" href="${escapeHTML(ad.link || "#")}" target="_blank" rel="noopener">
      <img src="${escapeHTML(ad.gambar)}" alt="${escapeHTML(ad.judul)}" onerror="this.src='${FOTO_CADANGAN}'" />
      <div class="hero-caption">
        <span class="hero-sponsor-tag">IKLAN • ${escapeHTML(ad.pengiklan || "Mitra Skanto")}</span>
        <p>${escapeHTML(ad.judul)}</p>
      </div>
    </a>
  `).join("");

  dotsWrap.innerHTML = daftarSlide.map((_, idx) => `
    <button type="button" class="hero-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
  `).join("");

  appState.heroIndex = 0;
  pindahSlideHero(0, daftarSlide.length);

  if (appState.heroTimer) clearInterval(appState.heroTimer);
  if (daftarSlide.length > 1) {
    appState.heroTimer = setInterval(() => {
      const nextIdx = (appState.heroIndex + 1) % daftarSlide.length;
      pindahSlideHero(nextIdx, daftarSlide.length);
    }, 5000);
  }

  dotsWrap.querySelectorAll(".hero-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.slide);
      pindahSlideHero(idx, daftarSlide.length);
    });
  });
}

function pindahSlideHero(index, total) {
  if (total <= 0) return;
  appState.heroIndex = (index + total) % total;
  const track = document.getElementById("hero-slider-track");
  track.style.transform = `translateX(-${appState.heroIndex * 100}%)`;

  document.querySelectorAll(".hero-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === appState.heroIndex);
  });
}

function inisialisasiKategori() {
  const bar = document.getElementById("category-bar");
  bar.innerHTML = DAFTAR_KATEGORI.map(kat => `
    <button type="button" class="cat-chip ${kat.nama === appState.kategoriAktif ? "active" : ""}" data-kategori="${escapeHTML(kat.nama)}">
      <span>${kat.ikon}</span>
      <span>${escapeHTML(kat.nama)}</span>
    </button>
  `).join("");

  bar.querySelectorAll(".cat-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      appState.kategoriAktif = btn.dataset.kategori;
      bar.querySelectorAll(".cat-chip").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
      renderKatalogProduk();
    });
  });
}

function renderKatalogProduk() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const countInfo = document.getElementById("product-count-info");
  const resetBtn = document.getElementById("active-filter-reset");

  const q = appState.kataKunci.toLowerCase().trim();
  const kat = appState.kategoriAktif;
  const kmp = appState.kampungAktif;

  const hasilFilter = appState.produk.filter(item => {
    const cocokKategori = (kat === "Semua") || (item.kategori === kat);
    const cocokKampung = (kmp === "Semua") || (item.kampung === kmp);
    const teksGabungan = `${item.nama} ${item.toko} ${item.kategori} ${item.kampung} ${item.deskripsi}`.toLowerCase();
    const cocokCari = !q || teksGabungan.includes(q);
    return cocokKategori && cocokKampung && cocokCari;
  });

  const adaFilterAktif = (kat !== "Semua") || (kmp !== "Semua") || (q !== "");
  resetBtn.classList.toggle("hidden", !adaFilterAktif);
  countInfo.textContent = `Menampilkan ${hasilFilter.length} produk${kmp !== "Semua" ? " di " + kmp : ""}`;

  if (hasilFilter.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  const sisipanAds = appState.banner.filter(b => b.posisi === "Sisipan_Tengah");
  let indexIklanSisipan = 0;
  let htmlOutput = "";

  hasilFilter.forEach((item, idx) => {
    const linkWA = buatLinkWAProduk(item);
    const badgeUnggulan = item.unggulan ? `<span class="badge-unggulan">★ Unggulan</span>` : "";
    const badgeVerified = item.terverifikasi ? `<span class="verified-icon" title="Penjual Terverifikasi MTs PN 2 Keerom">✓</span>` : "";

    htmlOutput += `
      <article class="product-card" data-id="${escapeHTML(item.id)}">
        <div class="card-img-wrap">
          ${badgeUnggulan}
          <img src="${escapeHTML(item.foto || FOTO_CADANGAN)}" alt="${escapeHTML(item.nama)}" loading="lazy" onerror="this.src='${FOTO_CADANGAN}'" />
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHTML(item.nama)}</h3>
          <div class="card-price">${formatRupiah(item.harga)} <small>/ ${escapeHTML(item.satuan || "Pcs")}</small></div>
          <div class="card-store">
            ${badgeVerified}
            <span>${escapeHTML(item.toko)}</span>
          </div>
          <div class="card-kampung">📍 ${escapeHTML(item.kampung)}</div>
          <a href="${linkWA}" target="_blank" rel="noopener" class="card-wa-btn" onclick="event.stopPropagation()">
            Pesan WA
          </a>
        </div>
      </article>
    `;

    if ((idx + 1) % 6 === 0) {
      const ad = sisipanAds.length > 0
        ? sisipanAds[indexIklanSisipan % sisipanAds.length]
        : {
            pengiklan: "Ruang Iklan MTs PN 2 Keerom",
            judul: "Pasang Banner Usaha Anda di Sini — Jangkau Pembeli Se-Distrik Skanto",
            gambar: buatPlaceholderSVG("SLOT IKLAN SISIPAN SKANTO", "#0D9488", "#0F766E"),
            link: document.getElementById("btn-pasang-iklan-hero").href
          };
      indexIklanSisipan++;

      htmlOutput += `
        <div class="infeed-ad-card">
          <a href="${escapeHTML(ad.link || "#")}" target="_blank" rel="noopener" class="infeed-ad-link">
            <img src="${escapeHTML(ad.gambar)}" alt="${escapeHTML(ad.judul)}" class="infeed-ad-img" loading="lazy" onerror="this.src='${FOTO_CADANGAN}'" />
            <div class="infeed-ad-footer">
              <div>
                <small>Sponsor: <strong>${escapeHTML(ad.pengiklan)}</strong></small>
                <div>${escapeHTML(ad.judul)}</div>
              </div>
              <span class="infeed-ad-cta">Info &rarr;</span>
            </div>
          </a>
        </div>
      `;
    }
  });

  grid.innerHTML = htmlOutput;

  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
      const produk = appState.produk.find(p => p.id === card.dataset.id);
      if (produk) bukaModalProduk(produk);
    });
  });
}

function renderDaftarKurir() {
  const listEl = document.getElementById("kurir-list");
  const filterKmp = document.getElementById("kurir-kampung-filter").value;

  const hasil = appState.kurir.filter(k => filterKmp === "Semua" || k.kampung === filterKmp);

  if (hasil.length === 0) {
    listEl.innerHTML = `
      <div class="section-card" style="grid-column: 1 / -1; text-align:center;">
        <p class="muted-text">Belum ada kurir terdaftar di pangkalan <strong>${escapeHTML(filterKmp)}</strong>. Silakan pilih <strong>Semua Kampung</strong>.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = hasil.map(k => {
    const waKurir = formatNomorWA(k.wa);
    const teksWA = encodeURIComponent(`Halo ${k.nama}, saya dapat kontak dari PasarSkanto. Bisa bantu antar barang di area ${k.kampung}?`);
    return `
      <div class="kurir-card">
        <div class="kurir-top">
          <div class="kurir-name">${escapeHTML(k.nama)}</div>
          <span class="kurir-type">${escapeHTML(k.angkutan)}</span>
        </div>
        <div class="kurir-detail">📍 Pangkalan: <strong>${escapeHTML(k.kampung)}</strong></div>
        <div class="kurir-detail">💵 Estimasi Tarif: ${escapeHTML(k.tarif)}</div>
        <div class="kurir-detail">🕒 Jam Aktif: ${escapeHTML(k.jam)}</div>
        <a href="https://wa.me/${waKurir}?text=${teksWA}" target="_blank" rel="noopener" class="btn btn-wa btn-block" style="margin-top:10px; padding:8px;">
          Hubungi Kurir via WA
        </a>
      </div>
    `;
  }).join("");
}

function bukaModalProduk(item) {
  appState.produkTerpilih = item;

  document.getElementById("modal-img").src = item.foto || FOTO_CADANGAN;
  document.getElementById("modal-img").onerror = function () { this.src = FOTO_CADANGAN; };
  document.getElementById("modal-title").textContent = item.nama;
  document.getElementById("modal-price").textContent = `${formatRupiah(item.harga)} / ${item.satuan || "Pcs"}`;
  document.getElementById("modal-toko").textContent = item.toko;
  document.getElementById("modal-kampung").textContent = item.kampung;
  document.getElementById("modal-kategori").textContent = item.kategori;
  document.getElementById("modal-desc").textContent = item.deskripsi || "Tidak ada deskripsi tambahan.";
  document.getElementById("modal-wa-btn").href = buatLinkWAProduk(item);

  const badgesWrap = document.getElementById("modal-badges");
  let badgesHTML = "";
  if (item.unggulan) badgesHTML += `<span class="pill-gold">★ Produk Unggulan</span>`;
  if (item.terverifikasi) badgesHTML += `<span class="pill-emerald">✓ Penjual Terverifikasi MTs PN 2</span>`;
  badgesWrap.innerHTML = badgesHTML;

  document.getElementById("product-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function tutupModalProduk() {
  document.getElementById("product-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function cekDeepLinkProduk() {
  const params = new URLSearchParams(window.location.search);
  const idProduk = params.get("produk");
  if (!idProduk) return;

  const ditemukan = appState.produk.find(p => p.id === idProduk);
  if (ditemukan) {
    bukaModalProduk(ditemukan);
  }
}

function ikatEventListeners() {
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search-btn");
  const kampungSelect = document.getElementById("kampung-filter");

  searchInput.addEventListener("input", () => {
    appState.kataKunci = searchInput.value;
    clearBtn.classList.toggle("hidden", appState.kataKunci === "");
    renderKatalogProduk();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    appState.kataKunci = "";
    clearBtn.classList.add("hidden");
    renderKatalogProduk();
  });

  kampungSelect.addEventListener("change", () => {
    appState.kampungAktif = kampungSelect.value;
    renderKatalogProduk();
  });

  const resetSemuaFilter = () => {
    searchInput.value = "";
    clearBtn.classList.add("hidden");
    kampungSelect.value = "Semua";
    appState.kataKunci = "";
    appState.kampungAktif = "Semua";
    appState.kategoriAktif = "Semua";
    inisialisasiKategori();
    renderKatalogProduk();
  };

  document.getElementById("active-filter-reset").addEventListener("click", resetSemuaFilter);
  document.getElementById("btn-empty-reset").addEventListener("click", resetSemuaFilter);
  document.getElementById("kurir-kampung-filter").addEventListener("change", renderDaftarKurir);

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.tab;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
      document.getElementById("tab-" + targetTab).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.getElementById("modal-close").addEventListener("click", tutupModalProduk);
  document.getElementById("product-modal").addEventListener("click", (e) => {
    if (e.target.id === "product-modal") tutupModalProduk();
  });

  document.getElementById("modal-share-btn").addEventListener("click", async () => {
    const item = appState.produkTerpilih;
    if (!item) return;

    const urlObj = new URL(window.location.href);
    urlObj.searchParams.set("produk", item.id);
    const shareUrl = urlObj.toString();
    const shareText = `${item.nama} (${formatRupiah(item.harga)}) dari ${item.toko} - ${item.kampung} di PasarSkanto:`;

    if (navigator.share) {
      try {
        await navigator.share({ title: item.nama, text: shareText, url: shareUrl });
        return;
      } catch (err) {}
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      tampilkanToast("Link produk disalin! Siap ditempel ke WA/FB.");
    } catch (e) {
      tampilkanToast("Salin link dari bilah alamat browser.");
    }
  });

  const heroSlider = document.getElementById("hero-slider");
  let touchStartX = 0;
  heroSlider.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  heroSlider.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    const totalSlides = document.querySelectorAll(".hero-slide").length;
    if (Math.abs(diff) > 40 && totalSlides > 1) {
      pindahSlideHero(diff < 0 ? appState.heroIndex + 1 : appState.heroIndex - 1, totalSlides);
    }
  }, { passive: true });
}

function buatLinkWAProduk(item) {
  const wa = formatNomorWA(item.wa || appState.pengaturan.wa_admin || "6281344181361");
  const namaWeb = appState.pengaturan.nama_platform || "PasarSkanto";
  const pesan = `Halo ${item.toko}, saya lihat *${item.nama}* seharga *${formatRupiah(item.harga)}* di ${namaWeb}. Apakah masih tersedia?`;
  return `https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`;
}

function formatRupiah(angka) {
  const num = Number(angka) || 0;
  return "Rp " + num.toLocaleString("id-ID");
}

function formatNomorWA(raw) {
  let n = String(raw || "").replace(/[^0-9]/g, "");
  if (n.startsWith("0")) n = "62" + n.substring(1);
  else if (n.startsWith("8")) n = "62" + n;
  return n;
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function tampilkanToast(pesan) {
  const toast = document.getElementById("toast");
  toast.textContent = pesan;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}

/**
 * REGISTRASI SERVICE WORKER (PWA)
 */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch((err) => console.warn("Service Worker gagal didaftarkan:", err));
  });
}
