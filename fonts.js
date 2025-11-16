// === fonts.js - منطق صفحة الخطوط ===

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل صفحة الخطوط');
    
    // معالجة البحث من URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    const arabicOnly = urlParams.get('arabic');
    
    if (searchQuery) {
        document.getElementById('fontSearch').value = searchQuery;
        if (arabicOnly) {
            filterFonts('arabic');
        } else {
            searchFonts();
        }
    }
    
    setupEventListeners();
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // البحث عند الضغط على Enter
    const searchInput = document.getElementById('fontSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchFonts();
            }
        });
    }
}

// البحث في الخطوط
function searchFonts() {
    const searchInput = document.getElementById('fontSearch');
    const query = searchInput.value.trim();
    
    if (query) {
        fontManager.searchFonts(query);
    } else {
        fontManager.filterFonts('all', '');
    }
}

// التصفية حسب التصنيف
function filterFonts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    fontManager.filterFonts(category, '');
}