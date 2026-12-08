/* ================================================================
   DATA UNSUR (118 unsur) untuk Tabel Periodik Interaktif
   Format tiap baris:  [simbol, nama, massa atom relatif (Ar), kegunaan]
   - Urutan baris = nomor atom (baris pertama = 1 = Hidrogen).
   - Massa dalam tanda [ ] = nomor massa isotop paling stabil (unsur radioaktif).
   - Konfigurasi elektron, golongan, periode, dan kategori dihitung otomatis
     (lihat fungsi di bawah), jadi cukup edit teks kegunaan bila ingin mengganti.
   ================================================================ */
const ELEMENT_ROWS = [
  ['H', 'Hidrogen', '1.008', 'Bahan bakar roket dan sel bahan bakar, sintesis amonia (proses Haber). Ion H⁺ menentukan keasaman larutan (pH).'],
  ['He', 'Helium', '4.0026', 'Pendingin magnet MRI, gas pembawa pada kromatografi gas (GC), dan pengisi balon udara.'],
  ['Li', 'Litium', '6.94', 'Baterai litium-ion, paduan ringan, dan obat penstabil suasana hati.'],
  ['Be', 'Berilium', '9.0122', 'Paduan ringan yang kaku untuk pesawat dan satelit, serta jendela detektor sinar-X.'],
  ['B', 'Boron', '10.81', 'Kaca borosilikat (alat gelas laboratorium), pupuk, dan asam borat sebagai antiseptik ringan.'],
  ['C', 'Karbon', '12.011', 'Kerangka semua senyawa organik; grafit, intan, karbon aktif untuk adsorpsi, dan baja.'],
  ['N', 'Nitrogen', '14.007', 'Pupuk (amonia), gas pengemas, nitrogen cair sebagai pendingin, dan penetapan protein (metode Kjeldahl).'],
  ['O', 'Oksigen', '15.999', 'Pernapasan, pembakaran, pembuatan baja, dan oksidator dalam banyak reaksi analisis.'],
  ['F', 'Fluorin', '18.998', 'Pasta gigi berfluorida, teflon (PTFE), dan bahan sintesis obat.'],
  ['Ne', 'Neon', '20.180', 'Lampu neon, laser He–Ne, dan pendingin kriogenik.'],
  ['Na', 'Natrium', '22.990', 'Garam dapur (NaCl), NaOH sebagai titran basa, dan lampu uap natrium. Memberi nyala kuning pada uji nyala.'],
  ['Mg', 'Magnesium', '24.305', 'Paduan ringan, klorofil pada tumbuhan, obat maag, dan penyusun kesadahan air bersama kalsium.'],
  ['Al', 'Aluminium', '26.982', 'Kaleng, kabel, badan pesawat, dan pengolahan air (tawas).'],
  ['Si', 'Silikon', '28.085', 'Chip semikonduktor, panel surya, kaca, dan silika gel sebagai fase diam kromatografi.'],
  ['P', 'Fosforus', '30.974', 'Pupuk, DNA dan ATP, deterjen; kadar fosfat dapat ditentukan secara spektrofotometri.'],
  ['S', 'Belerang', '32.06', 'Asam sulfat (bahan kimia industri terbesar), vulkanisasi karet, obat, dan pupuk.'],
  ['Cl', 'Klorin', '35.45', 'Disinfeksi air, pembuatan PVC, dan ion Cl⁻ ditentukan dengan titrasi argentometri.'],
  ['Ar', 'Argon', '39.948', 'Gas pelindung pengelasan, pengisi lampu, dan gas plasma pada instrumen ICP-OES.'],
  ['K', 'Kalium', '39.098', 'Pupuk NPK, fungsi saraf dan otot, serta KMnO₄ untuk titrasi permanganometri.'],
  ['Ca', 'Kalsium', '40.078', 'Tulang dan gigi, semen dan kapur; kesadahan air ditentukan dengan titrasi EDTA.'],
  ['Sc', 'Skandium', '44.956', 'Paduan aluminium–skandium untuk peralatan olahraga dan pesawat, serta lampu intensitas tinggi.'],
  ['Ti', 'Titanium', '47.867', 'Paduan kuat dan ringan, implan medis, dan pigmen putih TiO₂.'],
  ['V', 'Vanadium', '50.942', 'Baja perkakas, katalis produksi asam sulfat, dan baterai aliran redoks.'],
  ['Cr', 'Kromium', '51.996', 'Baja tahan karat, pelapis krom, dan kalium dikromat sebagai oksidator.'],
  ['Mn', 'Mangan', '54.938', 'Penguat baja, baterai, dan KMnO₄ sebagai oksidator kuat.'],
  ['Fe', 'Besi', '55.845', 'Baja dan besi cor, penyusun hemoglobin darah, dan katalis proses Haber.'],
  ['Co', 'Kobalt', '58.933', 'Paduan super, baterai litium-ion, pigmen biru kobalt, dan vitamin B12.'],
  ['Ni', 'Nikel', '58.693', 'Baja tahan karat, pelapisan logam, baterai Ni-MH, dan katalis hidrogenasi.'],
  ['Cu', 'Tembaga', '63.546', 'Kabel listrik, pipa, uang logam, dan CuSO₄ pada pereaksi Fehling/Benedict.'],
  ['Zn', 'Seng', '65.38', 'Pelapis anti karat (galvanisasi), kuningan, baterai, dan suplemen mineral.'],
  ['Ga', 'Galium', '69.723', 'Semikonduktor (GaAs) dan LED. Melebur di telapak tangan.'],
  ['Ge', 'Germanium', '72.630', 'Semikonduktor awal, serat optik, dan lensa inframerah.'],
  ['As', 'Arsen', '74.922', 'Semikonduktor GaAs dan pengawet kayu (dulu). Beracun; dipantau sebagai pencemar air tanah.'],
  ['Se', 'Selenium', '78.971', 'Sel surya, mikronutrien penting, dan pigmen kaca.'],
  ['Br', 'Bromin', '79.904', 'Penghambat api dan air bromin untuk uji ketidakjenuhan senyawa organik.'],
  ['Kr', 'Kripton', '83.798', 'Lampu dan laser, serta pengisi jendela kaca ganda.'],
  ['Rb', 'Rubidium', '85.468', 'Jam atom dan penelitian fisika; fotosel.'],
  ['Sr', 'Stronsium', '87.62', 'Memberi warna merah pada kembang api dan penyusun magnet ferit.'],
  ['Y', 'Itrium', '88.906', 'Fosfor merah pada layar dan LED, laser YAG, dan superkonduktor.'],
  ['Zr', 'Zirkonium', '91.224', 'Pelapis bahan bakar reaktor nuklir, keramik tahan panas, dan kristal zirkonia.'],
  ['Nb', 'Niobium', '92.906', 'Paduan baja berkekuatan tinggi dan magnet superkonduktor pada MRI.'],
  ['Mo', 'Molibdenum', '95.95', 'Baja paduan, katalis hidrodesulfurisasi, dan pereaksi molibdat untuk uji fosfat.'],
  ['Tc', 'Teknesium', '[98]', 'Radiofarmaka Tc-99m untuk pencitraan medis. Unsur sintetis radioaktif.'],
  ['Ru', 'Rutenium', '101.07', 'Katalis, kontak listrik tahan aus, dan pelapis.'],
  ['Rh', 'Rodium', '102.91', 'Katalitik konverter kendaraan dan pelapis perhiasan.'],
  ['Pd', 'Paladium', '106.42', 'Katalitik konverter, katalis reaksi kopling (Pd/C), dan penyimpan hidrogen.'],
  ['Ag', 'Perak', '107.87', 'Perhiasan, cermin, kontak listrik, antibakteri, dan AgNO₃ untuk titrasi argentometri.'],
  ['Cd', 'Kadmium', '112.41', 'Baterai Ni-Cd dan pigmen kuning. Beracun; dipantau sebagai logam berat.'],
  ['In', 'Indium', '114.82', 'Layar sentuh (ITO), solder bersuhu rendah, dan semikonduktor.'],
  ['Sn', 'Timah', '118.71', 'Pelapis kaleng (timah putih), solder, dan perunggu.'],
  ['Sb', 'Antimon', '121.76', 'Penguat paduan timbal pada aki dan penghambat api.'],
  ['Te', 'Telurium', '127.60', 'Panel surya CdTe dan paduan termoelektrik.'],
  ['I', 'Iodin', '126.90', 'Antiseptik (povidon-iodin), garam beryodium, dan titrasi iodometri/iodimetri.'],
  ['Xe', 'Xenon', '131.29', 'Lampu xenon (sorot dan kamera), anestesi, dan penggerak ion pada wahana antariksa.'],
  ['Cs', 'Sesium', '132.91', 'Jam atom (dasar definisi satu detik) dan fluida pengeboran.'],
  ['Ba', 'Barium', '137.33', 'BaSO₄ sebagai kontras rontgen, kembang api hijau, dan penetapan sulfat secara gravimetri.'],
  ['La', 'Lantanum', '138.91', 'Lensa kamera, baterai Ni-MH, dan katalis perengkahan minyak bumi.'],
  ['Ce', 'Serium', '140.12', 'Katalis knalpot, bahan poles kaca, dan Ce(IV) sebagai oksidator (serimetri).'],
  ['Pr', 'Praseodimium', '140.91', 'Magnet permanen, pewarna kaca dan keramik kuning-hijau, serta kacamata las.'],
  ['Nd', 'Neodimium', '144.24', 'Magnet neodimium yang sangat kuat dan laser Nd:YAG.'],
  ['Pm', 'Prometium', '[145]', 'Baterai nuklir dan cat berpendar. Unsur radioaktif.'],
  ['Sm', 'Samarium', '150.36', 'Magnet samarium–kobalt dan penyerap neutron.'],
  ['Eu', 'Europium', '151.96', 'Fosfor merah pada layar dan lampu hemat energi, serta tinta keamanan uang kertas euro.'],
  ['Gd', 'Gadolinium', '157.25', 'Zat kontras MRI dan penyerap neutron.'],
  ['Tb', 'Terbium', '158.93', 'Fosfor hijau pada layar dan lampu hemat energi.'],
  ['Dy', 'Disprosium', '162.50', 'Magnet neodimium tahan panas, penyimpan data, dan batang kendali nuklir.'],
  ['Ho', 'Holmium', '164.93', 'Laser medis dan filter holmium oksida untuk kalibrasi panjang gelombang spektrofotometer.'],
  ['Er', 'Erbium', '167.26', 'Penguat sinyal serat optik, laser medis dan dental, serta pewarna kaca merah muda.'],
  ['Tm', 'Tulium', '168.93', 'Laser medis dan sumber sinar-X portabel.'],
  ['Yb', 'Iterbium', '173.05', 'Jam atom optik dan doping laser serat.'],
  ['Lu', 'Lutesium', '174.97', 'Kristal detektor pada pemindai PET dan katalis.'],
  ['Hf', 'Hafnium', '178.49', 'Batang kendali reaktor nuklir dan lapisan dielektrik pada chip prosesor.'],
  ['Ta', 'Tantalum', '180.95', 'Kapasitor pada ponsel, implan medis, dan peralatan tahan korosi.'],
  ['W', 'Wolfram', '183.84', 'Filamen lampu pijar, mata perkakas, dan elektroda las.'],
  ['Re', 'Renium', '186.21', 'Paduan mesin jet dan katalis reformasi minyak bumi.'],
  ['Os', 'Osmium', '190.23', 'Paduan keras untuk ujung pena dan kontak listrik. Unsur terpadat.'],
  ['Ir', 'Iridium', '192.22', 'Busi tahan lama, wadah tahan suhu tinggi, dan katalis.'],
  ['Pt', 'Platina', '195.08', 'Katalitik konverter, perhiasan, elektroda inert pada analisis elektrokimia, dan obat kanker (cisplatin).'],
  ['Au', 'Emas', '196.97', 'Perhiasan, elektronik, cadangan moneter, dan nanopartikel emas untuk biosensor.'],
  ['Hg', 'Raksa', '200.59', 'Lampu uap raksa dan amalgam (dulu juga termometer). Beracun; dipantau sebagai pencemar.'],
  ['Tl', 'Talium', '204.38', 'Detektor inframerah dan kaca khusus. Sangat beracun.'],
  ['Pb', 'Timbal', '207.2', 'Aki (baterai timbal-asam) dan perisai radiasi. Beracun; logam berat yang rutin dipantau.'],
  ['Bi', 'Bismut', '208.98', 'Obat lambung (bismut subsalisilat), solder bebas timbal, dan kosmetik.'],
  ['Po', 'Polonium', '[209]', 'Penghilang listrik statis dan sumber panas. Radioaktif dan sangat berbahaya.'],
  ['At', 'Astatin', '[210]', 'Dikaji untuk radioterapi (At-211). Salah satu unsur alami paling langka.'],
  ['Rn', 'Radon', '[222]', 'Gas radioaktif alami dari tanah dan batuan; kadarnya dipantau di dalam bangunan.'],
  ['Fr', 'Fransium', '[223]', 'Hanya untuk penelitian; sangat langka dan radioaktif.'],
  ['Ra', 'Radium', '[226]', 'Cat berpendar (dulu) dan radioterapi (dulu). Radioaktif.'],
  ['Ac', 'Aktinium', '[227]', 'Dikaji untuk radioterapi dan sebagai sumber neutron.'],
  ['Th', 'Torium', '232.04', 'Calon bahan bakar nuklir, mantel lampu gas, dan paduan magnesium.'],
  ['Pa', 'Protaktinium', '231.04', 'Penelitian ilmiah dan penanggalan geologi.'],
  ['U', 'Uranium', '238.03', 'Bahan bakar reaktor nuklir dan penanggalan geologi.'],
  ['Np', 'Neptunium', '[237]', 'Bahan untuk membuat Pu-238 dan komponen detektor neutron.'],
  ['Pu', 'Plutonium', '[244]', 'Bahan bakar nuklir dan baterai nuklir (Pu-238) untuk wahana antariksa.'],
  ['Am', 'Amerisium', '[243]', 'Sumber radiasi pada detektor asap (Am-241).'],
  ['Cm', 'Kurium', '[247]', 'Sumber daya radioisotop dan spektrometer sinar-X pada penjelajah Mars.'],
  ['Bk', 'Berkelium', '[247]', 'Bahan sasaran untuk mensintesis unsur superberat.'],
  ['Cf', 'Kalifornium', '[251]', 'Sumber neutron untuk menghidupkan reaktor dan mendeteksi emas atau minyak.'],
  ['Es', 'Einsteinium', '[252]', 'Hanya untuk penelitian; pertama kali ditemukan dari puing uji coba bom hidrogen.'],
  ['Fm', 'Fermium', '[257]', 'Hanya untuk penelitian; dihasilkan dalam jumlah sangat kecil.'],
  ['Md', 'Mendelevium', '[258]', 'Hanya untuk penelitian; dihasilkan atom demi atom.'],
  ['No', 'Nobelium', '[259]', 'Hanya untuk penelitian; dihasilkan atom demi atom.'],
  ['Lr', 'Lawrensium', '[266]', 'Hanya untuk penelitian; dihasilkan atom demi atom.'],
  ['Rf', 'Rutherfordium', '[267]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Db', 'Dubnium', '[268]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Sg', 'Seaborgium', '[269]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Bh', 'Bohrium', '[270]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Hs', 'Hasium', '[277]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Mt', 'Meitnerium', '[278]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Ds', 'Darmstadtium', '[281]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Rg', 'Roentgenium', '[282]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Cn', 'Kopernisium', '[285]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Nh', 'Nihonium', '[286]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Fl', 'Flerovium', '[289]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Mc', 'Moskovium', '[290]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Lv', 'Livermorium', '[293]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Ts', 'Tenesin', '[294]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.'],
  ['Og', 'Oganeson', '[294]', 'Unsur sintetis superberat, dihasilkan di laboratorium penelitian.']
];

/* ---------- Kategori & warna (warna dipakai lewat CSS variabel --c) ---------- */
const ELEMENT_CATEGORIES = {
  'alkali':      { label: 'Logam alkali',          hue: 12  },
  'alkaline':    { label: 'Logam alkali tanah',    hue: 38  },
  'transition':  { label: 'Logam transisi',        hue: 205 },
  'post':        { label: 'Logam pasca-transisi',  hue: 235 },
  'metalloid':   { label: 'Metaloid',              hue: 160 },
  'nonmetal':    { label: 'Nonlogam',              hue: 135 },
  'halogen':     { label: 'Halogen',               hue: 280 },
  'noble':       { label: 'Gas mulia',             hue: 320 },
  'lanthanide':  { label: 'Lantanida',             hue: 185 },
  'actinide':    { label: 'Aktinida',              hue: 345 }
};

function elementCategory(z) {
  if ([3, 11, 19, 37, 55, 87].includes(z)) return 'alkali';
  if ([4, 12, 20, 38, 56, 88].includes(z)) return 'alkaline';
  if ([9, 17, 35, 53, 85, 117].includes(z)) return 'halogen';
  if ([2, 10, 18, 36, 54, 86, 118].includes(z)) return 'noble';
  if (z >= 57 && z <= 71) return 'lanthanide';
  if (z >= 89 && z <= 103) return 'actinide';
  if ([5, 14, 32, 33, 51, 52].includes(z)) return 'metalloid';
  if ([1, 6, 7, 8, 15, 16, 34].includes(z)) return 'nonmetal';
  if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(z)) return 'post';
  return 'transition';
}

/* Posisi di tabel: baris (1-7) & kolom/golongan (1-18).
   Lantanida & aktinida ditaruh di baris 9 & 10 (kolom 3-17). */
function elementPosition(z) {
  if (z === 1) return { row: 1, col: 1, period: 1, group: 1 };
  if (z === 2) return { row: 1, col: 18, period: 1, group: 18 };
  const rowStarts = [[3, 2], [11, 3], [19, 4], [37, 5], [55, 6], [87, 7]];
  let period = 2, start = 3;
  for (const [s, p] of rowStarts) if (z >= s) { period = p; start = s; }
  const off = z - start;
  if (period <= 3) return { row: period, col: off < 2 ? off + 1 : off + 11, period, group: off < 2 ? off + 1 : off + 11 };
  if (period <= 5) return { row: period, col: off + 1, period, group: off + 1 };
  // periode 6 & 7
  if (off < 2) return { row: period, col: off + 1, period, group: off + 1 };
  if (z >= 57 && z <= 71) return { row: 9, col: z - 57 + 3, period: 6, group: null };
  if (z >= 89 && z <= 103) return { row: 10, col: z - 89 + 3, period: 7, group: null };
  const g = (period === 6 ? z - 72 : z - 104) + 4;
  return { row: period, col: g, period, group: g };
}

/* ---------- Konfigurasi elektron ---------- */
const FILL_ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const SUB_CAP = { s: 2, p: 6, d: 10, f: 14 };
// Pengecualian terhadap aturan pengisian (nilai terukur; Z ≥ 104 adalah prediksi)
const CONFIG_EXCEPTIONS = {
  24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 },
  41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 }, 44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 },
  46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 },
  57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 },
  78: { '6s': 1, '5d': 9 }, 79: { '6s': 1, '5d': 10 },
  89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 },
  93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '5f': 14, '6d': 0, '7p': 1 }
};
const NOBLE_CORES = [[86, 'Rn'], [54, 'Xe'], [36, 'Kr'], [18, 'Ar'], [10, 'Ne'], [2, 'He']];

function electronConfig(z) {
  // 1) isi subkulit sesuai urutan, 2) terapkan pengecualian
  let left = z; const occ = {};
  for (const sub of FILL_ORDER) {
    const n = Math.min(SUB_CAP[sub[1]], left); occ[sub] = n; left -= n;
    if (left <= 0) break;
  }
  Object.assign(occ, CONFIG_EXCEPTIONS[z] || {});
  // kulit (n) → jumlah elektron, untuk model Bohr
  const shells = [];
  for (const sub of FILL_ORDER) { const n = +sub[0]; if (occ[sub]) shells[n - 1] = (shells[n - 1] || 0) + occ[sub]; }
  for (let i = 0; i < shells.length; i++) shells[i] = shells[i] || 0;
  // bentuk teks (urutan pengisian), dengan inti gas mulia bila ada
  const core = NOBLE_CORES.find(c => c[0] < z);
  let skip = 0, coreTxt = '';
  if (core) {
    coreTxt = '[' + core[1] + '] ';
    let c = core[0];
    for (const sub of FILL_ORDER) { const n = Math.min(SUB_CAP[sub[1]], c); if (n <= 0) break; c -= n; skip++; }
  }
  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const toSup = n => String(n).split('').map(d => sup[+d]).join('');
  const fmt = list => list.filter(s => occ[s]).map(s => s + toSup(occ[s])).join(' ');
  return {
    short: (coreTxt + fmt(FILL_ORDER.slice(skip))).trim(),
    full: fmt(FILL_ORDER),
    shells
  };
}

/* ---------- Susun daftar akhir ---------- */
const ELEMENTS = ELEMENT_ROWS.map((r, i) => {
  const z = i + 1, pos = elementPosition(z), cfg = electronConfig(z);
  return {
    z, symbol: r[0], name: r[1], mass: r[2], uses: r[3],
    category: elementCategory(z), row: pos.row, col: pos.col, period: pos.period, group: pos.group,
    config: cfg.short, configFull: cfg.full, shells: cfg.shells,
    predicted: z >= 104   // konfigurasi unsur superberat adalah prediksi teoretis
  };
});
