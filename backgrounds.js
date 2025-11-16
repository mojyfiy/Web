// === backgrounds.js - منطق صفحة الصور ===

// التهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل صفحة الصور');
    
    // معالجة البحث من URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    
    if (searchQuery) {
        document.getElementById('imageSearch').value = searchQuery;
        loadInitialImages(searchQuery);
    } else {
        loadInitialImages();
    }
    
    setupEventListeners();
});

// تحميل الصور الأولى
async function loadInitialImages(query = '') {
    try {
        await backgroundManager.searchImages(query, 'all', 1);
    } catch (error) {
        console.error('فشل في تحميل الصور:', error);
        showError('فشل في تحميل الصور. تأكد من اتصال الإنترنت.');
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // البحث عند الضغط على Enter
    const searchInput = document.getElementById('imageSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchImages();
            }
        });
    }

    // التمرير اللانهائي
    window.addEventListener('scroll', handleInfiniteScroll);
}

// البحث في الصور
function searchImages() {
    const searchInput = document.getElementById('imageSearch');
    const query = searchInput.value.trim();
    
    if (query) {
        backgroundManager.searchImages(query, 'all', 1);
    } else {
        backgroundManager.searchImages('', 'all', 1);
    }
}

// التصفية حسب التصنيف
function filterImages(category) {
    backgroundManager.filterByCategory(category);
}

// تحميل المزيد
function loadMoreImages() {
    backgroundManager.loadMore();
}

// التمرير اللانهائي
function handleInfiniteScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - 1000) {
        if (!backgroundManager.isLoading && backgroundManager.hasMore) {
            backgroundManager.loadMore();
        }
    }
}

// عرض الخطأ
function showError(message) {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = `
        <div class="error-message" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #ef4444;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
            <h3>${message}</h3>
            <button onclick="loadInitialImages()" class="btn btn-primary" style="margin-top: 1rem;">
                حاول مرة أخرى
            </button>
        </div>
    `;
}