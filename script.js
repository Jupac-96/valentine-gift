// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initParticles();
    initCarousel();
    initPhotoViewer();
    initMusicControl();
    initHeartButton();
    initScrollAnimations();
    initJourneyButton();
});

// 心形粒子效果
function initParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;

    // 创建心形粒子
    for (let i = 0; i < particleCount; i++) {
        createHeartParticle(container);
    }

    // 点击页面时创建额外的心形粒子
    document.addEventListener('click', function(e) {
        if (e.target.tagName !== 'BUTTON' && !e.target.closest('.gallery-item') && !e.target.closest('.photo-viewer')) {
            createClickHearts(e.clientX, e.clientY);
        }
    });
}

// 创建心形粒子
function createHeartParticle(container) {
    const heart = document.createElement('div');
    heart.className = 'particle-heart';
    
    // 随机位置
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    
    // 随机大小
    const size = Math.random() * 20 + 10;
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    
    // 随机颜色
    const colors = ['#ff6b8b', '#ff85a2', '#ff477e', '#ff9a9e', '#fad0c4'];
    heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // 随机透明度
    heart.style.opacity = Math.random() * 0.5 + 0.2;
    
    // 随机动画
    const duration = Math.random() * 10 + 10;
    heart.style.animation = `floatHeart ${duration}s ease-in-out infinite`;
    heart.style.animationDelay = Math.random() * 5 + 's';
    
    // 添加心形样式
    heart.style.position = 'absolute';
    heart.style.transform = 'translate(-50%, -50%) rotate(' + (Math.random() * 360) + 'deg)';
    heart.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1';
    
    container.appendChild(heart);
}

// 点击时创建心形粒子
function createClickHearts(x, y) {
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'click-heart';
        
        // 位置
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        // 大小
        const size = Math.random() * 15 + 10;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';
        
        // 颜色
        const colors = ['#ff6b8b', '#ff85a2', '#ff477e', '#ff9a9e', '#fad0c4'];
        heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // 样式
        heart.style.position = 'fixed';
        heart.style.transform = 'translate(-50%, -50%)';
        heart.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.opacity = '0.8';
        
        // 动画
        const angle = (Math.PI * 2 / particleCount) * i;
        const distance = Math.random() * 100 + 50;
        const translateX = Math.cos(angle) * distance;
        const translateY = Math.sin(angle) * distance;
        
        heart.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(heart);
        
        // 触发动画
        setTimeout(() => {
            heart.style.transform = `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px))`;
            heart.style.opacity = '0';
        }, 10);
        
        // 移除粒子
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 1000);
    }
}

// 添加心形浮动动画
const style = document.createElement('style');
style.textContent = `
    @keyframes floatHeart {
        0%, 100% {
            transform: translate(-50%, -50%) rotate(0deg) scale(1);
        }
        25% {
            transform: translate(calc(-50% + 20px), calc(-50% - 20px)) rotate(90deg) scale(1.1);
        }
        50% {
            transform: translate(-50%, -50%) rotate(180deg) scale(1);
        }
        75% {
            transform: translate(calc(-50% - 20px), calc(-50% + 20px)) rotate(270deg) scale(0.9);
        }
    }
`;
document.head.appendChild(style);

// 照片轮播功能
function initCarousel() {
    const wrapper = document.querySelector('.gallery-wrapper');
    const items = document.querySelectorAll('.gallery-item');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    const navContainer = document.querySelector('.gallery-nav');
    let currentIndex = 0;
    const itemCount = items.length;

    // 创建导航点
    for (let i = 0; i < itemCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
        dot.dataset.index = i;
        dot.addEventListener('click', function() {
            currentIndex = parseInt(this.dataset.index);
            updateCarousel();
        });
        navContainer.appendChild(dot);
    }

    const navDots = document.querySelectorAll('.nav-dot');

    // 上一张
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + itemCount) % itemCount;
        updateCarousel();
    });

    // 下一张
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % itemCount;
        updateCarousel();
    });

    // 更新轮播
    function updateCarousel() {
        wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // 更新导航点
        navDots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // 自动轮播
    setInterval(() => {
        currentIndex = (currentIndex + 1) % itemCount;
        updateCarousel();
    }, 5000);
}

// 照片查看器
function initPhotoViewer() {
    const viewer = document.getElementById('photo-viewer');
    const viewerImg = document.getElementById('viewer-img');
    const viewerCaption = document.getElementById('viewer-caption');
    const closeBtn = document.querySelector('.viewer-close');
    const prevBtn = document.querySelector('.viewer-nav.prev');
    const nextBtn = document.querySelector('.viewer-nav.next');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentIndex = 0;

    // 打开查看器
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentIndex = index;
            openViewer(index);
        });
    });

    // 关闭查看器
    closeBtn.addEventListener('click', closeViewer);
    
    // 点击背景关闭
    viewer.addEventListener('click', function(e) {
        if (e.target === viewer) {
            closeViewer();
        }
    });

    // 上一张
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        updateViewer(currentIndex);
    });

    // 下一张
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateViewer(currentIndex);
    });

    // 键盘控制
    document.addEventListener('keydown', function(e) {
        if (viewer.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeViewer();
            } else if (e.key === 'ArrowLeft') {
                currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
                updateViewer(currentIndex);
            } else if (e.key === 'ArrowRight') {
                currentIndex = (currentIndex + 1) % galleryItems.length;
                updateViewer(currentIndex);
            }
        }
    });

    function openViewer(index) {
        updateViewer(index);
        viewer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeViewer() {
        viewer.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateViewer(index) {
        const item = galleryItems[index];
        const img = item.querySelector('.gallery-img');
        const caption = item.querySelector('.gallery-caption');
        
        viewerImg.src = img.src;
        viewerImg.alt = img.alt;
        viewerCaption.textContent = caption.textContent;
    }
}

// 背景音乐控制
function initMusicControl() {
    const audio = document.getElementById('background-music');
    const musicControl = document.getElementById('music-control');
    const musicIcon = musicControl.querySelector('i');
    let isPlaying = false;

    // 尝试自动播放
    audio.play().catch(err => {
        console.log('自动播放被阻止:', err);
    });

    musicControl.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            musicIcon.className = 'fas fa-music';
        } else {
            audio.play().catch(err => {
                console.log('播放被阻止:', err);
            });
            musicIcon.className = 'fas fa-pause';
        }
        isPlaying = !isPlaying;
    });

    // 监听播放状态
    audio.addEventListener('play', function() {
        isPlaying = true;
        musicIcon.className = 'fas fa-pause';
    });

    audio.addEventListener('pause', function() {
        isPlaying = false;
        musicIcon.className = 'fas fa-music';
    });
}

// 心形按钮交互
function initHeartButton() {
    const heartButton = document.getElementById('love-button');
    const heartIcon = heartButton.querySelector('i');

    heartButton.addEventListener('click', function() {
        // 添加点击动画
        heartButton.style.transform = 'scale(1.2)';
        setTimeout(() => {
            heartButton.style.transform = 'scale(1)';
        }, 300);

        // 改变图标状态
        if (heartIcon.className === 'fas fa-heart') {
            heartIcon.className = 'fas fa-heartbeat';
            heartIcon.style.animation = 'heartbeat 1s ease-in-out';
            setTimeout(() => {
                heartIcon.style.animation = '';
            }, 1000);
        } else {
            heartIcon.className = 'fas fa-heart';
        }

        // 创建心形粒子效果
        const rect = heartButton.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createClickHearts(x, y);
    });
}

// 滚动动画
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.message-item, .gallery-item, .love-declaration');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
        observer.observe(element);
    });
}

// 开始回忆之旅按钮
function initJourneyButton() {
    const journeyButton = document.getElementById('start-journey');
    journeyButton.addEventListener('click', function() {
        const gallerySection = document.getElementById('photo-gallery');
        gallerySection.scrollIntoView({ behavior: 'smooth' });
    });
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 加载屏幕逻辑
    const loadingScreen = document.querySelector('.loading-screen');
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 2000);
    
    // 页面淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 优化图片加载
function optimizeImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // 延迟加载
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        observer.unobserve(img);
                    }
                });
            });
            observer.observe(img);
        }
    });
}

// 错误处理
window.addEventListener('error', function(e) {
    console.error('Error:', e.error);
});

// 性能优化：节流函数
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function() {
        const args = arguments;
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// 响应式调整
window.addEventListener('resize', throttle(function() {
    // 可以在这里添加响应式调整逻辑
}, 200));

// 触摸设备支持
let touchStartY = 0;
let touchEndY = 0;

function handleTouchStart(e) {
    touchStartY = e.changedTouches[0].screenY;
}

function handleTouchEnd(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndY < touchStartY - swipeThreshold) {
        // 向上滑动
        const currentSection = document.querySelector('.section-title.in-view');
        const nextSection = currentSection ? currentSection.parentElement.nextElementSibling : null;
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    } else if (touchEndY > touchStartY + swipeThreshold) {
        // 向下滑动
        const currentSection = document.querySelector('.section-title.in-view');
        const prevSection = currentSection ? currentSection.parentElement.previousElementSibling : null;
        if (prevSection) {
            prevSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

document.addEventListener('touchstart', handleTouchStart, false);
document.addEventListener('touchend', handleTouchEnd, false);

// 鼠标跟随效果
function initMouseFollow() {
    const cursor = document.createElement('div');
    cursor.className = 'mouse-follow';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // 鼠标悬停在链接或按钮上时的效果
    const interactiveElements = document.querySelectorAll('a, button, .gallery-item');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.classList.add('mouse-follow-large');
        });
        element.addEventListener('mouseleave', function() {
            cursor.classList.remove('mouse-follow-large');
        });
    });
}

// 初始化鼠标跟随效果
document.addEventListener('DOMContentLoaded', function() {
    initMouseFollow();
});