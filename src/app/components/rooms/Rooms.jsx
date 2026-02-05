'use client';

import { useState, useEffect } from 'react';
import './rooms.css';

const RoomsPreview = () => {
    const [activeRoom, setActiveRoom] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const rooms = [
        {
            id: 1,
            name: 'Главный зал',
            capacity: 'до 50 гостей',
            features: ['Центральная барная стойка', 'Живая музыка сценой', 'Панорамные виды'],
            image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            description: 'Просторный зал с центральной барной стойкой, танцполом и панорамным остеклением. Идеален для крупных мероприятий и вечеринок.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 22H21M4 22V3C4 2.44772 4.44772 2 5 2H9C9.55228 2 10 2.44772 10 3V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M14 22V3C14 2.44772 14.4477 2 15 2H19C19.5523 2 20 2.44772 20 3V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M2 22H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            )
        },
        {
            id: 2,
            name: 'VIP Ложа',
            capacity: 'до 15 гостей',
            features: ['Приватный вход', 'Персональный официант', 'Кальянный сервис'],
            image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            description: 'Уединенная зона с отдельным входом и повышенным уровнем комфорта. Подходит для деловых встреч и приватных вечеринок.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M19 21V5C19 4.46957 18.7893 3.96086 18.4142 3.58579C18.0391 3.21071 17.5304 3 17 3H7C6.46957 3 5.96086 3.21071 5.58579 3.58579C5.21071 3.96086 5 4.46957 5 5V21M19 21L21 21M19 21H14M5 21L3 21M5 21H10M9 7H10M9 11H10M14 7H15M14 11H15M10 21V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V21M10 21H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            )
        },
        {
            id: 3,
            name: 'Кальянная зона',
            capacity: 'до 25 гостей',
            features: ['Профессиональная вентиляция', 'Широкий выбор табака', 'Эргономичные диваны'],
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            description: 'Специально оборудованное пространство с профессиональной вытяжкой и уютной атмосферой для ценителей кальянной культуры.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M15 8C15 8 14 10 12 10C10 10 9 8 9 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M9 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
            )
        },
        {
            id: 4,
            name: 'Летняя терраса',
            capacity: 'до 30 гостей',
            features: ['Панорамный вид на город', 'Открытое небо', 'Сезонный бар'],
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            description: 'Просторная терраса с панорамным видом на городской пейзаж. Работает в теплый сезон с отдельным барным обслуживанием.',
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2V6M12 18V22M4 12H2M6 4L4 6M18 4L20 6M22 12H20M17.65 17.65L16.24 16.24M6.35 17.65L7.76 16.24M17.65 6.35L16.24 7.76M6.35 6.35L7.76 7.76M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            )
        }
    ];

    const currentRoom = rooms[activeRoom];

    const handleRoomChange = (index) => {
        if (activeRoom === index || isTransitioning) return;
        
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveRoom(index);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 300);
        }, 300);
    };

    useEffect(() => {
        const handleResize = () => {
            // Добавляем адаптивное поведение при ресайзе
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section className="rooms-preview section">
            <div className="container">
                <div className="section-title">
                    <span className="subtitle">Наши залы</span>
                    <h2>Выберите атмосферу</h2>
                    <p className="section-description">
                        Каждый зал имеет уникальный дизайн и предназначение.
                        Мы создали разные пространства для любых мероприятий и настроений.
                    </p>
                </div>

                <div className="rooms-content">
                    <div className="rooms-nav">
                        {rooms.map((room, index) => (
                            <button
                                key={room.id}
                                className={`room-tab ${index === activeRoom ? 'active' : ''}`}
                                onClick={() => handleRoomChange(index)}
                            >
                                <div className="room-tab-icon">
                                    {room.icon}
                                </div>
                                <div className="room-tab-content">
                                    <span className="room-tab-number">0{index + 1}</span>
                                    <h3 className="room-tab-name">{room.name}</h3>
                                    <span className="room-tab-capacity">{room.capacity}</span>
                                </div>
                                <div className="room-tab-arrow">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className={`room-details ${!isTransitioning ? 'visible' : ''}`}>
                        <div className="room-image">
                            <img 
                                src={currentRoom.image} 
                                alt={currentRoom.name}
                                className={!isTransitioning ? 'loaded' : ''}
                            />
                            <div className="room-image-overlay"></div>
                            <div className="room-badges">
                                <div className="room-badge premium">
                                    <span className="badge-text">Премиум</span>
                                </div>
                                <div className="room-badge capacity">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                                        <path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2"/>
                                        <path d="M20 20C20 18.3431 18.6569 17 17 17H7C5.34315 17 4 18.3431 4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                    <span className="badge-text">{currentRoom.capacity}</span>
                                </div>
                            </div>
                        </div>

                        <div className="room-info">
                            <div className="room-header">
                                <div>
                                    <h2 className="room-title">{currentRoom.name}</h2>
                                    <div className="room-subtitle">{currentRoom.description}</div>
                                </div>
                                <div className="room-meta">
                                    <span className="room-id">ID: {currentRoom.id.toString().padStart(2, '0')}</span>
                                </div>
                            </div>

                            <div className="room-features">
                                <h4 className="features-title">
                                    <svg className="title-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
                                        <path d="M3 12H5M19 12H21M12 3V5M12 19V21M5.63599 5.63599L7.04999 7.04999M16.95 16.95L18.364 18.364M18.364 5.63599L16.95 7.04999M7.04999 16.95L5.63599 18.364" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                    <span>Особенности зала</span>
                                </h4>
                                <div className="features-grid">
                                    {currentRoom.features.map((feature, index) => (
                                        <div key={index} className="feature-card">
                                            <div className="feature-icon">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                            <span className="feature-text">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="room-actions">
                                <button className="btn btn-primary">
                                    <span>Забронировать</span>
                                    <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>

                                <button className="btn btn-secondary">
                                    <span>Посмотреть 3D тур</span>
                                    <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rooms-cta">
                    <div className="cta-decoration">
                        <div className="decoration-line"></div>
                        <div className="decoration-diamond"></div>
                        <div className="decoration-line"></div>
                    </div>
                    <div className="cta-content">
                        <h3 className="cta-title">Планируете мероприятие?</h3>
                        <p className="cta-description">
                            Организуем свадьбы, корпоративы, дни рождения и другие события.
                            Индивидуальный подход и полное сопровождение.
                        </p>
                    </div>
                    <button className="btn btn-gold cta-btn">
                        <span>Обсудить мероприятие</span>
                        <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9M16 8L21 3M21 3H16M21 3V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default RoomsPreview;