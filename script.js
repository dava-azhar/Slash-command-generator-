/**
 * ============================================================================
 * ⚡ SLASH COMMAND GENERATOR — JAVASCRIPT ENGINE (VANILLA JS ES6+)
 * High-Performance, Accessible, Extensible AI Command Generator
 * ============================================================================
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DEFAULT COMMAND REGISTRY & DATABASE
  // --------------------------------------------------------------------------
  const DEFAULT_COMMANDS = {
    // 🎨 Design
    'poster': {
      category: 'Design',
      name: '/poster',
      description: 'Desain poster visual kreatif dan estetis',
      template: '/poster {request}, {style} graphic design, high impact visual, balanced composition, {detail_suffix}',
      suggestions: ['poster karnaval 17 Agustus Indonesia', 'poster jazz music festival malam hari', 'poster seminar AI masa depan']
    },
    'logo': {
      category: 'Design',
      name: '/logo',
      description: 'Logo visual identity, vector, dan minimalis',
      template: '/logo {request}, {style} vector logo, iconic emblem, clean typography, flat color palette, {detail_suffix}',
      suggestions: ['logo kedai kopi modern minimalis', 'logo startup AI robotic', 'logo brand fashion streetwear']
    },
    'branding': {
      category: 'Design',
      name: '/branding',
      description: 'Sistem visual brand identity lengkap dan konsisten',
      template: '/branding {request}, {style} brand guidelines, typography scale, corporate color harmony, {detail_suffix}',
      suggestions: ['branding identity eco-friendly cosmetic', 'branding resto nusantara autentik', 'branding aplikasi fintech']
    },
    'packaging': {
      category: 'Design',
      name: '/packaging',
      description: 'Desain kemasan produk retail dan box packaging',
      template: '/packaging {request}, {style} product packaging, dieline layout, luxury finish, premium unboxing, {detail_suffix}',
      suggestions: ['kemasan kopi biji arabika sumatra', 'box kemasan skincare botol kaca', 'snack pouch keripik premium']
    },
    'interior': {
      category: 'Design',
      name: '/interior',
      description: 'Desain interior arsitektural dan ruangan estetis',
      template: '/interior {request}, {style} interior architectural concept, cozy atmosphere, realistic lighting, {detail_suffix}',
      suggestions: ['ruang tamu japandi modern kayu jati', 'cafe minimalis aesthetic industrial', 'workspace kamar tidur ergonomis']
    },
    'sticker': {
      category: 'Design',
      name: '/sticker',
      description: 'Desain stiker ilustratif dengan cutline',
      template: '/sticker {request}, {style} die-cut sticker, bold outlines, vibrant colors, white border, {detail_suffix}',
      suggestions: ['kucing astronot ngopi lucu', 'badge retro motivasi coding', 'karakter robot cyberpunk chibbi']
    },
    'mockup': {
      category: 'Design',
      name: '/mockup',
      description: 'Mockup presentasi produk realistis di studio',
      template: '/mockup {request}, {style} realistic 3D product mockup, neutral studio background, photorealistic texture, {detail_suffix}',
      suggestions: ['mockup t-shirt oversize di hanger kayu', 'mockup tote bag kanvas di meja kerja', 'mockup botol parfum kaca']
    },

    // 📸 Photography
    'foodphoto': {
      category: 'Photography',
      name: '/foodphoto',
      description: 'Foto makanan profesional dengan pencahayaan studio',
      template: '/foodphoto {request}, {style}, professional food photography, natural appetizing presentation, crisp textures, {detail_suffix}',
      suggestions: ['foto makanan nasi goreng kambing spesial', 'ramen jepang kuah kental dengan telur onsen', 'burger gourmet keju meleleh']
    },
    'foodhero': {
      category: 'Photography',
      name: '/foodhero',
      description: 'Hero shot makanan dengan sudut dinamis dan saus berceceran',
      template: '/foodhero {request}, {style} dramatic commercial hero shot, steam rising, rich appetizing colors, {detail_suffix}',
      suggestions: ['ayam geprek sambal bawang pedas meledak', 'steak tenderloin medium rare juicy', 'croissant butter renyah dengan lelehan cokelat']
    },
    'foodcloseup': {
      category: 'Photography',
      name: '/foodcloseup',
      description: 'Foto macro close-up tekstur makanan',
      template: '/foodcloseup {request}, {style} macro photography, shallow depth of field, sharp organic details, {detail_suffix}',
      suggestions: ['tekstur renyah kulit ayam goreng crispy', 'lelehan keju mozzarella di pizza kayu bakar', 'butiran gula halus di atas donat kampung']
    },
    'productphoto': {
      category: 'Photography',
      name: '/productphoto',
      description: 'Commercial studio product photography',
      template: '/productphoto {request}, {style} commercial studio shot, sharp focal point, elegant reflection, {detail_suffix}',
      suggestions: ['jam tangan mekanik mewah di atas batu marmer', 'sepatu sneakers limited edition melayang', 'botol parfum di atas air tenang']
    },
    'portrait': {
      category: 'Photography',
      name: '/portrait',
      description: 'Foto potret wajah dengan lensa 85mm',
      template: '/portrait {request}, {style} portrait photography, 85mm f/1.4 lens, natural skin tones, soft bokeh, {detail_suffix}',
      suggestions: ['potret wanita Indonesia dengan kebaya modern', 'potret kakek penenun tradisional dengan mata bijak', 'potret close up ekspresi senyum hangat']
    },
    'fashion': {
      category: 'Fashion',
      name: '/fashion',
      description: 'Editorial fashion photoshoot gaya majalah ternama',
      template: '/fashion {request}, {style} high-fashion editorial, dynamic pose, haute couture styling, magazine cover aesthetic, {detail_suffix}',
      suggestions: ['model busana batik kontemporer di runway', 'outfit streetwear monokrom di jalanan Tokyo', 'gaun malam sutra berkilau']
    },
    'hd': {
      category: 'Photography',
      name: '/hd',
      description: 'Foto ultra high definition dengan detail tajam',
      template: '/hd {request}, {style}, 8k UHD, Hasselblad medium format, ultra-crisp resolution, {detail_suffix}',
      suggestions: ['pemandangan matahari terbit di Danau Toba', 'lanskap pegunungan Bromo berembun', 'arsitektur candi Borobudur dari udara']
    },

    // 🤖 AI & Technology
    'futuretech': {
      category: 'AI & Technology',
      name: '/futuretech',
      description: 'Konsep teknologi masa depan, sci-fi, dan canggih',
      template: '/futuretech {request}, {style}, futuristic technology, realistic CGI, high detail, {detail_suffix}',
      suggestions: ['mobil listrik futuristik Indonesia bodi aerodinamis', 'kacamata augmented reality hologram transparan', 'robot humanoid asisten rumah tangga pintar']
    },
    'smarttech': {
      category: 'AI & Technology',
      name: '/smarttech',
      description: 'Smart gadget & IoT ecosystem devices',
      template: '/smarttech {request}, {style} smart hardware device, sleek ergonomic curves, subtle LED indicators, {detail_suffix}',
      suggestions: ['smart ring pengukur detak jantung & suhu tubuh', 'smart helmet helm motor dengan HUD navigasi', 'drone mini pemantau kebun pintar']
    },
    'webapp': {
      category: 'AI & Technology',
      name: '/webapp',
      description: 'UI/UX Dashboard web application modern',
      template: '/webapp {request}, {style} SaaS web application UI/UX, responsive dashboard, sleek design system, {detail_suffix}',
      suggestions: ['dashboard analytics data keuangan AI', 'platform kursus online interaktif', 'aplikasi manajemen task tim agile']
    },
    'aiproject': {
      category: 'AI & Technology',
      name: '/aiproject',
      description: 'Arsitektur & alur sistem kecerdasan buatan',
      template: '/aiproject {request}, {style} AI system pipeline, neural architecture diagram, machine learning workflow, {detail_suffix}',
      suggestions: ['sistem deteksi penyakit tanaman berbasis vision AI', 'agen AI asisten hukum otomasi dokumen', 'recommender system e-commerce pintar']
    },
    'automation': {
      category: 'AI & Technology',
      name: '/automation',
      description: 'Workflow otomatisasi dan skrip produktivitas',
      template: '/automation {request}, {style} structured automation workflow, trigger-action pipeline, error handling, {detail_suffix}',
      suggestions: ['otomasi sinkronisasi spreadsheet ke CRM harian', 'auto-responder email customer service pintar', 'backup database berkala ke cloud storage']
    },

    // 🧠 Learning
    'study': {
      category: 'Learning',
      name: '/study',
      description: 'Panduan belajar terstruktur dan materi ringkas',
      template: '/study {request}, {style} structured learning curriculum, core concepts breakdown, practical exercises, {detail_suffix}',
      suggestions: ['dasar machine learning untuk pemula dalam 30 hari', 'matematika diskrit untuk algoritma pemrograman', 'belajar bahasa jepang n5 terstruktur']
    },
    'learning': {
      category: 'Learning',
      name: '/learning',
      description: 'Penjelasan konsep mendalam dengan analogi mudah',
      template: '/learning {request}, {style} intuitive explanation with simple analogy, step-by-step guidance, real-world examples, {detail_suffix}',
      suggestions: ['bagaimana cara kerja blockchain secara sederhana', 'konsep clean code dan SOLID principles', 'mekanisme inflasi ekonomi dan suku bunga']
    },
    'skilltree': {
      category: 'Learning',
      name: '/skilltree',
      description: 'Peta jalan / roadmap kemampuan dari pemula ke master',
      template: '/skilltree {request}, structured from beginner to advanced, comprehensive skill milestones, practical projects, {detail_suffix}',
      suggestions: ['web development dari pemula sampai advanced', 'data science & big data analytics roadmap', 'cybersecurity ethical hacking roadmap']
    },
    'quiz': {
      category: 'Learning',
      name: '/quiz',
      description: 'Kuis interaktif dengan pembahasan lengkap',
      template: '/quiz {request}, multiple choice questions with detailed explanation and scoring metric, {style}, {detail_suffix}',
      suggestions: ['kuis 10 soal logika pemrograman Python', 'kuis sejarah kemerdekaan Indonesia', 'kuis konsep dasar cloud computing']
    },
    'mindmap': {
      category: 'Learning',
      name: '/mindmap',
      description: 'Peta konsep visual dengan hierarki bercabang',
      template: '/mindmap {request}, hierarchical mindmap structure, root nodes, branch expansions, visual bullet formatting, {detail_suffix}',
      suggestions: ['mindmap ekosistem digital marketing 2026', 'mindmap strategi peluncuran produk baru', 'mindmap arsitektur microservices']
    },
    'tutorial': {
      category: 'Learning',
      name: '/tutorial',
      description: 'Panduan langkah-demi-langkah praktis dan siap pakai',
      template: '/tutorial {request}, step-by-step comprehensive tutorial with prerequisites, implementation steps, and troubleshooting, {detail_suffix}',
      suggestions: ['cara deploy aplikasi web ke server container', 'membuat REST API dengan otentikasi JWT', 'setup CI/CD pipeline otomatis dengan GitHub Actions']
    },

    // 🚗 Transportation
    'techcar': {
      category: 'Transportation',
      name: '/techcar',
      description: 'Konsep kendaraan mobil berteknologi mutakhir',
      template: '/techcar {request}, {style} hypercar concept, aerodynamic carbon fiber chassis, futuristic LED matrices, {detail_suffix}',
      suggestions: ['mobil sport bertenaga hidrogen ramah lingkungan', 'city car otonom kompak dengan interior lounge', 'SUV ekspedisi off-road bertenaga surya']
    },
    'techbus': {
      category: 'Transportation',
      name: '/techbus',
      description: 'Bus transit masa depan ramah lingkungan & otonom',
      template: '/techbus {request}, {style} next-gen rapid transit electric bus, panoramic smart glass, modern urban mobility, {detail_suffix}',
      suggestions: ['bus Transjakarta bertenaga listrik tanpa pengemudi', 'bus double decker wisata dengan atap transparan', 'feeder bus pintar modular pedesaan']
    },
    'techtruck': {
      category: 'Transportation',
      name: '/techtruck',
      description: 'Truk kargo berat modern bertenaga listrik/hidrogen',
      template: '/techtruck {request}, {style} heavy-duty electric hauler truck, cybernetic angular armor, autonomous freight capability, {detail_suffix}',
      suggestions: ['truk ekspedisi logistik antar pulau bertenaga baterai', 'truk tambang otonom bodi baja kokoh', 'truk kargo refrigerated pendingin pintar']
    },
    'techtrain': {
      category: 'Transportation',
      name: '/techtrain',
      description: 'Kereta cepat maglev dan monorel futuristik',
      template: '/techtrain {request}, {style} supersonic maglev bullet train, elevated futuristic rail track, aerodynamic nose cone, {detail_suffix}',
      suggestions: ['kereta cepat nusantara maglev rute Jakarta-Surabaya', 'kereta kapsul futuristik pemandangan pegunungan', 'monorel melayang di atas kota metropolitan hijau']
    },

    // 🍔 Food
    'fooddish': {
      category: 'Food',
      name: '/fooddish',
      description: 'Sajian hidangan kuliner lezat dan menggugah selera',
      template: '/fooddish {request}, {style} culinary plating, authentic ingredients, mouthwatering garnishing, {detail_suffix}',
      suggestions: ['rendang sapi padang dengan kuah kental hitam berkilau', 'soto betawi kuah santan susu gurih hangat', 'sate lilit bali di atas arang kelapa']
    },
    'menuvisual': {
      category: 'Food',
      name: '/menuvisual',
      description: 'Desain visual layout buku menu kafe & restoran',
      template: '/menuvisual {request}, {style} restaurant menu layout, elegant typography, appetizing photography badges, {detail_suffix}',
      suggestions: ['buku menu kafe artisan coffee & pastry', 'menu restoran fine dining seafood bali', 'menu minuman boba & dessert bar kekinian']
    },
    'foodenhance': {
      category: 'Food',
      name: '/foodenhance',
      description: 'Peningkatan visualisasi bumbu, uap hangat & saus',
      template: '/foodenhance {request}, {style} flavor explosion visual, sizzling hot steam, rich glossy textures, vibrant organic colors, {detail_suffix}',
      suggestions: ['kuah bakso urat panas mengepul berlumur sambal', 'lelehan mentega di atas pancake tumpuk stroberi', 'cipratan saus bbq gurih di atas iga bakar']
    },
    'foodbranding': {
      category: 'Food',
      name: '/foodbranding',
      description: 'Branding dan konsep kemasan packaging kuliner',
      template: '/foodbranding {request}, {style} food enterprise branding, logo on eco-friendly paper packaging, modern culinary identity, {detail_suffix}',
      suggestions: ['branding gerai martabak manis artisan', 'identitas merk sambal botol rumahan premium', 'branding booth minuman es kopi susu']
    }
  };

  // --------------------------------------------------------------------------
  // 2. DETAIL & STYLE MAPPING RULES
  // --------------------------------------------------------------------------
  const DETAIL_LEVEL_MAP = {
    'Simple': 'concise output, essential elements only',
    'Detailed': 'well-detailed, rich textures, polished aesthetic',
    'Pro': 'professional presentation, highly detailed, production-ready clarity, cinematic execution',
    'Ultra': 'ultra-detailed, hyper-realistic, masterpiece quality, flawless precision, 8k resolution'
  };

  const STYLE_ENHANCERS = {
    'Basic': 'clean and straightforward presentation',
    'Modern': 'modern aesthetics, sleek curves, balanced harmony',
    'Premium': 'premium elegance, refined materials, luxury craftsmanship',
    'Professional': 'corporate-grade clarity, professional lighting, industry standard',
    'Futuristic': 'futuristic concept, sci-fi inspiration, advanced technology, glowing accents',
    'Luxury': 'exclusive luxury, opulent golden accents, highest echelon finesse',
    'Cinematic': 'cinematic color grading, atmospheric depth, dramatic lighting, 35mm film mood',
    'Photorealistic': 'photorealistic render, octane render quality, hyper-sharp focus, natural lighting',
    'Minimalist': 'minimalist ethos, generous negative space, pure geometric balance'
  };

  // --------------------------------------------------------------------------
  // 3. APPLICATION STATE
  // --------------------------------------------------------------------------
  let commandsRegistry = {};
  let favoritesList = [];
  let historyList = [];
  let currentTheme = 'dark';
  let currentGeneratedCommand = '';

  // --------------------------------------------------------------------------
  // 4. DOM ELEMENTS CACHE
  // --------------------------------------------------------------------------
  const DOM = {
    // Header & Meta
    themeToggleBtn: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    btnLibraryModal: document.getElementById('btn-library-modal'),
    btnAddCustomModal: document.getElementById('btn-add-command-modal'),

    // Generator Form
    categorySelect: document.getElementById('category-select'),
    commandSelect: document.getElementById('command-select'),
    commandSearch: document.getElementById('command-search'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    quickChipsList: document.getElementById('quick-command-chips'),
    userRequest: document.getElementById('user-request'),
    charCounter: document.getElementById('char-counter'),
    quickSuggestions: document.getElementById('quick-suggestion-chips'),
    styleSelect: document.getElementById('style-select'),
    detailSelect: document.getElementById('detail-select'),

    // Advanced Accordion
    btnToggleAdvanced: document.getElementById('btn-toggle-advanced'),
    advancedBody: document.getElementById('advanced-settings-body'),
    accordionArrow: document.getElementById('accordion-arrow'),
    paramAspectRatio: document.getElementById('param-aspect-ratio'),
    paramLighting: document.getElementById('param-lighting'),

    // Generator Actions
    btnGenerate: document.getElementById('btn-generate'),
    btnImprove: document.getElementById('btn-improve'),
    btnClear: document.getElementById('btn-clear'),
    btnRandomExample: document.getElementById('btn-random-example'),

    // Output Box
    outputCard: document.getElementById('output-card'),
    generatedOutputText: document.getElementById('generated-output-text'),
    currentCmdBadge: document.getElementById('current-cmd-badge'),
    btnCopyCommand: document.getElementById('btn-copy-command'),
    copyBtnText: document.getElementById('copy-btn-text'),
    btnFavoriteToggle: document.getElementById('btn-favorite-toggle'),
    favIcon: document.getElementById('fav-icon'),
    favText: document.getElementById('fav-text'),
    btnQuickImproveOutput: document.getElementById('btn-quick-improve-output'),
    statusText: document.getElementById('status-text'),

    // Output Breakdown Meta
    bdCategory: document.getElementById('bd-category'),
    bdStyle: document.getElementById('bd-style'),
    bdDetail: document.getElementById('bd-detail'),
    bdWords: document.getElementById('bd-words'),

    // Tabs
    tabBtnHistory: document.getElementById('tab-btn-history'),
    tabBtnFavorites: document.getElementById('tab-btn-favorites'),
    tabBtnInfo: document.getElementById('tab-btn-info'),
    tabPaneHistory: document.getElementById('tab-content-history'),
    tabPaneFavorites: document.getElementById('tab-content-favorites'),
    tabPaneInfo: document.getElementById('tab-content-info'),
    historyCountBadge: document.getElementById('history-count'),
    favoritesCountBadge: document.getElementById('favorites-count'),
    historyList: document.getElementById('history-list'),
    historyEmpty: document.getElementById('history-empty'),
    favoritesList: document.getElementById('favorites-list'),
    favoritesEmpty: document.getElementById('favorites-empty'),
    btnClearHistory: document.getElementById('btn-clear-history'),
    btnClearFavorites: document.getElementById('btn-clear-favorites'),

    // Modals
    modalCustomCommand: document.getElementById('modal-custom-command'),
    btnCloseCustomModal: document.getElementById('btn-close-custom-modal'),
    btnCancelCustomCmd: document.getElementById('btn-cancel-custom-cmd'),
    btnSaveCustomCmd: document.getElementById('btn-save-custom-cmd'),
    customCmdName: document.getElementById('custom-cmd-name'),
    customCmdCategory: document.getElementById('custom-cmd-category'),
    customCmdDesc: document.getElementById('custom-cmd-desc'),
    customCmdTemplate: document.getElementById('custom-cmd-template'),

    modalLibrary: document.getElementById('modal-library'),
    btnCloseLibraryModal: document.getElementById('btn-close-library-modal'),
    librarySearchInput: document.getElementById('library-search-input'),
    libraryGrid: document.getElementById('library-grid'),

    // Toast Container
    toastContainer: document.getElementById('toast-container')
  };

  // --------------------------------------------------------------------------
  // 5. STORAGE & INITIALIZATION
  // --------------------------------------------------------------------------
  function initApp() {
    loadTheme();
    loadCommandsRegistry();
    loadFavorites();
    loadHistory();

    populateCategories();
    syncCommandOptions();
    updateSuggestions();
    
    bindEventListeners();

    // Generate initial default command
    DOM.userRequest.value = 'foto makanan nasi goreng premium khas Indonesia dengan telur mata sapi dan sambal';
    updateCharCounter();
    generateCommand(false); // don't push initial to history
  }

  function loadTheme() {
    const savedTheme = localStorage.getItem('slash_gen_theme') || 'dark';
    setTheme(savedTheme);
  }

  function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    DOM.themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('slash_gen_theme', theme);
  }

  function toggleTheme() {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    showToast(`Tema berganti ke ${nextTheme === 'dark' ? 'Dark Mode 🌙' : 'Light Mode ☀️'}`);
  }

  function loadCommandsRegistry() {
    const customCommandsStr = localStorage.getItem('slash_gen_custom_commands');
    let customCommands = {};
    if (customCommandsStr) {
      try {
        customCommands = JSON.parse(customCommandsStr);
      } catch (e) {
        console.error('Error parsing custom commands from localStorage', e);
      }
    }
    // Merge defaults with custom commands
    commandsRegistry = { ...DEFAULT_COMMANDS, ...customCommands };
  }

  function saveCustomCommand(key, commandObj) {
    const customCommandsStr = localStorage.getItem('slash_gen_custom_commands');
    let customCommands = {};
    if (customCommandsStr) {
      try { customCommands = JSON.parse(customCommandsStr); } catch (e) {}
    }
    customCommands[key] = commandObj;
    localStorage.setItem('slash_gen_custom_commands', JSON.stringify(customCommands));
    commandsRegistry[key] = commandObj;

    populateCategories();
    DOM.categorySelect.value = commandObj.category;
    syncCommandOptions(key);
    showToast(`Command ${commandObj.name} berhasil ditambahkan! 🚀`);
  }

  function loadFavorites() {
    const favs = localStorage.getItem('slash_gen_favorites');
    favoritesList = favs ? JSON.parse(favs) : [];
    renderFavoritesList();
  }

  function saveFavorites() {
    localStorage.setItem('slash_gen_favorites', JSON.stringify(favoritesList));
    renderFavoritesList();
  }

  function loadHistory() {
    const hist = localStorage.getItem('slash_gen_history');
    historyList = hist ? JSON.parse(hist) : [];
    renderHistoryList();
  }

  function saveHistory() {
    localStorage.setItem('slash_gen_history', JSON.stringify(historyList));
    renderHistoryList();
  }

  // --------------------------------------------------------------------------
  // 6. UI POPULATION & SYNCHRONIZATION
  // --------------------------------------------------------------------------
  function populateCategories() {
    const categories = new Set();
    Object.values(commandsRegistry).forEach(cmd => {
      if (cmd.category) categories.add(cmd.category);
    });

    const currentCat = DOM.categorySelect.value;
    DOM.categorySelect.innerHTML = '';
    
    // Add "All Categories" option
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = '🌟 Semua Kategori';
    DOM.categorySelect.appendChild(allOpt);

    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = getCategoryEmoji(cat) + ' ' + cat;
      DOM.categorySelect.appendChild(opt);
    });

    if (currentCat && Array.from(categories).includes(currentCat)) {
      DOM.categorySelect.value = currentCat;
    } else {
      DOM.categorySelect.value = 'Photography'; // Default starting category
    }
  }

  function getCategoryEmoji(category) {
    switch (category.toLowerCase()) {
      case 'design': return '🎨';
      case 'photography': return '📸';
      case 'fashion': return '👗';
      case 'ai & technology':
      case 'technology': return '🤖';
      case 'learning': return '🧠';
      case 'transportation': return '🚗';
      case 'food': return '🍔';
      default: return '⚡';
    }
  }

  function syncCommandOptions(selectKey = null) {
    const selectedCategory = DOM.categorySelect.value;
    const searchTerm = DOM.commandSearch.value.trim().toLowerCase();

    DOM.commandSelect.innerHTML = '';
    DOM.quickChipsList.innerHTML = '';

    const matchingCommands = [];

    Object.entries(commandsRegistry).forEach(([key, cmd]) => {
      const matchesCategory = (selectedCategory === 'ALL') || (cmd.category === selectedCategory);
      const matchesSearch = !searchTerm || 
        key.toLowerCase().includes(searchTerm) || 
        cmd.name.toLowerCase().includes(searchTerm) || 
        cmd.category.toLowerCase().includes(searchTerm) ||
        (cmd.description && cmd.description.toLowerCase().includes(searchTerm));

      if (matchesCategory && matchesSearch) {
        matchingCommands.push({ key, ...cmd });
      }
    });

    if (matchingCommands.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '(Tidak ada command ditemukan)';
      DOM.commandSelect.appendChild(opt);
      DOM.quickChipsList.innerHTML = '<span class="suggestion-tag-label">Tidak ada command yang cocok</span>';
      return;
    }

    matchingCommands.forEach((cmd) => {
      // Option in dropdown
      const opt = document.createElement('option');
      opt.value = cmd.key;
      opt.textContent = `${cmd.name} — ${cmd.description || cmd.category}`;
      DOM.commandSelect.appendChild(opt);

      // Quick chip
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'quick-chip';
      chip.textContent = cmd.name;
      chip.title = cmd.description || '';
      chip.addEventListener('click', () => {
        DOM.commandSelect.value = cmd.key;
        handleCommandSelectionChanged();
      });
      DOM.quickChipsList.appendChild(chip);
    });

    if (selectKey && matchingCommands.some(c => c.key === selectKey)) {
      DOM.commandSelect.value = selectKey;
    } else {
      DOM.commandSelect.value = matchingCommands[0].key;
    }

    updateActiveChip();
    updateSuggestions();
  }

  function updateActiveChip() {
    const currentKey = DOM.commandSelect.value;
    const chips = DOM.quickChipsList.querySelectorAll('.quick-chip');
    chips.forEach(chip => {
      if (chip.textContent === (commandsRegistry[currentKey]?.name || '')) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  function updateSuggestions() {
    const currentKey = DOM.commandSelect.value;
    const cmd = commandsRegistry[currentKey];
    DOM.quickSuggestions.innerHTML = '';

    if (!cmd || !cmd.suggestions || cmd.suggestions.length === 0) {
      DOM.quickSuggestions.innerHTML = '<span class="suggestion-tag-label">Ketik permintaan bebas di atas</span>';
      return;
    }

    cmd.suggestions.forEach(suggestionText => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'suggestion-chip';
      chip.textContent = suggestionText;
      chip.addEventListener('click', () => {
        DOM.userRequest.value = suggestionText;
        updateCharCounter();
        generateCommand(true);
      });
      DOM.quickSuggestions.appendChild(chip);
    });
  }

  function handleCommandSelectionChanged() {
    const currentKey = DOM.commandSelect.value;
    const cmd = commandsRegistry[currentKey];
    if (cmd && DOM.categorySelect.value !== 'ALL' && cmd.category !== DOM.categorySelect.value) {
      DOM.categorySelect.value = cmd.category;
    }
    updateActiveChip();
    updateSuggestions();
  }

  function updateCharCounter() {
    const count = DOM.userRequest.value.length;
    DOM.charCounter.textContent = `${count} chars`;
  }

  // --------------------------------------------------------------------------
  // 7. CORE COMMAND GENERATION ENGINE
  // --------------------------------------------------------------------------
  function generateCommand(pushToHistory = true) {
    const commandKey = DOM.commandSelect.value;
    const cmdObj = commandsRegistry[commandKey];

    if (!cmdObj) {
      showToast('⚠️ Silakan pilih command terlebih dahulu.', 'warning');
      return;
    }

    let requestText = DOM.userRequest.value.trim();
    if (!requestText) {
      // If empty, use the first suggestion or a friendly fallback
      requestText = cmdObj.suggestions && cmdObj.suggestions[0] ? cmdObj.suggestions[0] : 'kebutuhan utama proyek';
      DOM.userRequest.value = requestText;
      updateCharCounter();
    }

    const style = DOM.styleSelect.value;
    const detail = DOM.detailSelect.value;
    const detailSuffix = DETAIL_LEVEL_MAP[detail] || DETAIL_LEVEL_MAP['Detailed'];
    const styleEnhancer = STYLE_ENHANCERS[style] || style;

    // Advanced params (if specified)
    const aspectRatio = DOM.paramAspectRatio.value;
    const lighting = DOM.paramLighting.value;

    let output = '';

    // Replace template tokens
    if (cmdObj.template) {
      output = cmdObj.template
        .replace('{cmd}', commandKey)
        .replace('{request}', requestText)
        .replace('{style}', style.toLowerCase())
        .replace('{style_enhancer}', styleEnhancer)
        .replace('{detail}', detail.toLowerCase())
        .replace('{detail_suffix}', detailSuffix);
    } else {
      // Generic template fallback
      output = `${cmdObj.name} ${requestText}, ${style.toLowerCase()} style, ${detailSuffix}`;
    }

    // Append extra parameters if applicable
    const extraTokens = [];
    if (lighting) extraTokens.push(lighting);
    if (aspectRatio) extraTokens.push(aspectRatio);

    if (extraTokens.length > 0) {
      output = `${output.trim()}, ${extraTokens.join(', ')}`;
    }

    // Ensure output strictly begins with slash command
    if (!output.startsWith('/')) {
      output = `${cmdObj.name} ${output}`;
    }

    currentGeneratedCommand = output;
    DOM.generatedOutputText.textContent = output;
    DOM.currentCmdBadge.textContent = cmdObj.name;
    DOM.statusText.textContent = 'Command Generated!';

    // Update Breakdown
    DOM.bdCategory.textContent = `Category: ${cmdObj.category}`;
    DOM.bdStyle.textContent = `Style: ${style}`;
    DOM.bdDetail.textContent = `Detail: ${detail}`;
    const wordCount = output.trim().split(/\s+/).length;
    DOM.bdWords.textContent = `Words: ${wordCount}`;

    // Update favorite button status
    updateFavoriteButtonState();

    // Push to history
    if (pushToHistory) {
      addToHistory({
        id: 'hist_' + Date.now(),
        commandKey,
        commandName: cmdObj.name,
        category: cmdObj.category,
        requestText,
        fullOutput: output,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }

    // Subtle flash animation on output code box
    DOM.generatedOutputText.classList.add('flash-glow');
    setTimeout(() => DOM.generatedOutputText.classList.remove('flash-glow'), 400);

    return output;
  }

  // --------------------------------------------------------------------------
  // 8. IMPROVE COMMAND ENGINE (SMART PROMPT ENRICHMENT)
  // --------------------------------------------------------------------------
  function improveCommand() {
    const commandKey = DOM.commandSelect.value;
    const cmdObj = commandsRegistry[commandKey] || { category: 'Design', name: '/command' };
    let req = DOM.userRequest.value.trim();

    if (!req) {
      req = cmdObj.suggestions && cmdObj.suggestions[0] ? cmdObj.suggestions[0] : 'konsep kreatif masa depan';
    }

    // Category-specific high-craft enrichers
    let enrichedAdditions = [];
    const cat = cmdObj.category.toLowerCase();

    if (cat.includes('photo')) {
      enrichedAdditions = [
        'shot on 35mm Hasselblad camera',
        'subtle depth of field',
        'volumetric softbox studio lighting',
        'hyper-crisp organic textures',
        'award-winning composition',
        '8k raw color balance'
      ];
    } else if (cat.includes('food')) {
      enrichedAdditions = [
        'warm glistening glaze',
        'natural steam rising softly',
        'artisan culinary plating on matte ceramic',
        'rustic wooden table ambiance',
        'appetizing commercial lighting',
        'sharp focal contrast'
      ];
    } else if (cat.includes('tech') || cat.includes('ai')) {
      enrichedAdditions = [
        'ultra-modern aerodynamic curvature',
        'autonomous smart sensors',
        'subtle cyan neon luminescent trims',
        'brushed carbon fiber & lightweight alloy composite',
        'cinematic sci-fi CGI render',
        'concept design presentation'
      ];
    } else if (cat.includes('transportation')) {
      enrichedAdditions = [
        'aerodynamic streamlining',
        'next-gen sustainable propulsion',
        'panoramic smart display cockpit',
        'dynamic motion blur background',
        'photorealistic ray-tracing render'
      ];
    } else if (cat.includes('learning')) {
      enrichedAdditions = [
        'actionable milestones',
        'clear prerequisite knowledge',
        'industry-proven best practices',
        'hands-on real-world mini projects',
        'structured beginner-to-advanced roadmap'
      ];
    } else {
      enrichedAdditions = [
        'refined modern aesthetic',
        'balanced visual weight',
        'sophisticated color hierarchy',
        'ultra-clean typography alignment',
        'highly detailed production-ready standard'
      ];
    }

    // Pick 3-4 distinct additions
    const shuffled = enrichedAdditions.sort(() => 0.5 - Math.random()).slice(0, 4);
    const improvedRequest = `${req}, ${shuffled.join(', ')}`;

    DOM.userRequest.value = improvedRequest;
    DOM.styleSelect.value = 'Premium';
    DOM.detailSelect.value = 'Ultra';
    updateCharCounter();

    generateCommand(true);
    showToast('✨ Command berhasil diperkaya dan ditingkatkan kualitasnya!');
  }

  // --------------------------------------------------------------------------
  // 9. RANDOM EXAMPLE GENERATOR
  // --------------------------------------------------------------------------
  function setRandomExample() {
    const keys = Object.keys(commandsRegistry);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const cmd = commandsRegistry[randomKey];

    DOM.categorySelect.value = cmd.category;
    syncCommandOptions(randomKey);

    const styles = ['Modern', 'Premium', 'Futuristic', 'Luxury', 'Cinematic', 'Photorealistic'];
    DOM.styleSelect.value = styles[Math.floor(Math.random() * styles.length)];
    
    const details = ['Detailed', 'Pro', 'Ultra'];
    DOM.detailSelect.value = details[Math.floor(Math.random() * details.length)];

    if (cmd.suggestions && cmd.suggestions.length > 0) {
      DOM.userRequest.value = cmd.suggestions[Math.floor(Math.random() * cmd.suggestions.length)];
    } else {
      DOM.userRequest.value = 'karya kreatif luar biasa dan penuh inspirasi';
    }

    updateCharCounter();
    generateCommand(true);
    showToast(`🎲 Contoh acak dimuat: ${cmd.name}`);
  }

  // --------------------------------------------------------------------------
  // 10. COPY COMMAND TO CLIPBOARD
  // --------------------------------------------------------------------------
  async function copyCommandToClipboard(textToCopy = null) {
    const text = textToCopy || currentGeneratedCommand || DOM.generatedOutputText.textContent;
    
    if (!text) {
      showToast('⚠️ Tidak ada command untuk disalin.', 'warning');
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for non-secure context or older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-999999px';
        textarea.style.top = '-999999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }

      // Visual Feedback in button
      DOM.copyBtnText.textContent = '✓ Copied!';
      DOM.btnCopyCommand.style.background = 'linear-gradient(135deg, #059669 0%, #047857 100%)';
      setTimeout(() => {
        DOM.copyBtnText.textContent = 'Copy Command';
        DOM.btnCopyCommand.style.background = '';
      }, 2000);

      showToast('✓ Command copied to clipboard! 📋');
    } catch (err) {
      console.error('Failed to copy: ', err);
      showToast('❌ Gagal menyalin command secara otomatis.', 'danger');
    }
  }

  // --------------------------------------------------------------------------
  // 11. FAVORITES SYSTEM
  // --------------------------------------------------------------------------
  function toggleCurrentFavorite() {
    if (!currentGeneratedCommand) {
      showToast('⚠️ Buat command terlebih dahulu.', 'warning');
      return;
    }

    const commandKey = DOM.commandSelect.value;
    const cmdObj = commandsRegistry[commandKey] || { category: 'General', name: '/command' };
    const existingIndex = favoritesList.findIndex(f => f.fullOutput === currentGeneratedCommand);

    if (existingIndex >= 0) {
      favoritesList.splice(existingIndex, 1);
      showToast('Dihapus dari daftar favorit ⭐');
    } else {
      favoritesList.unshift({
        id: 'fav_' + Date.now(),
        commandKey,
        commandName: cmdObj.name,
        category: cmdObj.category,
        requestText: DOM.userRequest.value.trim(),
        fullOutput: currentGeneratedCommand,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      showToast('❤️ Disimpan ke Favorit!');
    }

    saveFavorites();
    updateFavoriteButtonState();
  }

  function updateFavoriteButtonState() {
    const isFav = favoritesList.some(f => f.fullOutput === currentGeneratedCommand);
    if (isFav) {
      DOM.favIcon.textContent = '❤️';
      DOM.favText.textContent = 'Favorited';
      DOM.btnFavoriteToggle.classList.add('active-fav');
    } else {
      DOM.favIcon.textContent = '⭐';
      DOM.favText.textContent = 'Favorite';
      DOM.btnFavoriteToggle.classList.remove('active-fav');
    }
  }

  function renderFavoritesList() {
    DOM.favoritesCountBadge.textContent = favoritesList.length;
    DOM.favoritesList.innerHTML = '';

    if (favoritesList.length === 0) {
      DOM.favoritesEmpty.classList.remove('hidden');
      return;
    }

    DOM.favoritesEmpty.classList.add('hidden');

    favoritesList.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'list-item-card';

      li.innerHTML = `
        <div class="item-top-row">
          <span class="item-badge-pill">${item.commandName}</span>
          <span class="item-time-stamp">${item.timestamp || ''}</span>
        </div>
        <div class="item-content-preview">${escapeHtml(item.fullOutput)}</div>
        <div class="item-actions-row">
          <button type="button" class="btn-item-action" data-action="reuse">⚡ Reuse</button>
          <button type="button" class="btn-item-action" data-action="copy">📋 Copy</button>
          <button type="button" class="btn-item-action btn-item-danger" data-action="delete">✕</button>
        </div>
      `;

      li.querySelector('[data-action="reuse"]').addEventListener('click', () => {
        reuseItem(item);
      });

      li.querySelector('[data-action="copy"]').addEventListener('click', () => {
        copyCommandToClipboard(item.fullOutput);
      });

      li.querySelector('[data-action="delete"]').addEventListener('click', () => {
        favoritesList.splice(index, 1);
        saveFavorites();
        updateFavoriteButtonState();
        showToast('Favorit dihapus.');
      });

      DOM.favoritesList.appendChild(li);
    });
  }

  // --------------------------------------------------------------------------
  // 12. HISTORY SYSTEM
  // --------------------------------------------------------------------------
  function addToHistory(item) {
    // Avoid immediate duplicate on top
    if (historyList.length > 0 && historyList[0].fullOutput === item.fullOutput) {
      return;
    }

    historyList.unshift(item);
    // Keep max 40 history items
    if (historyList.length > 40) historyList.pop();
    saveHistory();
  }

  function renderHistoryList() {
    DOM.historyCountBadge.textContent = historyList.length;
    DOM.historyList.innerHTML = '';

    if (historyList.length === 0) {
      DOM.historyEmpty.classList.remove('hidden');
      return;
    }

    DOM.historyEmpty.classList.add('hidden');

    historyList.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'list-item-card';

      li.innerHTML = `
        <div class="item-top-row">
          <span class="item-badge-pill">${item.commandName}</span>
          <span class="item-time-stamp">${item.timestamp || ''}</span>
        </div>
        <div class="item-content-preview">${escapeHtml(item.fullOutput)}</div>
        <div class="item-actions-row">
          <button type="button" class="btn-item-action" data-action="reuse">⚡ Reuse</button>
          <button type="button" class="btn-item-action" data-action="copy">📋 Copy</button>
          <button type="button" class="btn-item-action btn-item-danger" data-action="delete">✕</button>
        </div>
      `;

      li.querySelector('[data-action="reuse"]').addEventListener('click', () => {
        reuseItem(item);
      });

      li.querySelector('[data-action="copy"]').addEventListener('click', () => {
        copyCommandToClipboard(item.fullOutput);
      });

      li.querySelector('[data-action="delete"]').addEventListener('click', () => {
        historyList.splice(index, 1);
        saveHistory();
      });

      DOM.historyList.appendChild(li);
    });
  }

  function reuseItem(item) {
    if (item.category) DOM.categorySelect.value = item.category;
    syncCommandOptions(item.commandKey);
    if (item.requestText) {
      DOM.userRequest.value = item.requestText;
      updateCharCounter();
    }
    generateCommand(false);
    showToast(`⚡ Command ${item.commandName} dimuat ulang ke generator.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --------------------------------------------------------------------------
  // 13. CLEAR INPUTS
  // --------------------------------------------------------------------------
  function clearAllInputs() {
    DOM.userRequest.value = '';
    DOM.commandSearch.value = '';
    DOM.btnClearSearch.classList.add('hidden');
    DOM.paramAspectRatio.value = '';
    DOM.paramLighting.value = '';
    updateCharCounter();
    syncCommandOptions();
    DOM.generatedOutputText.textContent = '/command [ketik permintaan untuk melihat output]';
    currentGeneratedCommand = '';
    DOM.statusText.textContent = 'Inputs cleared';
    updateFavoriteButtonState();
    showToast('Semua input dibersihkan 🗑️');
  }

  // --------------------------------------------------------------------------
  // 14. MODAL MANAGEMENT (LIBRARY & CUSTOM COMMAND)
  // --------------------------------------------------------------------------
  function openCustomCommandModal() {
    DOM.modalCustomCommand.classList.remove('hidden');
    DOM.modalCustomCommand.setAttribute('aria-hidden', 'false');
    DOM.customCmdName.focus();
  }

  function closeCustomCommandModal() {
    DOM.modalCustomCommand.classList.add('hidden');
    DOM.modalCustomCommand.setAttribute('aria-hidden', 'true');
  }

  function handleSaveCustomCommandSubmit() {
    let name = DOM.customCmdName.value.trim();
    let category = DOM.customCmdCategory.value.trim();
    let desc = DOM.customCmdDesc.value.trim();
    let template = DOM.customCmdTemplate.value.trim();

    if (!name || !category || !template) {
      showToast('⚠️ Mohon lengkapi nama command, kategori, dan template.', 'warning');
      return;
    }

    if (!name.startsWith('/')) {
      name = '/' + name;
    }
    const key = name.replace('/', '').toLowerCase();

    saveCustomCommand(key, {
      category,
      name,
      description: desc || `Custom slash command ${name}`,
      template,
      suggestions: [`contoh request untuk ${name}`]
    });

    closeCustomCommandModal();
    DOM.customCmdName.value = '';
    DOM.customCmdCategory.value = '';
    DOM.customCmdDesc.value = '';
    DOM.customCmdTemplate.value = '';
  }

  function openLibraryModal() {
    renderLibraryGrid();
    DOM.modalLibrary.classList.remove('hidden');
    DOM.modalLibrary.setAttribute('aria-hidden', 'false');
    DOM.librarySearchInput.focus();
  }

  function closeLibraryModal() {
    DOM.modalLibrary.classList.add('hidden');
    DOM.modalLibrary.setAttribute('aria-hidden', 'true');
  }

  function renderLibraryGrid() {
    const filter = DOM.librarySearchInput.value.trim().toLowerCase();
    DOM.libraryGrid.innerHTML = '';

    Object.entries(commandsRegistry).forEach(([key, cmd]) => {
      const matches = !filter || 
        key.includes(filter) || 
        cmd.name.toLowerCase().includes(filter) || 
        cmd.category.toLowerCase().includes(filter) ||
        (cmd.description && cmd.description.toLowerCase().includes(filter));

      if (matches) {
        const card = document.createElement('div');
        card.className = 'library-card';
        card.innerHTML = `
          <div class="library-card-cmd">${cmd.name}</div>
          <div class="library-card-cat">${getCategoryEmoji(cmd.category)} ${cmd.category}</div>
          <div class="library-card-desc">${cmd.description || 'Command generator template'}</div>
        `;
        card.addEventListener('click', () => {
          DOM.categorySelect.value = cmd.category;
          syncCommandOptions(key);
          closeLibraryModal();
          showToast(`Command ${cmd.name} dipilih!`);
        });
        DOM.libraryGrid.appendChild(card);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 15. TABS LOGIC
  // --------------------------------------------------------------------------
  function switchTab(tabKey) {
    DOM.tabBtnHistory.classList.remove('active');
    DOM.tabBtnFavorites.classList.remove('active');
    DOM.tabBtnInfo.classList.remove('active');

    DOM.tabPaneHistory.classList.add('hidden');
    DOM.tabPaneFavorites.classList.add('hidden');
    DOM.tabPaneInfo.classList.add('hidden');

    if (tabKey === 'history') {
      DOM.tabBtnHistory.classList.add('active');
      DOM.tabPaneHistory.classList.remove('hidden');
    } else if (tabKey === 'favorites') {
      DOM.tabBtnFavorites.classList.add('active');
      DOM.tabPaneFavorites.classList.remove('hidden');
    } else if (tabKey === 'info') {
      DOM.tabBtnInfo.classList.add('active');
      DOM.tabPaneInfo.classList.remove('hidden');
    }
  }

  // --------------------------------------------------------------------------
  // 16. TOAST NOTIFICATION SYSTEM
  // --------------------------------------------------------------------------
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '⚡';
    if (message.includes('copied') || message.includes('✓')) icon = '✓';
    else if (message.includes('❤️') || message.includes('Favorit')) icon = '❤️';
    else if (message.includes('✨')) icon = '✨';
    else if (message.includes('🗑️')) icon = '🗑️';

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${escapeHtml(message)}</span>
    `;

    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-leave');
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  function escapeHtml(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // --------------------------------------------------------------------------
  // 17. EVENT LISTENERS
  // --------------------------------------------------------------------------
  function bindEventListeners() {
    // Theme
    DOM.themeToggleBtn.addEventListener('click', toggleTheme);

    // Category & Command Selectors
    DOM.categorySelect.addEventListener('change', () => syncCommandOptions());
    DOM.commandSelect.addEventListener('change', handleCommandSelectionChanged);

    // Search bar
    DOM.commandSearch.addEventListener('input', (e) => {
      if (e.target.value.trim().length > 0) {
        DOM.btnClearSearch.classList.remove('hidden');
      } else {
        DOM.btnClearSearch.classList.add('hidden');
      }
      syncCommandOptions();
    });

    DOM.btnClearSearch.addEventListener('click', () => {
      DOM.commandSearch.value = '';
      DOM.btnClearSearch.classList.add('hidden');
      syncCommandOptions();
      DOM.commandSearch.focus();
    });

    // User Request Textarea
    DOM.userRequest.addEventListener('input', () => {
      updateCharCounter();
    });

    // Accordion Toggle
    DOM.btnToggleAdvanced.addEventListener('click', () => {
      const isExpanded = DOM.btnToggleAdvanced.getAttribute('aria-expanded') === 'true';
      DOM.btnToggleAdvanced.setAttribute('aria-expanded', !isExpanded);
      DOM.accordionArrow.classList.toggle('rotated', !isExpanded);
      DOM.advancedBody.classList.toggle('hidden', isExpanded);
    });

    // Generator Main Actions
    DOM.btnGenerate.addEventListener('click', () => generateCommand(true));
    DOM.btnImprove.addEventListener('click', improveCommand);
    DOM.btnClear.addEventListener('click', clearAllInputs);
    DOM.btnRandomExample.addEventListener('click', setRandomExample);

    // Output Box Actions
    DOM.btnCopyCommand.addEventListener('click', () => copyCommandToClipboard());
    DOM.btnFavoriteToggle.addEventListener('click', toggleCurrentFavorite);
    DOM.btnQuickImproveOutput.addEventListener('click', improveCommand);

    // Tabs
    DOM.tabBtnHistory.addEventListener('click', () => switchTab('history'));
    DOM.tabBtnFavorites.addEventListener('click', () => switchTab('favorites'));
    DOM.tabBtnInfo.addEventListener('click', () => switchTab('info'));

    // Clear Tab Lists
    DOM.btnClearHistory.addEventListener('click', () => {
      if (confirm('Hapus seluruh riwayat command?')) {
        historyList = [];
        saveHistory();
        showToast('Riwayat dibersihkan.');
      }
    });

    DOM.btnClearFavorites.addEventListener('click', () => {
      if (confirm('Hapus semua command favorit?')) {
        favoritesList = [];
        saveFavorites();
        updateFavoriteButtonState();
        showToast('Semua favorit dibersihkan.');
      }
    });

    // Modals
    DOM.btnAddCustomModal.addEventListener('click', openCustomCommandModal);
    DOM.btnCloseCustomModal.addEventListener('click', closeCustomCommandModal);
    DOM.btnCancelCustomCmd.addEventListener('click', closeCustomCommandModal);
    DOM.btnSaveCustomCmd.addEventListener('click', handleSaveCustomCommandSubmit);

    DOM.btnLibraryModal.addEventListener('click', openLibraryModal);
    DOM.btnCloseLibraryModal.addEventListener('click', closeLibraryModal);
    DOM.librarySearchInput.addEventListener('input', renderLibraryGrid);

    // Close modals on backdrop click
    DOM.modalCustomCommand.addEventListener('click', (e) => {
      if (e.target === DOM.modalCustomCommand) closeCustomCommandModal();
    });
    DOM.modalLibrary.addEventListener('click', (e) => {
      if (e.target === DOM.modalLibrary) closeLibraryModal();
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      // Escape closes modals
      if (e.key === 'Escape') {
        closeCustomCommandModal();
        closeLibraryModal();
      }

      // Ctrl + Enter or Cmd + Enter = Generate Command
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        generateCommand(true);
      }

      // Alt + I = Improve Command
      if (e.altKey && (e.key === 'i' || e.key === 'I')) {
        e.preventDefault();
        improveCommand();
      }

      // Alt + C = Copy Output
      if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        copyCommandToClipboard();
      }

      // Alt + R = Random Example
      if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        setRandomExample();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 18. INITIALIZE ON DOM READY
  // --------------------------------------------------------------------------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
