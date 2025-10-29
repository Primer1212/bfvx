function scaleContent() {
    const wrapper = document.querySelector('.scale-wrapper');
    
    if (!wrapper) {
        console.warn('Scale wrapper not found');
        return;
    }
    
    const baseWidth = 2600;
    const currentWidth = window.innerWidth;
    
    if (currentWidth > 767 && currentWidth < baseWidth) {
        const scale = currentWidth / baseWidth * 1.3;
        const scaledWidth = baseWidth * scale;
        const leftOffset = (currentWidth - scaledWidth) / 2;
        
        console.log(`Scale: ${scale}, Current: ${currentWidth}, Scaled: ${scaledWidth}, Offset: ${leftOffset}`);
        
        wrapper.style.transform = `scale(${scale})`;
        wrapper.style.transformOrigin = 'top left';
        wrapper.style.width = `${baseWidth}px`;
        wrapper.style.position = 'relative';
        wrapper.style.left = `${leftOffset}px`;
        wrapper.style.marginLeft = '0';
        
        const scaledHeight = wrapper.offsetHeight * scale;
        document.body.style.height = `${scaledHeight}px`;
        
        document.body.style.overflowX = 'hidden';
    } else if (currentWidth <= 767) {
        wrapper.style.transform = 'none';
        wrapper.style.width = '100%';
        wrapper.style.position = 'relative';
        wrapper.style.left = '0';
        wrapper.style.marginLeft = '0';
        document.body.style.height = 'auto';
        document.body.style.overflowX = 'hidden';
    } else {
        wrapper.style.transform = 'none';
        wrapper.style.width = `${baseWidth}px`;
        wrapper.style.position = 'relative';
        wrapper.style.left = '0';
        wrapper.style.marginLeft = '0';
        document.body.style.height = 'auto';
        document.body.style.overflowX = 'hidden';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('js-enabled');
    scaleContent();
});

window.addEventListener('resize', scaleContent);

let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(scaleContent, 100);
});

window.addEventListener('orientationchange', function() {
    setTimeout(scaleContent, 200);
});

window.addEventListener('focus', scaleContent);

let checkCounter = 0;
const intervalCheck = setInterval(function() {
    scaleContent();
    checkCounter++;
    if (checkCounter >= 10) {
        clearInterval(intervalCheck);
    }
}, 500);

document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.catalog-track');
    const cards = document.querySelectorAll('.catalog-card');
    const prevBtn = document.querySelector('.catalog-arrow-prev-bottom');
    const nextBtn = document.querySelector('.catalog-arrow-next-bottom');
    const dots = document.querySelectorAll('.catalog-dot');
    const slider = document.querySelector('.catalog-slider');
    
    if (!track || !cards.length || !prevBtn || !nextBtn || !slider) return;
    
    let currentIndex = 0;
    let cardsPerView = 4;
    const totalCards = cards.length;
    const cardWidth = 325;
    const gap = 20;
    
    function calculateCardsPerView() {
        const containerWidth = slider.offsetWidth;
        if (containerWidth >= 1340) {
            cardsPerView = 4;
        } else if (containerWidth >= 1000) {
            cardsPerView = 3;
        } else if (containerWidth >= 670) {
            cardsPerView = 2;
        } else {
            cardsPerView = 2;
        }
        updateSlider();
    }
    
    function updateSlider() {
        const offset = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;
        
        const totalPages = Math.ceil(totalCards / cardsPerView);
        const currentPage = Math.floor(currentIndex / cardsPerView);
        
        dots.forEach((dot, index) => {
            if (index < totalPages) {
                dot.style.display = 'block';
                dot.classList.toggle('active', index === currentPage);
            } else {
                dot.style.display = 'none';
            }
        });
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex + cardsPerView >= totalCards;
    }
    
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex = Math.max(0, currentIndex - cardsPerView);
            updateSlider();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentIndex + cardsPerView < totalCards) {
            currentIndex = Math.min(totalCards - cardsPerView, currentIndex + cardsPerView);
            updateSlider();
        }
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentIndex = index * cardsPerView;
            if (currentIndex + cardsPerView > totalCards) {
                currentIndex = totalCards - cardsPerView;
            }
            updateSlider();
        });
    });
    
    calculateCardsPerView();
    window.addEventListener('resize', calculateCardsPerView);
});

document.addEventListener('DOMContentLoaded', function() {
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModalBtn = document.getElementById('closeModal');
    const firstCatalogCard = document.getElementById('firstCatalogCard');
    
    if (firstCatalogCard) {
        firstCatalogCard.addEventListener('click', function() {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    closeModalBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const showMoreBtn = document.getElementById('reviewsShowMore');
    const reviewsGlobal1 = document.querySelector('.reviews-global1');
    const secondReview = document.querySelector('.reviews-card-title-card:last-child');
    
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', function() {
            if (secondReview) {
                secondReview.classList.add('show-review');
            }
            
            if (reviewsGlobal1) {
                reviewsGlobal1.classList.add('show-more');
            }
            
            showMoreBtn.style.display = 'none';
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const mapContainer = document.getElementById('mapContainer');
    const mapImage = document.getElementById('mapImage');
    
    if (!mapContainer || !mapImage) return;
    
    let isDragging = false;
    let startX, startY;
    let scrollLeft, scrollTop;
    
    mapImage.style.left = '0px';
    mapImage.style.top = '0px';
    
    mapContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.pageX - mapContainer.offsetLeft;
        startY = e.pageY - mapContainer.offsetTop;
        scrollLeft = parseInt(mapImage.style.left) || 0;
        scrollTop = parseInt(mapImage.style.top) || 0;
    });
    
    mapContainer.addEventListener('mouseleave', function() {
        isDragging = false;
    });
    
    mapContainer.addEventListener('mouseup', function() {
        isDragging = false;
    });
    
    mapContainer.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.pageX - mapContainer.offsetLeft;
        const y = e.pageY - mapContainer.offsetTop;
        const walkX = (x - startX);
        const walkY = (y - startY);
        
        const newLeft = scrollLeft + walkX;
        const newTop = scrollTop + walkY;
        
        const maxLeft = 0;
        const minLeft = mapContainer.offsetWidth - mapImage.offsetWidth;
        const maxTop = 0;
        const minTop = mapContainer.offsetHeight - mapImage.offsetHeight;
        
        mapImage.style.left = Math.min(maxLeft, Math.max(minLeft, newLeft)) + 'px';
        mapImage.style.top = Math.min(maxTop, Math.max(minTop, newTop)) + 'px';
    });
    
    mapContainer.addEventListener('touchstart', function(e) {
        isDragging = true;
        const touch = e.touches[0];
        startX = touch.pageX - mapContainer.offsetLeft;
        startY = touch.pageY - mapContainer.offsetTop;
        scrollLeft = parseInt(mapImage.style.left) || 0;
        scrollTop = parseInt(mapImage.style.top) || 0;
    });
    
    mapContainer.addEventListener('touchend', function() {
        isDragging = false;
    });
    
    mapContainer.addEventListener('touchmove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const touch = e.touches[0];
        const x = touch.pageX - mapContainer.offsetLeft;
        const y = touch.pageY - mapContainer.offsetTop;
        const walkX = (x - startX);
        const walkY = (y - startY);
        
        const newLeft = scrollLeft + walkX;
        const newTop = scrollTop + walkY;
        
        const maxLeft = 0;
        const minLeft = mapContainer.offsetWidth - mapImage.offsetWidth;
        const maxTop = 0;
        const minTop = mapContainer.offsetHeight - mapImage.offsetHeight;
        
        mapImage.style.left = Math.min(maxLeft, Math.max(minLeft, newLeft)) + 'px';
        mapImage.style.top = Math.min(maxTop, Math.max(minTop, newTop)) + 'px';
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
