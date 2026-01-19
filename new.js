document.addEventListener('DOMContentLoaded', function() {
    // === КОД БУРГЕРНОГО МЕНЮ ===
    const burgerMenu = document.getElementById('burgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const closeMobileMenu = document.getElementById('closeMobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const body = document.body;

    // Проверяем, существуют ли элементы меню (на случай если меню нет на странице)
    if (burgerMenu && mobileMenu) {
        // Функция открытия мобильного меню
        function openMobileMenu() {
            mobileMenu.classList.add('active');
            mobileMenuOverlay.classList.add('active');
            burgerMenu.classList.add('active');
            body.classList.add('menu-open');
            
            // Блокируем скролл
            document.body.style.overflow = 'hidden';
            
            // Добавляем класс для анимации иконки
            burgerMenu.querySelector('i').style.transform = 'rotate(90deg)';
        }

        // Функция закрытия мобильного меню
        function closeMobileMenuFunc() {
            mobileMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            burgerMenu.classList.remove('active');
            body.classList.remove('menu-open');
            
            // Восстанавливаем скролл
            document.body.style.overflow = '';
            
            // Возвращаем иконку в исходное состояние
            burgerMenu.querySelector('i').style.transform = 'rotate(0deg)';
        }

        // Открытие меню по клику на бургер
        burgerMenu.addEventListener('click', openMobileMenu);

        // Закрытие меню по клику на крестик
        if (closeMobileMenu) {
            closeMobileMenu.addEventListener('click', closeMobileMenuFunc);
        }

        // Закрытие меню по клику на оверлей
        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', closeMobileMenuFunc);
        }

        // Закрытие меню по клику на ссылку
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                
                // Закрываем меню
                closeMobileMenuFunc();
                
                // Добавляем активный класс к ссылке
                mobileNavLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
                
                // Плавная прокрутка к якорю
                setTimeout(() => {
                    if (targetId && targetId.startsWith('#')) {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            const headerHeight = document.querySelector('header').offsetHeight;
                            const targetPosition = targetElement.offsetTop - headerHeight - 10;
                            
                            window.scrollTo({
                                top: targetPosition,
                                behavior: 'smooth'
                            });
                        }
                    }
                }, 300);
            });
        });

        // Закрытие меню при нажатии клавиши Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMobileMenuFunc();
            }
        });

        // Закрытие меню при изменении размера окна на десктоп
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMobileMenuFunc();
            }
        });
    }

    // Плавная прокрутка для десктопной навигации
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 10;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Определяем активный раздел при скролле
    let sections = document.querySelectorAll('section[id]');
    
    function setActiveNavLink() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                // Обновляем активную ссылку в десктопном меню
                document.querySelectorAll('nav a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
                
                // Обновляем активную ссылку в мобильном меню
                document.querySelectorAll('.mobile-nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavLink);
    
    // Инициализация активного состояния при загрузке
    setActiveNavLink();

    // Добавляем тач-события для лучшей работы на мобильных
    if ('ontouchstart' in window) {
        // Добавляем эффект нажатия для мобильных ссылок
        if (mobileNavLinks.length > 0) {
            mobileNavLinks.forEach(link => {
                link.addEventListener('touchstart', function() {
                    this.style.opacity = '0.7';
                });
                
                link.addEventListener('touchend', function() {
                    this.style.opacity = '1';
                });
            });
        }
    }

    // === КОД СЛАЙДЕРА ===
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    
    if (slider && slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;
        
        // Функция для обновления слайдера
        function updateSlider() {
            // Перемещаем слайдер
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Обновляем индикаторы
            indicators.forEach((indicator, index) => {
                if (index === currentSlide) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
            
            // Обновляем активный слайд для анимации
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });
        }
        
        // Переключение на следующий слайд
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }
        
        // Переключение на предыдущий слайд
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        }
        
        // Обработчики событий для стрелок
        if (nextArrow) {
            nextArrow.addEventListener('click', nextSlide);
        }
        
        if (prevArrow) {
            prevArrow.addEventListener('click', prevSlide);
        }
        
        // Обработчики событий для индикаторов
        indicators.forEach(indicator => {
            indicator.addEventListener('click', function() {
                currentSlide = parseInt(this.getAttribute('data-slide'));
                updateSlider();
            });
        });
        
        // Автопереключение слайдов каждые 5 секунд
        let slideInterval = setInterval(nextSlide, 5000);
        
        // Остановка автопереключения при наведении на слайдер
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        // Возобновление автопереключения при уходе мыши
        slider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // Инициализация слайдера
        updateSlider();
    }
});

// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Получаем кнопку
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    // Функция для проверки позиции прокрутки
    function toggleScrollButton() {
        // Если прокрутили больше 300px, показываем кнопку
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('active');
            
            // Добавляем пульсацию только при первом появлении
            if (!scrollTopBtn.classList.contains('pulse')) {
                scrollTopBtn.classList.add('pulse');
                // Убираем пульсацию через 5 секунд
                setTimeout(() => {
                    scrollTopBtn.classList.remove('pulse');
                }, 5000);
            }
        } else {
            scrollTopBtn.classList.remove('active');
            scrollTopBtn.classList.remove('pulse');
        }
    }
    
    // Функция плавной прокрутки наверх
    function scrollToTop() {
        // Современный способ с поддержкой плавной прокрутки
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Альтернативная функция для старых браузеров
    function smoothScrollToTop() {
        const targetPosition = 0;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 500; // миллисекунды
        let start = null;
        
        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        
        // Функция плавности (easing function)
        function easeInOutQuad(t, b, c, d) {
            t /= d/2;
            if (t < 1) return c/2*t*t + b;
            t--;
            return -c/2 * (t*(t-2) - 1) + b;
        }
        
        requestAnimationFrame(animation);
    }
    
    // Обработчик клика по кнопке
    scrollTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Проверяем поддержку smooth scroll
        if ('scrollBehavior' in document.documentElement.style) {
            scrollToTop();
        } else {
            smoothScrollToTop();
        }
        
        // Убираем фокус после клика (для лучшей доступности)
        this.blur();
    });
    
    // Обработчик прокрутки окна
    window.addEventListener('scroll', toggleScrollButton);
    
    // Вызываем функцию при загрузке для начального состояния
    toggleScrollButton();
    
    // Добавляем поддержку клавиатуры
    scrollTopBtn.addEventListener('keydown', function(e) {
        // Enter или Space активируют кнопку
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});