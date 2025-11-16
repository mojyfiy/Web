// === font-manager.js - محرك بحث الخطوط الشامل ===

class FontManager {
    constructor() {
        this.fonts = [];
        this.filteredFonts = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.activeSources = this.getActiveSources();
        this.init();
    }

    init() {
        this.loadInitialFonts();
        this.setupEventListeners();
    }

    getActiveSources() {
        const sources = [];
        const checkboxes = document.querySelectorAll('input[name="font-source"]:checked');
        checkboxes.forEach(checkbox => {
            sources.push(checkbox.value);
        });
        return sources.length > 0 ? sources : ['google', 'fontspace', 'dafont'];
    }

    async loadInitialFonts() {
        this.showLoading(true);
        
        try {
            // تحميل الخطوط الأساسية أولاً
            await this.loadGoogleFonts();
            this.displayFonts();
            this.addDownloadAllButton();
        } catch (error) {
            console.error('Error loading fonts:', error);
            this.showError('فشل في تحميل الخطوط');
        } finally {
            this.showLoading(false);
        }
    }

    async loadGoogleFonts() {
        // خطوط جوجل الأساسية
        const googleFonts = [
            {
                id: 'amiri',
                name: 'أميري',
                family: 'Amiri',
                category: 'arabic',
                language: 'arabic',
                description: 'خط تقليدي أنيق للنصوص الدينية والكتب',
                sample: 'بسم الله الرحمن الرحيم - خط أميري أنيق',
                downloadUrl: 'https://fonts.google.com/download?family=Amiri',
                source: 'google',
                isFree: true
            },
            {
                id: 'lateef',
                name: 'لطيف',
                family: 'Lateef',
                category: 'arabic',
                language: 'arabic',
                description: 'خط واضح وسهل القراءة للنصوص الطويلة',
                sample: 'قل هو الله أحد الله الصمد - خط لطيف واضح',
                downloadUrl: 'https://fonts.google.com/download?family=Lateef',
                source: 'google',
                isFree: true
            },
            {
                id: 'scheherazade-new',
                name: 'شهرزاد جديد',
                family: 'Scheherazade New',
                category: 'islamic',
                language: 'arabic',
                description: 'خط كلاسيكي مميز يشبه خط المصحف',
                sample: 'الحمد لله رب العالمين - خط شهرزاد كلاسيكي',
                downloadUrl: 'https://fonts.google.com/download?family=Scheherazade+New',
                source: 'google',
                isFree: true
            },
            {
                id: 'mirza',
                name: 'ميرزا',
                family: 'Mirza',
                category: 'arabic',
                language: 'arabic',
                description: 'خط عربي حديث بأناقة، مناسب للعناوين',
                sample: 'محمد رسول الله - خط ميرزا عصري',
                downloadUrl: 'https://fonts.google.com/download?family=Mirza',
                source: 'google',
                isFree: true
            },
            {
                id: 'aref-ruqaa',
                name: 'أرف رقعة',
                family: 'Aref Ruqaa',
                category: 'arabic',
                language: 'arabic',
                description: 'خط الرقعة المحسن، مناسب للكتابة اليومية',
                sample: 'بسم الله نبدأ - خط رقعة محسن',
                downloadUrl: 'https://fonts.google.com/download?family=Aref+Ruqaa',
                source: 'google',
                isFree: true
            },
            {
                id: 'noto-naskh-arabic',
                name: 'نوطو نسخ عربي',
                family: 'Noto Naskh Arabic',
                category: 'islamic',
                language: 'arabic',
                description: 'خط النسخ المحسن، مشابه لخط المصاحف',
                sample: 'ربنا آتنا في الدنيا حسنة - خط نسخ مصحفي',
                downloadUrl: 'https://fonts.google.com/download?family=Noto+Naskh+Arabic',
                source: 'google',
                isFree: true
            },
            {
                id: 'tajawal',
                name: 'تاجوال',
                family: 'Tajawal',
                category: 'modern',
                language: 'arabic',
                description: 'خط عربي حديث وواضح',
                sample: 'الصلاة نور - خط تاجوال حديث',
                downloadUrl: 'https://fonts.google.com/download?family=Tajawal',
                source: 'google',
                isFree: true
            },
            {
                id: 'cairo',
                name: 'القاهرة',
                family: 'Cairo',
                category: 'modern',
                language: 'arabic',
                description: 'خط عربي عصري ومناسب للويب',
                sample: 'الدين النصيحة - خط القاهرة عصري',
                downloadUrl: 'https://fonts.google.com/download?family=Cairo',
                source: 'google',
                isFree: true
            },
            {
                id: 'roboto',
                name: 'Roboto',
                family: 'Roboto',
                category: 'modern',
                language: 'english',
                description: 'خط إنجليزي عصري وشائع',
                sample: 'The quick brown fox jumps over the lazy dog',
                downloadUrl: 'https://fonts.google.com/download?family=Roboto',
                source: 'google',
                isFree: true
            },
            {
                id: 'open-sans',
                name: 'Open Sans',
                family: 'Open Sans',
                category: 'modern',
                language: 'english',
                description: 'خط إنجليزي واضح ومقروء',
                sample: 'Hello World - Open Sans clean font',
                downloadUrl: 'https://fonts.google.com/download?family=Open+Sans',
                source: 'google',
                isFree: true
            },
            {
                id: 'lato',
                name: 'Lato',
                family: 'Lato',
                category: 'modern',
                language: 'english',
                description: 'خط إنجليزي أنيق وشبه مائل',
                sample: 'Beautiful typography with Lato font',
                downloadUrl: 'https://fonts.google.com/download?family=Lato',
                source: 'google',
                isFree: true
            },
            {
                id: 'montserrat',
                name: 'Montserrat',
                family: 'Montserrat',
                category: 'modern',
                language: 'english',
                description: 'خط إنجليزي هندسي وعصري',
                sample: 'Modern geometric Montserrat font',
                downloadUrl: 'https://fonts.google.com/download?family=Montserrat',
                source: 'google',
                isFree: true
            },
            {
                id: 'baloo-bhaijaan',
                name: 'بالو بيهايجان',
                family: 'Baloo Bhaijaan',
                category: 'decorative',
                language: 'arabic',
                description: 'خط زخرفي جميل للمناسبات',
                sample: 'السلام عليكم - خط زخرفي جميل',
                downloadUrl: 'https://fonts.google.com/download?family=Baloo+Bhaijaan',
                source: 'google',
                isFree: true
            },
            {
                id: 'jomhuria',
                name: 'جمهورية',
                family: 'Jomhuria',
                category: 'decorative',
                language: 'arabic',
                description: 'خط ذو طابع مميز وجذاب',
                sample: 'الله أكبر - خط جمهورية مميز',
                downloadUrl: 'https://fonts.google.com/download?family=Jomhuria',
                source: 'google',
                isFree: true
            },
            {
                id: 'rakkas',
                name: 'رَكَّاس',
                family: 'Rakkas',
                category: 'decorative',
                language: 'arabic',
                description: 'خط زخرفي أنيق للعناوين',
                sample: 'لا إله إلا الله - خط ركاس زخرفي',
                downloadUrl: 'https://fonts.google.com/download?family=Rakkas',
                source: 'google',
                isFree: true
            },
            {
                id: 'reem-kufi',
                name: 'ريم كوفي',
                family: 'Reem Kufi',
                category: 'islamic',
                language: 'arabic',
                description: 'خط كوفي معاصر بأناقة',
                sample: 'محمد رسول الله - خط كوفي معاصر',
                downloadUrl: 'https://fonts.google.com/download?family=Reem+Kufi',
                source: 'google',
                isFree: true
            },
            {
                id: 'mada',
                name: 'مدى',
                family: 'Mada',
                category: 'modern',
                language: 'arabic',
                description: 'خط عربي بسيط وواضح للقراءة',
                sample: 'سبحان الله - خط مدى بسيط',
                downloadUrl: 'https://fonts.google.com/download?family=Mada',
                source: 'google',
                isFree: true
            },
            {
                id: 'changa',
                name: 'تغيير',
                family: 'Changa',
                category: 'modern',
                language: 'arabic',
                description: 'خط عربي عصري ومميز',
                sample: 'الحمد لله - خط تغيير عصري',
                downloadUrl: 'https://fonts.google.com/download?family=Changa',
                source: 'google',
                isFree: true
            },
            {
                id: 'el-messiri',
                name: 'المسيري',
                family: 'El Messiri',
                category: 'modern',
                language: 'arabic',
                description: 'خط أنيق ومرتب للنصوص الرسمية',
                sample: 'بسم الله - خط المسيري أنيق',
                downloadUrl: 'https://fonts.google.com/download?family=El+Messiri',
                source: 'google',
                isFree: true
            },
            {
                id: 'janna',
                name: 'جَنَّة',
                family: 'Janna',
                category: 'modern',
                language: 'arabic',
                description: 'خط عربي رقيق وأنثوي',
                sample: 'الرحمن الرحيم - خط جنة رقيق',
                downloadUrl: 'https://fonts.google.com/download?family=Janna',
                source: 'google',
                isFree: true
            }
        ];

        this.fonts = googleFonts;
        this.filteredFonts = [...googleFonts];
    }

    setupEventListeners() {
        // تحديث المصادر النشطة عند التغيير
        const sourceCheckboxes = document.querySelectorAll('input[name="font-source"]');
        sourceCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.activeSources = this.getActiveSources();
                this.filterFonts(this.currentFilter, this.searchQuery);
            });
        });
    }

    filterFonts(category = 'all', query = '') {
        this.currentFilter = category;
        this.searchQuery = query;
        
        this.filteredFonts = this.fonts.filter(font => {
            const matchesCategory = category === 'all' || 
                                  (category === 'arabic' && font.language === 'arabic') ||
                                  (category === 'english' && font.language === 'english') ||
                                  (category === 'decorative' && font.category === 'decorative') ||
                                  (category === 'islamic' && font.category === 'islamic') ||
                                  (category === 'modern' && font.category === 'modern');
            
            const matchesSearch = !query || 
                                font.name.includes(query) || 
                                font.description.includes(query) ||
                                font.family.toLowerCase().includes(query.toLowerCase());
            
            const matchesSource = this.activeSources.includes(font.source);
            
            return matchesCategory && matchesSearch && matchesSource;
        });
        
        this.displayFonts();
    }

    searchFonts(query) {
        this.filterFonts(this.currentFilter, query);
    }

    displayFonts() {
        const fontsGrid = document.getElementById('fontsGrid');
        const loadingElement = document.getElementById('fontsLoading');
        
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
        
        if (this.filteredFonts.length === 0) {
            fontsGrid.innerHTML = this.getNoFontsMessage();
            return;
        }
        
        fontsGrid.innerHTML = this.filteredFonts.map(font => this.createFontCard(font)).join('');
        this.addDownloadAllButton();
    }

    createFontCard(font) {
        const fontFamily = `'${font.family}', 'Arial', 'Tahoma', sans-serif`;
        
        return `
            <div class="font-card" data-font-id="${font.id}">
                <div class="font-preview">
                    <div class="font-name" style="font-family: ${fontFamily}">
                        ${font.name}
                    </div>
                    <div class="font-sample" style="font-family: ${fontFamily}">
                        ${font.sample}
                    </div>
                </div>
                <div class="font-info">
                    <div class="font-description">
                        ${font.description}
                    </div>
                    <div class="font-meta">
                        <span class="font-category">${this.getCategoryName(font.category)}</span>
                        <span class="font-type">${font.isFree ? 'مجاني' : 'مميز'}</span>
                    </div>
                    <div class="font-actions">
                        <button class="font-btn btn-preview" onclick="fontManager.previewFont('${font.id}')">
                            معاينة
                        </button>
                        <button class="font-btn btn-download" onclick="fontManager.downloadFont('${font.id}')">
                            تحميل
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    previewFont(fontId) {
        const font = this.fonts.find(f => f.id === fontId);
        if (!font) return;
        
        const modal = document.getElementById('fontPreviewModal');
        if (!modal) {
            this.createPreviewModal();
            setTimeout(() => this.previewFont(fontId), 100);
            return;
        }
        
        const previewDisplay = document.getElementById('previewDisplay');
        const fontNameElement = document.getElementById('previewFontName');
        
        fontNameElement.textContent = font.name;
        previewDisplay.style.fontFamily = `'${font.family}', serif`;
        previewDisplay.textContent = font.sample;
        
        const textarea = document.getElementById('previewText');
        if (textarea) {
            textarea.value = font.sample;
            textarea.style.fontFamily = `'${font.family}', serif`;
        }
        
        modal.style.display = 'flex';
    }

    createPreviewModal() {
        const modalHTML = `
            <div id="fontPreviewModal" class="font-preview-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 id="previewFontName">معاينة الخط</h3>
                        <button class="close-modal" onclick="fontManager.closePreview()">×</button>
                    </div>
                    <textarea 
                        id="previewText" 
                        class="preview-textarea" 
                        placeholder="اكتب النص الذي تريد معاينته..."
                        oninput="fontManager.updatePreviewText(this.value)"></textarea>
                    <div class="preview-controls">
                        <div class="control-group">
                            <label for="fontSize">حجم الخط:</label>
                            <select id="fontSize" onchange="fontManager.updatePreviewStyle()">
                                <option value="16px">صغير</option>
                                <option value="20px" selected>متوسط</option>
                                <option value="24px">كبير</option>
                                <option value="32px">كبير جداً</option>
                            </select>
                        </div>
                        <div class="control-group">
                            <label for="fontWeight">سمك الخط:</label>
                            <select id="fontWeight" onchange="fontManager.updatePreviewStyle()">
                                <option value="300">خفيف</option>
                                <option value="400" selected>عادي</option>
                                <option value="600">متوسط</option>
                                <option value="700">غامق</option>
                            </select>
                        </div>
                    </div>
                    <div id="previewDisplay" class="preview-display"></div>
                    <div class="modal-actions">
                        <button class="font-btn btn-preview" onclick="fontManager.closePreview()">
                            إغلاق
                        </button>
                        <button class="font-btn btn-download" onclick="fontManager.downloadCurrentFont()">
                            تحميل الخط
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    updatePreviewText(text) {
        const previewDisplay = document.getElementById('previewDisplay');
        if (previewDisplay) {
            previewDisplay.textContent = text || 'سيظهر النص هنا...';
        }
    }

    updatePreviewStyle() {
        const previewDisplay = document.getElementById('previewDisplay');
        const fontSize = document.getElementById('fontSize');
        const fontWeight = document.getElementById('fontWeight');
        
        if (previewDisplay && fontSize && fontWeight) {
            previewDisplay.style.fontSize = fontSize.value;
            previewDisplay.style.fontWeight = fontWeight.value;
        }
    }

    closePreview() {
        const modal = document.getElementById('fontPreviewModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    downloadCurrentFont() {
        const fontNameElement = document.getElementById('previewFontName');
        if (fontNameElement) {
            const fontName = fontNameElement.textContent;
            const font = this.fonts.find(f => f.name === fontName);
            if (font) {
                this.downloadFont(font.id);
            }
        }
    }

    downloadFont(fontId) {
        const font = this.fonts.find(f => f.id === fontId);
        if (!font) return;
        
        // إنشاء رابط تحميل مباشر
        const link = document.createElement('a');
        link.href = font.downloadUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification(`جاري تحميل خط ${font.name}...`, 'success');
    }

    addDownloadAllButton() {
        const existingButton = document.querySelector('.download-all-card');
        if (existingButton) {
            existingButton.remove();
        }

        const downloadAllBtn = `
            <div class="download-all-card">
                <div class="download-all-content">
                    <div class="download-icon">📦</di