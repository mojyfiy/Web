// === background-manager.js - محرك بحث الصور الشامل ===

class BackgroundManager {
    constructor() {
        this.currentPage = 1;
        this.currentCategory = 'all';
        this.searchQuery = '';
        this.isLoading = false;
        this.hasMore = true;
        this.images = [];
        this.currentPreviewImage = null;
        this.activeSources = this.getActiveSources();
    }

    getActiveSources() {
        // الحصول على المصادر المفعلة من الواجهة
        const sources = [];
        const checkboxes = document.querySelectorAll('input[name="source"]:checked');
        checkboxes.forEach(checkbox => {
            sources.push(checkbox.value);
        });
        return sources.length > 0 ? sources : ['unsplash', 'pexels', 'pixabay'];
    }

    async searchImages(query = '', category = 'all', page = 1) {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.showLoading(true);
        this.searchQuery = query || this.searchQuery;
        this.currentCategory = category || this.currentCategory;
        this.activeSources = this.getActiveSources();

        try {
            const searchTerm = query || this.getCategoryQuery(category);
            const results = await this.searchAllSources(searchTerm, page);
            
            if (page === 1) {
                this.images = [];
            }

            if (results.length === 0) {
                this.hasMore = false;
            } else {
                this.images = [...this.images, ...results];
                this.displayImages(results);
                this.hasMore = results.length >= 12; // افتراض وجود المزيد إذا العدد 12 أو أكثر
            }

            this.currentPage = page;

        } catch (error) {
            console.error('خطأ في البحث:', error);
            this.showError('فشل في البحث. حاول مرة أخرى.');
        } finally {
            this.isLoading = false;
            this.showLoading(false);
            this.updateLoadMoreButton();
        }
    }

    async searchAllSources(query, page) {
        const promises = [];
        
        if (this.activeSources.includes('unsplash')) {
            promises.push(this.searchUnsplash(query, page));
        }
        if (this.activeSources.includes('pexels')) {
            promises.push(this.searchPexels(query, page));
        }
        if (this.activeSources.includes('pixabay')) {
            promises.push(this.searchPixabay(query, page));
        }

        try {
            const results = await Promise.allSettled(promises);
            const successfulResults = results
                .filter(result => result.status === 'fulfilled')
                .map(result => result.value)
                .flat();

            return this.shuffleArray(successfulResults).slice(0, 24); // خلط النتائج وأخذ 24 صورة
        } catch (error) {
            return [];
        }
    }

    async searchUnsplash(query, page) {
        try {
            const url = `https://api.unsplash.com/search/photos?page=${page}&per_page=12&query=${encodeURIComponent(query)}&client_id=${IMAGE_SOURCES.UNSPLASH.apiKey}`;
            const proxyUrl = CORS_PROXY + url;
            
            const response = await fetch(proxyUrl);
            if (!response.ok) throw new Error('Unsplash API error');
            
            const data = await response.json();
            return data.results.map(photo => ({
                id: photo.id,
                url: photo.urls.regular,
                downloadUrl: photo.links.download,
                thumbnail: photo.urls.small,
                title: photo.alt_description || 'صورة',
                photographer: photo.user.name,
                source: 'unsplash',
                width: photo.width,
                height: photo.height
            }));
        } catch (error) {
            console.error('Unsplash search failed:', error);
            return [];
        }
    }

    async searchPexels(query, page) {
        try {
            const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=12&page=${page}`;
            const options = {
                headers: {
                    'Authorization': IMAGE_SOURCES.PEXELS.apiKey
                }
            };

            const response = await fetch(url, options);
            if (!response.ok) throw new Error('Pexels API error');
            
            const data = await response.json();
            return data.photos.map(photo => ({
                id: photo.id,
                url: photo.src.large,
                downloadUrl: photo.src.original,
                thumbnail: photo.src.medium,
                title: photo.alt || 'صورة',
                photographer: photo.photographer,
                source: 'pexels',
                width: photo.width,
                height: photo.height
            }));
        } catch (error) {
            console.error('Pexels search failed:', error);
            return [];
        }
    }

    async searchPixabay(query, page) {
        try {
            // Pixabay doesn't require API key for basic search
            const url = `https://pixabay.com/api/?key=38080138-7a5b6d6c5d8d9c9a7b5f7c5a7&q=${encodeURIComponent(query)}&page=${page}&per_page=12`;
            const proxyUrl = CORS_PROXY + url;
            
            const response = await fetch(proxyUrl);
            if (!response.ok) throw new Error('Pixabay API error');
            
            const data = await response.json();
            return data.hits.map(photo => ({
                id: photo.id,
                url: photo.largeImageURL,
                downloadUrl: photo.largeImageURL,
                thumbnail: photo.previewURL,
                title: photo.tags || 'صورة',
                photographer: photo.user,
                source: 'pixabay',
                width: photo.imageWidth,
                height: photo.imageHeight
            }));
        } catch (error) {
            console.error('Pixabay search failed:', error);
            return [];
        }
    }

    getCategoryQuery(category) {
        const categories = {
            'all': 'beautiful',
            'islamic': 'islamic mosque arabic',
            'nature': 'nature landscape',
            'abstract': 'abstract art',
            'modern': 'modern design',
            'gradient': 'gradient background'
        };
        return categories[category] || 'beautiful';
    }

    displayImages(images) {
        const galleryGrid = document.getElementById('galleryGrid');
        
        if (this.currentPage === 1) {
            galleryGrid.innerHTML = '';
        }

        images.forEach(image => {
            const imageCard = this.createImageCard(image);
            galleryGrid.appendChild(imageCard);
        });
    }

    createImageCard(image) {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.innerHTML = `
            <div class="image-container">
                <img src="${image.thumbnail}" 
                     alt="${image.title}" 
                     class="background-image"
                     loading="lazy"
                     onclick="backgroundManager.previewImage('${image.url}', '${image.title.replace(/'/g, "\\'")}')">
                <div class="image-overlay">
                    <button class="preview-btn" onclick="backgroundManager.previewImage('${image.url}', '${image.title.replace(/'/g, "\\'")}')">
                        👀 معاينة
                    </button>
                </div>
            </div>
            <div class="image-info">
                <div class="image-title">
                    ${this.truncateText(image.title, 50)}
                </div>
                <div class="image-meta">
                    <span>📸 ${image.photographer}</span>
                    <span class="image-source">${image.source}</span>
                </div>
                <div class="image-actions">
                    <button class="like-btn" onclick="backgroundManager.toggleLike('${image.id}')">❤️</button>
                    <button class="download-btn" onclick="backgroundManager.downloadImage('${image.downloadUrl}', '${image.title.replace(/'/g, "\\'")}')">
                        تحميل
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    previewImage(imageUrl, title) {
        this.currentPreviewImage = { imageUrl, title };
        
        const modal = document.getElementById('imagePreviewModal');
        if (!modal) {
            this.createPreviewModal();
            setTimeout(() => this.previewImage(imageUrl, title), 100);
            return;
        }
        
        const previewImage = document.getElementById('previewImage');
        const previewTitle = document.getElementById('previewTitle');
        
        previewImage.src = imageUrl;
        previewTitle.textContent = title;
        modal.style.display = 'flex';
    }

    createPreviewModal() {
        const modalHTML = `
            <div id="imagePreviewModal" class="preview-modal">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 id="previewTitle">معاينة الصورة</h3>
                        <button class="close-modal" onclick="backgroundManager.closePreview()">×</button>
                    </div>
                    <div class="preview-body">
                        <img id="previewImage" src="" alt="معاينة" class="preview-image">
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-secondary" onclick="backgroundManager.closePreview()">إغلاق</button>
                        <button class="btn btn-primary" onclick="backgroundManager.downloadPreviewImage()">⬇️ تحميل الصورة</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    closePreview() {
        const modal = document.getElementById('imagePreviewModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    downloadPreviewImage() {
        if (this.currentPreviewImage) {
            this.downloadImage(this.currentPreviewImage.imageUrl, this.currentPreviewImage.title);
        }
        this.closePreview();
    }

    downloadImage(imageUrl, filename) {
        try {
            // فتح الصورة في نافذة جديدة للتحميل
            window.open(imageUrl, '_blank');
            this.showNotification('تم فتح الصورة في نافذة جديدة - احفظها بالضغط بزر الماوس الأيمن', 'success');
        } catch (error) {
            console.error('خطأ في التحميل:', error);
            this.showNotification('فشل في التحميل', 'error');
        }
    }

    async loadMore() {
        if (this.isLoading || !this.hasMore) return;
        const nextPage = this.currentPage + 1;
        await this.searchImages(this.searchQuery, this.currentCategory, nextPage);
    }

    async filterByCategory(category) {
        this.currentCategory = category;
        this.currentPage = 1;
        this.images = [];
        this.hasMore = true;
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        await this.searchImages('', category, 1);
    }

    toggleLike(imageId) {
        const likeBtn = event.target;
        likeBtn.classList.toggle('liked');
        this.showNotification(likeBtn.classList.contains('liked') ? 'تم الإعجاب بالصورة' : 'تم إلغاء الإعجاب', 'success');
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    truncateText(text, maxLength) {
        if (!text) return 'صورة';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.style.display = show ? 'block' : 'none';
        }
    }

    updateLoadMoreButton() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.disabled = !this.hasMore;
            loadMoreBtn.textContent = this.hasMore ? 'تحميل المزيد من الصور' : 'لا توجد صور أخرى';
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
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
            notification.remove();
        }, 4000);
    }

    showError(message) {
        this.showNotification(message, 'error');
    }
}

// إنشاء instance من مدير الصور
const backgroundManager = new BackgroundManager();