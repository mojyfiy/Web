// === home.js - منطق الصفحة الرئيسية ===

// إدارة البحث الشامل
class UniversalSearchManager {
    constructor() {
        this.searchHistory = this.loadSearchHistory();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.displaySearchHistory();
    }

    setupEventListeners() {
        // البحث عند الضغط على Enter
        const searchInput = document.getElementById('mainSearch');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }

        // البحث عند تغيير النوع
        const searchType = document.getElementById('searchType');
        if (searchType) {
            searchType.addEventListener('change', () => {
                this.updateSearchPlaceholder();
            });
        }
    }

    updateSearchPlaceholder() {
        const searchType = document.getElementById('searchType').value;
        const searchInput = document.getElementById('mainSearch');
        
        const placeholders = {
            'all': '🔍 اكتب ما تبحث عنه... مثال: خط عربي، خلفية مسجد',
            'fonts': '🔤 ابحث عن خطوط... مثال: خط عربي، خط انجليزي',
            'images': '🖼️ ابحث عن صور... مثال: خلفية إسلامية، طبيعة',
            'arabic': '📖 ابحث عن محتوى عربي... مثال: خط عربي، زخرفة'
        };

        searchInput.placeholder = placeholders[searchType] || placeholders.all;
    }

    async performSearch() {
        const query = document.getElementById('mainSearch').value.trim();
        const searchType = document.getElementById('searchType').value;

        if (!query) {
            this.showNotification('الرجاء إدخال كلمة البحث', 'error');
            return;
        }

        // حفظ في السجل
        this.saveToSearchHistory(query, searchType);

        // توجيه حسب نوع البحث
        if (searchType === 'fonts' || searchType === 'all') {
            window.location.href = `fonts.html?search=${encodeURIComponent(query)}`;
        } else if (searchType === 'images' || searchType === 'all') {
            window.location.href = `backgrounds.html?search=${encodeURIComponent(query)}`;
        } else if (searchType === 'arabic') {
            window.location.href = `fonts.html?search=${encodeURIComponent(query)}&arabic=true`;
        }
    }

    saveToSearchHistory(query, type) {
        const searchItem = {
            query,
            type,
            timestamp: Date.now()
        };

        // إضافة في البداية
        this.searchHistory.unshift(searchItem);

        // حفظ فقط آخر 10 عمليات بحث
        this.searchHistory = this.searchHistory.slice(0, 10);

        // حفظ في localStorage
        localStorage.setItem(STORAGE_CONFIG.SEARCH_HISTORY, JSON.stringify(this.searchHistory));
    }

    loadSearchHistory() {
        try {
            const history = localStorage.getItem(STORAGE_CONFIG.SEARCH_HISTORY);
            return history ? JSON.parse(history) : [];
        } catch (error) {
            console.error('Error loading search history:', error);
            return [];
        }
    }

    displaySearchHistory() {
        // يمكن إضافة عرض السجل في واجهة المستخدم
        if (this.searchHistory.length > 0) {
            console.log('Search History:', this.searchHistory);
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// البحث السريع من التصنيفات
function quickSearch(query) {
    document.getElementById('mainSearch').value = query;
    universalSearchManager.performSearch();
}

// البحث الشامل (للاستخدام في الأزرار)
function performUniversalSearch() {
    universalSearchManager.performSearch();
}

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    window.universalSearchManager = new UniversalSearchManager();
    
    // معالجة البحث من URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        document.getElementById('mainSearch').value = searchQuery;
    }
});

// إضافة أنيميشن للإشعارات
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);