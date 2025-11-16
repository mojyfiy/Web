// === apis-config.js - إعدادات محرك البحث الشامل ===

// مصادر الخطوط العالمية
const FONT_SOURCES = {
    GOOGLE_FONTS: {
        name: "Google Fonts",
        url: "https://fonts.googleapis.com/css2",
        apiKey: null, // مجاني
        enabled: true
    },
    FONT_SPACE: {
        name: "Font Space",
        url: "https://www.fontspace.com/api/v1",
        apiKey: null,
        enabled: true
    },
    FONT_SQUIRREL: {
        name: "Font Squirrel", 
        url: "https://www.fontsquirrel.com/api/v1",
        apiKey: null,
        enabled: true
    },
    DAFONT: {
        name: "DaFont",
        url: "https://www.dafont.com/api",
        apiKey: null,
        enabled: true
    },
    CREATIVE_FABRICA: {
        name: "Creative Fabrica",
        url: "https://www.creativefabrica.com/api",
        apiKey: null,
        enabled: true
    },
    BEHANCE: {
        name: "Behance",
        url: "https://api.behance.net/v2",
        apiKey: "YOUR_BEHANCE_KEY", // تحتاج تسجيل
        enabled: false
    }
};

// مصادر الصور العالمية
const IMAGE_SOURCES = {
    UNSPLASH: {
        name: "Unsplash",
        url: "https://api.unsplash.com",
        apiKey: "EcPkxorJmoSNo8vdocaEF1BDe-FAxrvXvCXcQeQLdRc",
        enabled: true
    },
    PEXELS: {
        name: "Pexels",
        url: "https://api.pexels.com/v1",
        apiKey: "ZUGnWCtBl0YuCGX6Mv3Ikzyd3qNXpD5Ph33vihraiVtigJmQhNMR3zti",
        enabled: true
    },
    PIXABAY: {
        name: "Pixabay",
        url: "https://pixabay.com/api",
        apiKey: null, // مجاني مع limits
        enabled: true
    },
    FREEPIK: {
        name: "Freepik",
        url: "https://api.freepik.com/v1",
        apiKey: null,
        enabled: true
    },
    FLATICON: {
        name: "Flaticon",
        url: "https://api.flaticon.com/v2",
        apiKey: null,
        enabled: true
    }
};

// إعدادات البحث
const SEARCH_CONFIG = {
    MAX_RESULTS: 100,
    TIMEOUT: 10000, // 10 ثواني
    RETRY_ATTEMPTS: 3,
    CACHE_DURATION: 24 * 60 * 60 * 1000 // 24 ساعة
};

// CORS Proxy للطلبات المحظورة
const CORS_PROXY = "https://cors-anywhere.herokuapp.com/";

// إعدادات التخزين
const STORAGE_CONFIG = {
    FONT_CACHE: "masadir_fonts_cache",
    IMAGE_CACHE: "masadir_images_cache",
    SEARCH_HISTORY: "masadir_search_history"
};

// التصدير للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FONT_SOURCES, IMAGE_SOURCES, SEARCH_CONFIG, CORS_PROXY, STORAGE_CONFIG };
}