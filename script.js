<script>
    // Основной класс для функционала сайта
    class WebsiteFunctionality {
        constructor() {
            this.isDarkTheme = false;
            this.init();
        }

        init() {
            this.setupSmoothScroll();
            this.setupScrollAnimations();
            this.setupHoverEffects();
            this.setupContactForm();
            this.setupThemeToggle();
            this.setupMobileNavigation();
            this.loadThemePreference();
        }

        // 1. Плавная прокрутка к секциям
        setupSmoothScroll() {
            const links = document.querySelectorAll('a[href^="#"]');
            
            links.forEach(link => {
                link.addEventListener('click', (e) => {
                    const href = link.getAttribute('href');
                    
                    // Пропускаем ссылки на текущую страницу
                    if (href === '#') return;
                    
                    const targetElement = document.querySelector(href);
                    if (targetElement) {
                        e.preventDefault();
                        
                        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                        const headerOffset = 80;
                        const offsetPosition = targetPosition - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });

                        // Обновляем активный пункт навигации
                        this.updateActiveNavLink(href);
                    }
                });
            });

            // Следим за скроллом для обновления активной секции
            window.addEventListener('scroll', () => {
                this.updateActiveSectionOnScroll();
            });
        }

        updateActiveNavLink(sectionId) {
            const navLinks = document.querySelectorAll('.nav-link, .hero-btn');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === sectionId) {
                    link.classList.add('active');
                }
            });
        }

        updateActiveSectionOnScroll() {
            const sections = document.querySelectorAll('section[id]');
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    this.updateActiveNavLink('#' + sectionId);
                }
            });
        }

        // 2. Анимации появления элементов при скролле
        setupScrollAnimations() {
            const animatedElements = document.querySelectorAll(
                '.benefit-card, .hero-feature, .payment-card, .hero-content, .benefits-title'
            );

            // Устанавливаем начальные стили для анимации
            animatedElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            });

            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        
                        // Добавляем задержку для последовательной анимации
                        let delay = 0;
                        
                        if (element.classList.contains('benefit-card')) {
                            const cards = document.querySelectorAll('.benefit-card');
                            const index = Array.from(cards).indexOf(element);
                            delay = index * 100;
                        } else if (element.classList.contains('hero-feature')) {
                            const features = document.querySelectorAll('.hero-feature');
                            const index = Array.from(features).indexOf(element);
                            delay = index * 150;
                        }

                        setTimeout(() => {
                            element.style.opacity = '1';
                            element.style.transform = 'translateY(0)';
                        }, delay);
                    }
                });
            }, observerOptions);

            animatedElements.forEach(element => {
                observer.observe(element);
            });

            // Анимация для hero-секции при загрузке
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                setTimeout(() => {
                    heroContent.style.opacity = '1';
                    heroContent.style.transform = 'translateY(0)';
                }, 300);
            }
        }

        // 3. Интерактивные hover-эффекты на карточках
        setupHoverEffects() {
            // Эффекты для карточек преимуществ
            const benefitCards = document.querySelectorAll('.benefit-card');
            
            benefitCards.forEach((card, index) => {
                // Устанавливаем кастомные свойства для анимации
                card.style.setProperty('--card-rotation', `${(index - 1) * 2}deg`);
                card.style.transform = 'perspective(1000px) rotateY(var(--card-rotation))';
                card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'perspective(1000px) rotateY(0deg) translateY(-15px) scale(1.05)';
                    card.style.boxShadow = `
                        0 25px 50px rgba(0, 0, 0, 0.15),
                        0 0 0 1px rgba(67, 97, 238, 0.1)
                    `;
                    
                    // Анимация иконки
                    const icon = card.querySelector('.benefit-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1.2) rotate(5deg)';
                        icon.style.filter = 'drop-shadow(0 5px 15px rgba(67, 97, 238, 0.4))';
                    }
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateY(var(--card-rotation)) translateY(0) scale(1)';
                    card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
                    
                    // Возвращаем иконку в исходное состояние
                    const icon = card.querySelector('.benefit-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1) rotate(0deg)';
                        icon.style.filter = 'none';
                    }
                });
            });

            // Эффекты для features в hero-секции
            const heroFeatures = document.querySelectorAll('.hero-feature');
            
            heroFeatures.forEach(feature => {
                feature.style.transition = 'all 0.3s ease';
                
                feature.addEventListener('mouseenter', () => {
                    feature.style.transform = 'translateX(10px) scale(1.05)';
                    feature.style.background = 'linear-gradient(135deg, rgba(67, 97, 238, 0.1), rgba(76, 201, 240, 0.1))';
                    
                    const icon = feature.querySelector('.hero-feature-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1.3)';
                        icon.style.filter = 'brightness(1.2)';
                    }
                });

                feature.addEventListener('mouseleave', () => {
                    feature.style.transform = 'translateX(0) scale(1)';
                    feature.style.background = 'none';
                    
                    const icon = feature.querySelector('.hero-feature-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1)';
                        icon.style.filter = 'none';
                    }
                });
            });

            // Эффекты для кнопок
            const buttons = document.querySelectorAll('.hero-btn, .buy-now-btn, .submit-btn');
            
            buttons.forEach(button => {
                button.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                
                button.addEventListener('mouseenter', (e) => {
                    if (!button.classList.contains('loading')) {
                        button.style.transform = 'translateY(-3px) scale(1.02)';
                        button.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)';
                        
                        // Эффект ряби
                        this.createRippleEffect(e, button);
                    }
                });

                button.addEventListener('mouseleave', () => {
                    if (!button.classList.contains('loading')) {
                        button.style.transform = 'translateY(0) scale(1)';
                        button.style.boxShadow = '';
                    }
                });
            });

            // Эффект параллакса для фона
            this.setupParallaxEffect();
        }

        createRippleEffect(event, element) {
            const ripple = document.createElement('span');
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        }

        setupParallaxEffect() {
            const heroSection = document.querySelector('.hero-section');
            if (!heroSection) return;

            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                heroSection.style.transform = `translateY(${rate}px)`;
            });
        }

        // 4. Валидация контактной формы
        setupContactForm() {
            // Создаем контактную форму если её нет
            this.createContactForm();
            
            const contactForm = document.getElementById('contactForm');
            if (!contactForm) return;

            const inputs = contactForm.querySelectorAll('input, textarea');
            
            // Валидация в реальном времени
            inputs.forEach(input => {
                input.addEventListener('input', () => {
                    this.validateField(input);
                });

                input.addEventListener('blur', () => {
                    this.validateField(input, true);
                });

                input.addEventListener('focus', () => {
                    input.classList.remove('error');
                });
            });

            // Отправка формы
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                if (this.validateForm(contactForm)) {
                    await this.submitContactForm(contactForm);
                }
            });
        }

        createContactForm() {
            if (document.getElementById('contactForm')) return;

            const contactSection = document.createElement('section');
            contactSection.id = 'contact';
            contactSection.className = 'contact-section';
            contactSection.innerHTML = `
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-12 col-lg-8">
                            <div class="contact-card">
                                <h2 class="contact-title">📞 Свяжитесь с нами</h2>
                                <p class="contact-description">
                                    Оставьте заявку и мы свяжемся с вами в течение 15 минут
                                </p>
                                
                                <form id="contactForm" class="contact-form">
                                    <div class="row">
                                        <div class="col-12 col-md-6">
                                            <div class="form-group">
                                                <label for="contactName" class="form-label">Имя *</label>
                                                <input type="text" 
                                                       class="form-control" 
                                                       id="contactName" 
                                                       name="name"
                                                       required
                                                       minlength="2"
                                                       placeholder="Введите ваше имя">
                                                <div class="error-message">Пожалуйста, введите имя (минимум 2 символа)</div>
                                            </div>
                                        </div>
                                        <div class="col-12 col-md-6">
                                            <div class="form-group">
                                                <label for="contactPhone" class="form-label">Телефон *</label>
                                                <input type="tel" 
                                                       class="form-control" 
                                                       id="contactPhone" 
                                                       name="phone"
                                                       required
                                                       placeholder="+7 (999) 123-45-67">
                                                <div class="error-message">Пожалуйста, введите корректный номер телефона</div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="contactEmail" class="form-label">Email</label>
                                        <input type="email" 
                                               class="form-control" 
                                               id="contactEmail" 
                                               name="email"
                                               placeholder="your@email.com">
                                        <div class="error-message">Пожалуйста, введите корректный email</div>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="contactMessage" class="form-label">Сообщение</label>
                                        <textarea class="form-control" 
                                                  id="contactMessage" 
                                                  name="message" 
                                                  rows="4"
                                                  placeholder="Опишите вашу задачу..."></textarea>
                                    </div>
                                    
                                    <button type="submit" class="submit-btn">
                                        <span class="btn-spinner"></span>
                                        <span class="btn-text">
                                            <span>📨</span>
                                            Отправить заявку
                                        </span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Добавляем после секции benefits
            const benefitsSection = document.querySelector('.benefits-section');
            if (benefitsSection) {
                benefitsSection.parentNode.insertBefore(contactSection, benefitsSection.nextSibling);
            } else {
                document.body.appendChild(contactSection);
            }

            this.addContactFormStyles();
        }

        addContactFormStyles() {
            const styles = `
                .contact-section {
                    padding: 5rem 0;
                    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                }
                
                .contact-card {
                    background: white;
                    border-radius: 20px;
                    padding: 3rem;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
                    text-align: center;
                }
                
                .contact-title {
                    font-weight: 700;
                    color: #1a1a2e;
                    margin-bottom: 1rem;
                    font-size: 2rem;
                }
                
                .contact-description {
                    color: #666;
                    margin-bottom: 2rem;
                    font-size: 1.1rem;
                }
                
                .contact-form .form-group {
                    margin-bottom: 1.5rem;
                    text-align: left;
                }
                
                .contact-form .form-label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 600;
                    color: #333;
                    font-size: 1rem;
                }
                
                .contact-form .form-control {
                    width: 100%;
                    padding: 1rem 1.25rem;
                    font-size: 1rem;
                    border: 2px solid #e1e5e9;
                    border-radius: 12px;
                    background: #fff;
                    transition: all 0.3s ease;
                }
                
                .contact-form .form-control:focus {
                    outline: none;
                    border-color: #4361ee;
                    box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
                }
                
                .contact-form .form-control.error {
                    border-color: #e74c3c;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23e74c3c'%3E%3Cpath d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E");
                    background-repeat: no-repeat;
                    background-position: right 1rem center;
                    background-size: 1.5rem;
                    padding-right: 3.5rem;
                }
                
                .contact-form .form-control.success {
                    border-color: #2ecc71;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%232ecc71'%3E%3Cpath d='M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z'/%3E%3C/svg%3E");
                    background-repeat: no-repeat;
                    background-position: right 1rem center;
                    background-size: 1.5rem;
                    padding-right: 3.5rem;
                }
                
                .contact-form .error-message {
                    color: #e74c3c;
                    font-size: 0.875rem;
                    margin-top: 0.5rem;
                    display: none;
                }
                
                .contact-form .form-control.error + .error-message {
                    display: block;
                }
                
                .submit-btn {
                    width: 100%;
                    background: linear-gradient(135deg, #4361ee, #3a0ca3);
                    color: white;
                    border: none;
                    padding: 1.25rem 2rem;
                    border-radius: 12px;
                    font-size: 1.1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    position: relative;
                    overflow: hidden;
                }
                
                .submit-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 30px rgba(67, 97, 238, 0.3);
                }
                
                .submit-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                    transform: none;
                }
                
                .btn-spinner {
                    width: 20px;
                    height: 20px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-radius: 50%;
                    border-top-color: white;
                    animation: spin 1s ease-in-out infinite;
                    display: none;
                }
                
                .submit-btn.loading .btn-spinner {
                    display: inline-block;
                }
                
                .submit-btn.loading .btn-text {
                    display: none;
                }
                
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                /* Темная тема для контактной формы */
                body.dark-theme .contact-section {
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                }
                
                body.dark-theme .contact-card {
                    background: #2d3748;
                    color: #ffffff;
                }
                
                body.dark-theme .contact-title {
                    color: #ffffff;
                }
                
                body.dark-theme .contact-description {
                    color: #cbd5e0;
                }
                
                body.dark-theme .contact-form .form-label {
                    color: #e2e8f0;
                }
                
                body.dark-theme .contact-form .form-control {
                    background: #4a5568;
                    border-color: #718096;
                    color: #ffffff;
                }
                
                body.dark-theme .contact-form .form-control:focus {
                    border-color: #4361ee;
                    background: #4a5568;
                    color: #ffffff;
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        validateField(field, showError = false) {
            const value = field.value.trim();
            let isValid = true;

            // Очищаем предыдущие состояния
            field.classList.remove('error', 'success');

            if (field.required && !value) {
                isValid = false;
            } else if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(value);
            } else if (field.type === 'tel' && value) {
                const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                isValid = phoneRegex.test(value.replace(/\s/g, ''));
            } else if (field.hasAttribute('minlength') && value) {
                isValid = value.length >= parseInt(field.getAttribute('minlength'));
            }

            if (!isValid && (showError || value)) {
                field.classList.add('error');
            } else if (isValid && value) {
                field.classList.add('success');
            }

            return isValid;
        }

        validateForm(form) {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!this.validateField(input, true)) {
                    isValid = false;
                    // Прокрутка к первой ошибке
                    if (isValid) {
                        input.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center' 
                        });
                        input.focus();
                    }
                }
            });

            return isValid;
        }

        async submitContactForm(form) {
            const submitBtn = form.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Показываем загрузку
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            try {
                // Имитация отправки на сервер
                await new Promise((resolve, reject) => {
                    setTimeout(() => {
                        // 10% шанс ошибки для демонстрации
                        if (Math.random() < 0.1) {
                            reject(new Error('Network error'));
                        } else {
                            resolve();
                        }
                    }, 2000);
                });

                this.showNotification('✅ Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.', 'success');
                form.reset();
                
                // Сбрасываем стили валидации
                const inputs = form.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.classList.remove('success', 'error');
                });

            } catch (error) {
                this.showNotification('❌ Ошибка при отправке формы. Пожалуйста, попробуйте еще раз.', 'error');
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        }

        // 5. Переключение темы
        setupThemeToggle() {
            // Создаем кнопку переключения темы
            const themeToggle = document.createElement('button');
            themeToggle.id = 'themeToggle';
            themeToggle.className = 'theme-toggle';
            themeToggle.innerHTML = '🌙';
            themeToggle.title = 'Переключить тему';
            themeToggle.setAttribute('aria-label', 'Переключить тему');

            document.body.appendChild(themeToggle);

            // Обработчик клика
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });

            this.addThemeToggleStyles();
        }

        addThemeToggleStyles() {
            const styles = `
                .theme-toggle {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #4361ee, #3a0ca3);
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    z-index: 1000;
                    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .theme-toggle:hover {
                    transform: scale(1.1) rotate(15deg);
                    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
                }
                
                .theme-toggle:active {
                    transform: scale(0.95);
                }
                
                /* Стили для темной темы */
                body.dark-theme {
                    background: #0f172a;
                    color: #f8fafc;
                }
                
                body.dark-theme .hero-section {
                    background: 
                        linear-gradient(135deg, 
                            rgba(15, 23, 42, 0.95) 0%, 
                            rgba(30, 41, 59, 0.92) 100%),
                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M20,20 L80,20 L80,80 L20,80 Z" fill="none" stroke="%234cc9f0" stroke-width="2" stroke-opacity="0.05"/><circle cx="50" cy="50" r="8" fill="%234361ee" fill-opacity="0.03"/></pattern></defs><rect width="1200" height="800" fill="url(%23circuit)"/></svg>');
                }
                
                body.dark-theme .payment-section {
                    background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
                }
                
                body.dark-theme .payment-card {
                    background: #1e293b;
                    color: #f8fafc;
                }
                
                body.dark-theme .benefits-section {
                    background: #0f172a;
                }
                
                body.dark-theme .benefit-card {
                    background: #1e293b;
                    color: #f8fafc;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                }
                
                body.dark-theme .form-control {
                    background: #334155;
                    border-color: #475569;
                    color: #f8fafc;
                }
                
                body.dark-theme .form-control:focus {
                    border-color: #4361ee;
                    background: #334155;
                    color: #f8fafc;
                }
                
                body.dark-theme .form-label {
                    color: #e2e8f0;
                }
                
                body.dark-theme .test-info {
                    background: #1e293b;
                    border-color: #334155;
                    color: #cbd5e0;
                }
                
                @media (max-width: 768px) {
                    .theme-toggle {
                        bottom: 20px;
                        right: 20px;
                        width: 50px;
                        height: 50px;
                        font-size: 1.2rem;
                    }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }

        loadThemePreference() {
            const savedTheme = localStorage.getItem('theme');
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                this.enableDarkTheme();
            }
        }

        toggleTheme() {
            this.isDarkTheme = !this.isDarkTheme;
            
            if (this.isDarkTheme) {
                this.enableDarkTheme();
            } else {
                this.disableDarkTheme();
            }
        }

        enableDarkTheme() {
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
            
            const themeToggle = document.querySelector('.theme-toggle');
            if (themeToggle) {
                themeToggle.innerHTML = '☀️';
            }
            
            this.isDarkTheme = true;
        }

        disableDarkTheme() {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
            
            const themeToggle = document.querySelector('.theme-toggle');
            if (themeToggle) {
                themeToggle.innerHTML = '🌙';
            }
            
            this.isDarkTheme = false;
        }

        // Мобильная навигация
        setupMobileNavigation() {
            // Создаем мобильное меню если есть навигация
            this.createMobileMenu();
        }

        createMobileMenu() {
            // Эта функция может быть расширена при наличии навигационного меню
        }

        // Вспомогательные методы
        showNotification(message, type = 'info') {
            // Удаляем предыдущие уведомления
            const existingNotification = document.getElementById('globalNotification');
            if (existingNotification) {
                existingNotification.remove();
            }

            const notification = document.createElement('div');
            notification.id = 'globalNotification';
            notification.className = `global-notification ${type}`;
            notification.innerHTML = `
                <div class="notification-content">
                    <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
                    <span class="notification-message">${message}</span>
                    <button class="notification-close">×</button>
                </div>
            `;

            document.body.appendChild(notification);

            // Анимация появления
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);

            // Закрытие по клику
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                this.hideNotification(notification);
            });

            // Автоматическое закрытие
            setTimeout(() => {
                this.hideNotification(notification);
            }, 5000);

            this.addNotificationStyles();
        }

        hideNotification(notification) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }

        addNotificationStyles() {
            if (document.getElementById('notification-styles')) return;

            const styles = `
                .global-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    border-radius: 12px;
                    padding: 1rem;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    max-width: 400px;
                    border-left: 4px solid #4361ee;
                }
                
                .global-notification.success {
                    border-left-color: #2ecc71;
                }
                
                .global-notification.error {
                    border-left-color: #e74c3c;
                }
                
                .global-notification.show {
                    transform: translateX(0);
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                }
                
                .notification-icon {
                    font-size: 1.2rem;
                    flex-shrink: 0;
                }
                
                .notification-message {
                    flex: 1;
                    font-weight: 500;
                    color: #333;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #666;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .notification-close:hover {
                    color: #333;
                }
                
                /* Темная тема для уведомлений */
                body.dark-theme .global-notification {
                    background: #334155;
                    color: #f8fafc;
                }
                
                body.dark-theme .notification-message {
                    color: #f8fafc;
                }
                
                body.dark-theme .notification-close {
                    color: #cbd5e0;
                }
                
                body.dark-theme .notification-close:hover {
                    color: #f8fafc;
                }
                
                @media (max-width: 768px) {
                    .global-notification {
                        top: 10px;
                        right: 10px;
                        left: 10px;
                        max-width: none;
                    }
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.id = 'notification-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
    }

    // Инициализация при загрузке страницы
    document.addEventListener('DOMContentLoaded', function() {
        // Инициализируем основной функционал
        window.websiteFunctionality = new WebsiteFunctionality();
        
        // Добавляем глобальные стили для анимаций
        const globalStyles = `
            .smooth-scroll {
                scroll-behavior: smooth;
            }
            
            @media (prefers-reduced-motion: reduce) {
                * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                    scroll-behavior: auto !important;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = globalStyles;
        document.head.appendChild(styleSheet);
        
        console.log('🚀 Website functionality initialized!');
    });

    // Обработчик изменения темы системы
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme') && window.websiteFunctionality) {
            if (e.matches) {
                window.websiteFunctionality.enableDarkTheme();
            } else {
                window.websiteFunctionality.disableDarkTheme();
            }
        }
    });
</script>