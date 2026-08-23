# ⚡ Slash Command Generator

> WebApp modern dan futuristik untuk menghasilkan AI slash commands secara otomatis berbasis kategori, kebutuhan pengguna, style, dan parameter terstruktur. Dibuat oleh **HarrisDev Official** menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript ES6+** murni tanpa ketergantungan library eksternal.

---

**Author / Creator**: [HarrisDev Official](https://github.com/)  
**License**: MIT  
**Tech Stack**: Vanilla HTML5, CSS3, JavaScript ES6+ (No Frameworks)

---

## 📂 Struktur Project

```text
slash-command-generator/
│
├── index.html       # Markup HTML5 semantik & accessible
├── style.css        # CSS3 modern, design tokens, glassmorphism, & responsive
├── script.js        # Engine generator command, template system, search, & localStorage
└── README.md        # Dokumentasi lengkap, panduan, dan checklist testing
```

---

## 🎯 Format Output Command

Setiap command yang dihasilkan mengikuti format standar slash command AI:

```text
/command kebutuhan_pengguna, style_modifier, output_detail, parameter_tambahan
```

### Contoh Hasil:
1. **Design Poster:**
   ```text
   /poster karnaval 17 Agustus Indonesia, modern graphic design, high impact visual, balanced composition, well-detailed, rich textures, polished aesthetic
   ```
2. **Food Photography:**
   ```text
   /foodphoto foto makanan nasi goreng kambing spesial, premium, professional food photography, natural appetizing presentation, crisp textures, ultra-detailed, hyper-realistic, masterpiece quality, flawless precision, 8k resolution
   ```
3. **Futuristic Tech:**
   ```text
   /futuretech mobil listrik Indonesia, futuristic concept, sci-fi inspiration, advanced technology, glowing accents, realistic CGI, high detail, ultra-detailed, hyper-realistic, masterpiece quality, flawless precision, 8k resolution
   ```
4. **Learning Skill Tree:**
   ```text
   /skilltree web development dari pemula sampai advanced, structured from beginner to advanced, comprehensive skill milestones, practical projects, well-detailed, rich textures, polished aesthetic
   ```

---

## 🧠 Cara Kerja Engine

Generator menggunakan sistem template modular berbasis objek JavaScript:

1. **Input Extraction**:
   - `Slash Command` (misal: `/futuretech`)
   - `User Request` (misal: `mobil listrik Indonesia`)
   - `Style` (misal: `Futuristic`)
   - `Output Detail` (misal: `Ultra`)
   - `Parameter Tambahan` (Aspek rasio, lighting, dsb.)

2. **Template Replacement**:
   Placeholder `{request}`, `{style}`, `{detail_suffix}`, dan `{style_enhancer}` digantikan secara real-time berdasarkan pemetaan kategori.

3. **Improvement Engine (`✨ Improve Command`)**:
   Menganalisis kategori command (Design, Photography, Tech, Food, Learning, dsb.) dan secara otomatis menambahkan parameter artistik dan teknis tingkat tinggi (seperti pencahayaan studio, engine render, komposisi, rasio warna, atau roadmap langkah demi langkah).

---

## 🚀 Cara Menjalankan

1. **Langsung di Browser**:
   Buka file `index.html` langsung di web browser apa pun (Google Chrome, Firefox, Safari, Edge). Tidak memerlukan build step khusus atau server backend.

2. **Menggunakan Local Server (Vite / Live Server)**:
   ```bash
   npm install
   npm run dev
   ```
   Akses di `http://localhost:3000`.

---

## ➕ Cara Menambahkan Command Baru

Arsitektur dibuat **data-driven** sehingga menambahkan command baru sangat mudah tanpa perlu mengubah struktur HTML.

### Cara 1: Melalui UI (Tanpa Koding)
1. Klik tombol **`➕ Custom Command`** di header.
2. Masukkan nama command (misal: `/architect`), kategori, dan format template.
3. Klik **Simpan Command**. Command langsung tersedia dan tersimpan di `localStorage`.

### Cara 2: Melalui `script.js`
Cukup tambahkan entry baru ke dalam objek `DEFAULT_COMMANDS` di file `script.js`:

```javascript
'architect': {
  category: 'Design',
  name: '/architect',
  description: 'Desain arsitektur modern dan rendering bangunan',
  template: '/architect {request}, {style} modern architecture, lumion render, realistic daylighting, {detail_suffix}',
  suggestions: [
    'villa minimalis modern di tepi tebing bali',
    'rumah tropis kontemporer dengan inner courtyard',
    'gedung perkantoran futuristik ramah lingkungan'
  ]
}
```

---

## ⌨️ Shortcut Keyboard

- <kbd>Ctrl</kbd> + <kbd>Enter</kbd> : **Generate Command**
- <kbd>Alt</kbd> + <kbd>I</kbd> : **Improve Command** (Enrich Prompt)
- <kbd>Alt</kbd> + <kbd>C</kbd> : **Copy Command** ke Clipboard
- <kbd>Alt</kbd> + <kbd>R</kbd> : **Random Example**
- <kbd>Esc</kbd> : **Tutup Modal**

---

## 🧪 Checklist Testing

- [x] **Test 1 — Command `futuretech`**:
  - Input: `futuretech`, Request: `mobil listrik Indonesia`, Style: `Futuristic`
  - Hasil: Dimulai dengan `/futuretech` dan memuat parameter futuristik.
- [x] **Test 2 — Command `foodphoto`**:
  - Input: `foodphoto`, Request: `nasi goreng`, Style: `Premium`
  - Hasil: Dimulai dengan `/foodphoto` dan memuat spesifikasi fotografi makanan.
- [x] **Test 3 — Fitur Utama**:
  - [x] Generate Command & Live Output
  - [x] Copy Command ke Clipboard API dengan toast feedback "✓ Command copied!"
  - [x] Improve Command (Peningkatan kualitas prompt otomatis)
  - [x] Random Example lintas kategori
  - [x] Favorite Command (Add, Remove, Persist ke `localStorage`)
  - [x] History Tracking (Timeline, Reuse, Delete)
  - [x] Real-time Search & Filter Kategori
  - [x] Clear Input
  - [x] Dark Mode / Light Mode toggle
  - [x] Responsive layout (Mobile, Tablet, Desktop)
  - [x] Validasi input & Zero console error.
