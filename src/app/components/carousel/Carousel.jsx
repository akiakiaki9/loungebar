'use client';

import { useState, useEffect, useRef } from 'react';
import './carousel.css';

const InteriorCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const carouselRef = useRef(null);
    const intervalRef = useRef(null);

    const slides = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
            title: 'Главный зал',
            description: 'Просторная зона с барной стойкой из натурального дерева и панорамными окнами'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
            title: 'VIP Ложа',
            description: 'Уединенная зона для особых мероприятий с отдельным обслуживанием'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
            title: 'Барная зона',
            description: 'Элегантная барная стойка с коллекцией премиальных напитков и вин'
        },
        {
            id: 4,
            image: 'https://i.pinimg.com/736x/33/fd/af/33fdaf06d08f1251a389b6fded3caf6d.jpg',
            title: 'Кальянная комната',
            description: 'Специально оборудованная зона для ценителей кальянной культуры'
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80',
            title: 'Летняя терраса',
            description: 'Панорамная терраса с видом на город и отдельной барной зоной'
        }
    ];

    useEffect(() => {
        if (isPlaying) {
            startAutoSlide();
        }
        return () => stopAutoSlide();
    }, [isPlaying]);

    const startAutoSlide = () => {
        stopAutoSlide();
        intervalRef.current = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
    };

    const stopAutoSlide = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    const toggleAutoSlide = () => {
        setIsPlaying(!isPlaying);
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
        if (isPlaying) {
            stopAutoSlide();
            startAutoSlide();
        }
    };

    const nextSlide = () => {
        goToSlide((currentSlide + 1) % slides.length);
    };

    const prevSlide = () => {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    };

    return (
        <section className="interior-carousel section">
            <div className="container">
                <div className="carousel-header">
                    <div className="section-title">
                        <span className="subtitle">Наш интерьер</span>
                        <h2>Атмосфера уюта и роскоши</h2>
                        <p className="section-description">
                            Уникальное пространство, где современный дизайн встречается с традиционной элегантностью
                        </p>
                    </div>

                    <div className="carousel-controls">
                        <button className="control-btn play-pause" onClick={toggleAutoSlide} aria-label={isPlaying ? "Пауза" : "Воспроизвести"}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                {isPlaying ? (
                                    <path d="M8 5V19M16 5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                ) : (
                                    <path d="M8 5V19L19 12L8 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                )}
                            </svg>
                        </button>
                        <button className="control-btn prev" onClick={prevSlide} aria-label="Предыдущий слайд">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                        <button className="control-btn next" onClick={nextSlide} aria-label="Следующий слайд">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="carousel-wrapper">
                    <div
                        className="carousel-track"
                        ref={carouselRef}
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {slides.map((slide) => (
                            <div key={slide.id} className="carousel-slide">
                                <div className="slide-image">
                                    <img 
                                        src={slide.image} 
                                        alt={slide.title}
                                        loading="lazy"
                                    />
                                    <div className="image-overlay"></div>
                                    <div className="slide-number">
                                        <span className="current-number">0{slide.id}</span>
                                        <span className="total-number"> / 0{slides.length}</span>
                                    </div>
                                </div>
                                <div className="slide-content">
                                    <div className="title-wrapper">
                                        <div className="title-line"></div>
                                        <h3 className="slide-title">{slide.title}</h3>
                                    </div>
                                    <p className="slide-description">{slide.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="carousel-navigation">
                    <div className="carousel-dots">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => goToSlide(index)}
                                aria-label={`Перейти к слайду ${index + 1}`}
                            />
                        ))}
                    </div>
                    <div className="slide-counter">
                        <span className="counter-current">0{currentSlide + 1}</span>
                        <span className="counter-separator">/</span>
                        <span className="counter-total">0{slides.length}</span>
                    </div>
                </div>

                <div className="carousel-info">
                    <div className="info-grid">
                        <div className="info-card">
                            <div className="card-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M3 22H21M4 22V3C4 2.44772 4.44772 2 5 2H9C9.55228 2 10 2.44772 10 3V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    <path d="M14 22V3C14 2.44772 14.4477 2 15 2H19C19.5523 2 20 2.44772 20 3V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                    <path d="M2 22H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                            </div>
                            <div className="card-content">
                                <div className="card-number">500 м²</div>
                                <div className="card-label">Общая площадь</div>
                            </div>
                            <div className="card-decoration"></div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M3 9H21M9 21V9M15 21V9M4 21H20C20.5523 21 21 20.5523 21 20V5C21 4.44772 20.5523 4 20 4H4C3.44772 4 3 4.44772 3 5V20C3 20.5523 3.44772 21 4 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                            </div>
                            <div className="card-content">
                                <div className="card-number">5</div>
                                <div className="card-label">Отдельных зон</div>
                            </div>
                            <div className="card-decoration"></div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="card-content">
                                <div className="card-number">Эксклюзив</div>
                                <div className="card-label">Дизайн проект</div>
                            </div>
                            <div className="card-decoration"></div>
                        </div>

                        <div className="info-card">
                            <div className="card-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5"/>
                                    <path d="M15 16L9 12L15 8V16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <div className="card-content">
                                <div className="card-number">Live</div>
                                <div className="card-label">Музыка каждый день</div>
                            </div>
                            <div className="card-decoration"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InteriorCarousel;