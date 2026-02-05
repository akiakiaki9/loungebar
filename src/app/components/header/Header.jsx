'use client';

import { useEffect, useRef, useState } from 'react';
import BookingModal from '../booking/BookingModal';
import './header.css';

const Header = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const loungePhotos = [
        'https://i.pinimg.com/1200x/90/87/f2/9087f2cbd1009a9176e5ba14296757d6.jpg',
        'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    ];

    const currentPhoto = loungePhotos[0];

    // Сброс анимаций при монтировании/размонтировании
    useEffect(() => {
        // Сброс состояний анимаций
        setIsAnimating(false);
        setIsLoaded(false);
        
        // Удаляем классы анимаций если они остались
        if (titleRef.current) {
            titleRef.current.classList.remove('animate-in');
        }
        if (subtitleRef.current) {
            subtitleRef.current.classList.remove('animate-in');
        }

        // Запуск анимаций с небольшой задержкой
        const timer = setTimeout(() => {
            setIsAnimating(true);
            setIsLoaded(true);
            
            // Добавляем классы анимаций после рендера
            setTimeout(() => {
                if (titleRef.current) {
                    titleRef.current.classList.add('animate-in');
                }
                if (subtitleRef.current) {
                    subtitleRef.current.classList.add('animate-in');
                }
            }, 50);
        }, 100);

        // Сброс при размонтировании
        return () => {
            clearTimeout(timer);
            setIsAnimating(false);
            setIsLoaded(false);
            
            // Чистим DOM от классов анимаций
            if (titleRef.current) {
                titleRef.current.classList.remove('animate-in');
            }
            if (subtitleRef.current) {
                subtitleRef.current.classList.remove('animate-in');
            }
        };
    }, []); // Пустой массив зависимостей - только при монтировании

    const handleMenuClick = () => {
        window.location.href = '/menu';
    };

    const openBookingModal = () => {
        setIsBookingOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeBookingModal = () => {
        setIsBookingOpen(false);
        document.body.style.overflow = 'auto';
    };

    return (
        <>
            <header className="hero-section">
                <div className="hero-background">
                    <div className="background-overlay"></div>
                    <img
                        src={currentPhoto}
                        alt="Элегантный интерьер лаунж-бара с барной стойкой и уютной атмосферой"
                        className="hero-bg-image"
                        loading="eager"
                        key={`hero-img-${isLoaded}`} // Добавляем ключ для принудительного перерендера
                        onLoad={() => {
                            console.log('Image loaded, setting isLoaded to true');
                            setIsLoaded(true);
                        }}
                        onError={(e) => {
                            console.error('Image failed to load:', e);
                            setIsLoaded(true); // Все равно показываем контент
                        }}
                    />
                </div>

                <div className="gold-veil"></div>

                <div className="hero-content">
                    <div className="container">
                        <div className="hero-text">
                            {/* Субтитры */}
                            <div 
                                className={`hero-subtitles ${isAnimating ? 'animate-in' : ''}`} 
                                ref={subtitleRef}
                            >
                                <div className="subtitle-wrapper">
                                    <span className="subtitle-line"></span>
                                    <p className="subtitle">Премиум лаунж-бар • С 2012 года</p>
                                    <span className="subtitle-line"></span>
                                </div>
                            </div>

                            {/* Главный заголовок */}
                            <h1 
                                className={`hero-title ${isAnimating ? 'animate-in' : ''}`} 
                                ref={titleRef}
                            >
                                <span className="title-line">
                                    <span className="gold-text">LOUNGE</span>
                                    <span className="ampersand">&</span>
                                    <span>RESTAURANT</span>
                                </span>
                            </h1>

                            {/* Описание - только когда загружено */}
                            {isLoaded && (
                                <div className="hero-description">
                                    <p>
                                        Элитный лаунж-бар с авторской кухней, эксклюзивной кальянной
                                        и изысканными коктейлями. Место для тех, кто ценит качество,
                                        уединение и непревзойденный сервис.
                                    </p>
                                </div>
                            )}

                            {/* Кнопки - только когда загружено */}
                            {isLoaded && (
                                <div className="hero-actions">
                                    <button className="btn btn-primary" onClick={handleMenuClick}>
                                        <span>Смотреть меню</span>
                                        <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 12H19M19 12L12 5M19 12L12 19" 
                                                stroke="currentColor" 
                                                strokeWidth="2" 
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </button>

                                    <button className="btn btn-secondary" onClick={openBookingModal}>
                                        <span>Забронировать стол</span>
                                    </button>
                                </div>
                            )}

                            {/* Особенности - только когда загружено */}
                            {isLoaded && (
                                <div className="hero-features">
                                    <div className="feature">
                                        <div className="feature-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                                <path d="M12 6V12L16 14" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>
                                        <div className="feature-content">
                                            <div className="feature-title">18:00 - 04:00</div>
                                            <div className="feature-subtitle">Часы работы</div>
                                        </div>
                                    </div>

                                    <div className="feature-divider"></div>

                                    <div className="feature">
                                        <div className="feature-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M20.59 13.41L13.42 20.58C12.05 21.95 10.05 21.95 8.68 20.58L3.42 15.32C2.05 13.95 2.05 11.95 3.42 10.58L10.59 3.41C11.96 2.04 13.96 2.04 15.33 3.41L20.59 8.67C21.96 10.04 21.96 12.04 20.59 13.41Z" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                                <path d="M9 12L11 14L15 10" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>
                                        <div className="feature-content">
                                            <div className="feature-title">Премиум</div>
                                            <div className="feature-subtitle">Кальянная</div>
                                        </div>
                                    </div>

                                    <div className="feature-divider"></div>

                                    <div className="feature">
                                        <div className="feature-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                                <path d="M8 14C8 14 9.5 16 12 16C14.5 16 16 14 16 14" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round"
                                                />
                                                <path d="M9 9H9.01" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round"
                                                />
                                                <path d="M15 9H15.01" 
                                                    stroke="currentColor" 
                                                    strokeWidth="2" 
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </div>
                                        <div className="feature-content">
                                            <div className="feature-title">Live Music</div>
                                            <div className="feature-subtitle">Каждый вечер</div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Индикатор скролла - только когда загружено */}
                            {isLoaded && (
                                <div className="scroll-indicator">
                                    <div className="scroll-line"></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
        </>
    );
};

export default Header;