'use client';

import { useState, useRef } from 'react';
import './contacts.css';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';

const ContactsPage = () => {
    const [activeRoom, setActiveRoom] = useState(0);
    const formRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '20:00',
        guests: '2',
        room: 'none',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const rooms = [
        {
            id: 1,
            name: 'Главный зал',
            capacity: 'до 50 гостей',
            description: 'Просторный зал с центральной барной стойкой, зоной для танцев и панорамными окнами. Идеально подходит для вечеринок и больших компаний.',
            features: ['Барная стойка', 'Живая музыка', 'Танцпол', 'Панорамные окны'],
            price: 'от 50 000 ₽',
            image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 2,
            name: 'VIP Ложа',
            capacity: 'до 15 гостей',
            description: 'Уединенная зона с отдельным входом, персональным официантом и кальянным столом. Для приватных вечеринок и бизнес-встреч.',
            features: ['Отдельный вход', 'Персональный официант', 'Кальянный стол', 'Зона курения'],
            price: 'от 30 000 ₽',
            image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 3,
            name: 'Кальянная комната',
            capacity: 'до 25 гостей',
            description: 'Специально оборудованное помещение с профессиональной вентиляцией и широким выбором премиального табака.',
            features: ['Профессиональная вентиляция', 'Широкий выбор табака', 'Удобные диваны', 'Отдельная барная стойка'],
            price: 'от 20 000 ₽',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            id: 4,
            name: 'Летняя терраса',
            capacity: 'до 30 гостей',
            description: 'Терраса с панорамным видом на город работает в теплый сезон. Отдельный бар и уютная атмосфера.',
            features: ['Панорамный вид', 'Открытое небо', 'Отдельный бар', 'Курительная зона'],
            price: 'от 40 000 ₽',
            image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    const currentRoom = rooms[activeRoom];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            console.log('Form submitted:', formData);
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert('Заявка отправлена! Мы свяжемся с вами в течение 15 минут.');
            setFormData({
                name: '',
                phone: '',
                date: '',
                time: '20:00',
                guests: '2',
                room: 'none',
                message: ''
            });
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Произошла ошибка при отправке. Пожалуйста, попробуйте еще раз.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const openYandexTaxi = () => {
        const address = encodeURIComponent('Москва, Тверская ул., 25');
        window.open(`https://3.redirect.appmetrica.yandex.com/route?end-lat=55.761590&end-lon=37.609423&end-text=${address}`, '_blank');
    };

    const openYandexMaps = () => {
        const address = encodeURIComponent('Москва, Тверская ул., 25');
        window.open(`https://yandex.ru/maps/?pt=37.609423,55.761590&z=17&l=map&text=${address}`, '_blank');
    };

    const scrollToBooking = () => {
        document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToRooms = () => {
        document.getElementById('rooms-section').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div>
            <Navbar />
            <main className="contacts-page">
                {/* Герой секция */}
                <section className="contacts-hero">
                    <div className="hero-overlay"></div>
                    <div className="container">
                        <div className="hero-content">
                            <div className="hero-breadcrumb">
                                <a href="/" className="breadcrumb-link">Главная</a>
                                <span className="breadcrumb-separator">/</span>
                                <span className="breadcrumb-current">Контакты & Бронирование</span>
                            </div>

                            <h1 className="hero-title">
                                Контакты & <span className="gold-text">Бронирование</span>
                            </h1>

                            <p className="hero-description">
                                Свяжитесь с нами для бронирования столика или организации мероприятия.
                                Мы поможем выбрать идеальный зал и составим индивидуальное меню.
                            </p>

                            <div className="hero-actions">
                                <button className="btn btn-primary" onClick={scrollToBooking}>
                                    <span>Забронировать стол</span>
                                    <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16 13H13V16C13 16.55 12.55 17 12 17C11.45 17 11 16.55 11 16V13H8C7.45 13 7 12.55 7 12C7 11.45 7.45 11 8 11H11V8C11 7.45 11.45 7 12 7C12.55 7 13 7.45 13 8V11H16C16.55 11 17 11.45 17 12C17 12.55 16.55 13 16 13Z" fill="currentColor" />
                                    </svg>
                                </button>

                                <button className="btn btn-secondary" onClick={scrollToRooms}>
                                    <span>Наши залы</span>
                                    <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M20 7H4V5H20V7ZM22 9V19C22 20.1 21.1 21 20 21H4C2.9 21 2 20.1 2 19V9C2 7.9 2.9 7 4 7H20C21.1 7 22 7.9 22 9ZM15 11H9C8.45 11 8 11.45 8 12V17C8 17.55 8.45 18 9 18H15C15.55 18 16 17.55 16 17V12C16 11.45 15.55 11 15 11Z" fill="currentColor" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Контактная информация */}
                <section className="contact-info-section">
                    <div className="container">
                        <div className="contact-grid">
                            {/* Карточка контактов */}
                            <div className="contact-card">
                                <div className="card-header">
                                    <h2 className="card-title">Контактная информация</h2>
                                    <div className="card-rating">
                                        <span className="rating-stars">★★★★★</span>
                                        <span className="rating-value">4.9</span>
                                        <span className="rating-reviews">(247 отзывов)</span>
                                    </div>
                                </div>

                                <div className="contact-details">
                                    <div className="contact-item">
                                        <div className="contact-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" strokeWidth="1.5" />
                                                <path d="M12 11.5C13.3807 11.5 14.5 10.3807 14.5 9C14.5 7.61929 13.3807 6.5 12 6.5C10.6193 6.5 9.5 7.61929 9.5 9C9.5 10.3807 10.6193 11.5 12 11.5Z" stroke="currentColor" strokeWidth="1.5" />
                                            </svg>
                                        </div>
                                        <div className="contact-text">
                                            <div className="contact-label">Адрес</div>
                                            <div className="contact-value">Москва, Тверская ул., 25</div>
                                            <div className="contact-subtext">Вход со стороны Тверской улицы</div>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.93 8.58 10.52 10.83C12.11 13.08 14.41 14.88 17.08 16.02C17.62 16.24 18 16.78 18 17.37V20.37C18 20.92 17.55 21.37 17 21.37C14.24 21.37 11.55 20.72 9.17 19.48" stroke="currentColor" strokeWidth="1.5" />
                                            </svg>
                                        </div>
                                        <div className="contact-text">
                                            <div className="contact-label">Телефон</div>
                                            <a href="tel:+74957654321" className="contact-value link">+7 (495) 765-43-21</a>
                                            <div className="contact-subtext">Для бронирования и вопросов</div>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" />
                                                <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" />
                                            </svg>
                                        </div>
                                        <div className="contact-text">
                                            <div className="contact-label">Метро</div>
                                            <div className="contact-value">Тверская, Пушкинская, Чеховская</div>
                                            <div className="contact-subtext">5 минут пешком от любой станции</div>
                                        </div>
                                    </div>

                                    <div className="contact-item">
                                        <div className="contact-icon">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" />
                                                <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        </div>
                                        <div className="contact-text">
                                            <div className="contact-label">Часы работы</div>
                                            <div className="contact-value">
                                                <div>ВС-ЧТ: 18:00 - 02:00</div>
                                                <div>ПТ-СБ: 18:00 - 04:00</div>
                                            </div>
                                            <div className="contact-subtext">Без выходных</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="contact-actions">
                                    <button className="btn btn-secondary" onClick={openYandexMaps}>
                                        <span>Открыть в картах</span>
                                        <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </button>

                                    <button className="btn btn-primary" onClick={openYandexTaxi}>
                                        <span>Заказать такси</span>
                                        <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M16 3H8C5.79086 3 4 4.79086 4 7V17C4 19.2091 5.79086 21 8 21H16C18.2091 21 20 19.2091 20 17V7C20 4.79086 18.2091 3 16 3Z" stroke="currentColor" strokeWidth="2" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Карта */}
                            <div className="map-container">
                                <div className="map-frame">
                                    {/* Заглушка для карты - можно подключить Яндекс.Карты API */}
                                    <div className="map-placeholder">
                                        <div className="map-marker">
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" fill="#D4AF37" />
                                                <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="#0C1A1A" />
                                            </svg>
                                        </div>
                                        <div className="map-coordinates">
                                            <div className="coord-item">
                                                <span className="coord-label">Широта:</span>
                                                <span className="coord-value">55.761590</span>
                                            </div>
                                            <div className="coord-item">
                                                <span className="coord-label">Долгота:</span>
                                                <span className="coord-value">37.609423</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="map-info">
                                    <h3 className="map-title">Как добраться</h3>
                                    <ul className="map-instructions">
                                        <li>
                                            <strong>Метро:</strong> ст. Тверская, выход к Тверской улице
                                        </li>
                                        <li>
                                            <strong>Парковка:</strong> ТЦ «Тверской пассаж» (бесплатно для гостей)
                                        </li>
                                        <li>
                                            <strong>Такси:</strong> Яндекс.Такси, Uber, Ситимобил
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Наши залы */}
                <section id="rooms-section" className="rooms-section">
                    <div className="container">
                        <div className="section-header">
                            <span className="section-subtitle">Наши залы</span>
                            <h2 className="section-title">Выберите атмосферу</h2>
                            <p className="section-description">
                                Каждый зал имеет уникальный дизайн и предназначение.
                                Мы создали разные пространства для любых мероприятий.
                            </p>
                        </div>

                        <div className="rooms-navigation">
                            {rooms.map((room, index) => (
                                <button
                                    key={room.id}
                                    className={`room-tab ${index === activeRoom ? 'active' : ''}`}
                                    onClick={() => setActiveRoom(index)}
                                >
                                    <span className="room-tab-number">0{index + 1}</span>
                                    <div className="room-tab-content">
                                        <h3 className="room-tab-name">{room.name}</h3>
                                        <span className="room-tab-capacity">{room.capacity}</span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="room-details">
                            <div className="room-image-container">
                                <div className="room-image">
                                    <img src={currentRoom.image} alt={currentRoom.name} />
                                    <div className="room-image-overlay"></div>
                                    <div className="room-badge">
                                        <span className="badge-text">Премиум</span>
                                    </div>
                                    <div className="room-price">{currentRoom.price}</div>
                                </div>
                            </div>

                            <div className="room-content">
                                <div className="room-header">
                                    <h2 className="room-title">{currentRoom.name}</h2>
                                    <span className="room-capacity">{currentRoom.capacity}</span>
                                </div>

                                <p className="room-description">{currentRoom.description}</p>

                                <div className="room-features">
                                    <h4 className="features-title">Особенности зала</h4>
                                    <div className="features-grid">
                                        {currentRoom.features.map((feature, index) => (
                                            <div key={index} className="feature-item">
                                                <svg className="feature-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                                                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <span className="feature-text">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="room-booking">
                                    <h4 className="booking-title">Забронировать этот зал</h4>
                                    <p className="booking-description">
                                        Минимальная сумма заказа {currentRoom.price}.
                                        Включена услуга официанта, музыкальное оборудование и декорации.
                                    </p>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => {
                                            setFormData(prev => ({ ...prev, room: currentRoom.name }));
                                            scrollToBooking();
                                        }}
                                    >
                                        <span>Забронировать {currentRoom.name}</span>
                                        <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Форма бронирования */}
                <section id="booking-section" className="booking-section">
                    <div className="container">
                        <div className="section-header">
                            <span className="section-subtitle">Бронирование</span>
                            <h2 className="section-title">Забронировать стол</h2>
                            <p className="section-description">
                                Оставьте заявку и мы перезвоним для подтверждения брони в течение 15 минут.
                            </p>
                        </div>

                        <div className="booking-form-wrapper">
                            <form ref={formRef} onSubmit={handleSubmit} className="booking-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="name" className="form-label">Имя</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="Ваше имя"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="phone" className="form-label">Телефон</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="+7 (___) ___-__-__"
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="date" className="form-label">Дата</label>
                                        <input
                                            type="date"
                                            id="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="time" className="form-label">Время</label>
                                        <select
                                            id="time"
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            required
                                            className="form-select"
                                        >
                                            <option value="18:00">18:00</option>
                                            <option value="19:00">19:00</option>
                                            <option value="20:00">20:00</option>
                                            <option value="21:00">21:00</option>
                                            <option value="22:00">22:00</option>
                                            <option value="23:00">23:00</option>
                                            <option value="00:00">00:00</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="guests" className="form-label">Гостей</label>
                                        <select
                                            id="guests"
                                            name="guests"
                                            value={formData.guests}
                                            onChange={handleChange}
                                            required
                                            className="form-select"
                                        >
                                            <option value="1">1 гость</option>
                                            <option value="2">2 гостя</option>
                                            <option value="3">3 гостя</option>
                                            <option value="4">4 гостя</option>
                                            <option value="5">5 гостей</option>
                                            <option value="6">6 гостей</option>
                                            <option value="7">7 гостей</option>
                                            <option value="8">8 гостей</option>
                                            <option value="9">9 гостей</option>
                                            <option value="10">10 гостей</option>
                                            <option value="more">Более 10</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="room" className="form-label">Предпочтительный зал</label>
                                    <select
                                        id="room"
                                        name="room"
                                        value={formData.room}
                                        onChange={handleChange}
                                        className="form-select"
                                    >
                                        <option value="none">Не важно</option>
                                        {rooms.map(room => (
                                            <option key={room.id} value={room.name}>{room.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">Комментарий</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-textarea"
                                        placeholder="Особые пожелания, повод мероприятия, аллергии и т.д."
                                        rows="4"
                                    />
                                </div>

                                <div className="form-actions">
                                    <button 
                                        type="submit" 
                                        className="btn btn-primary form-submit"
                                        disabled={isSubmitting}
                                    >
                                        <span>{isSubmitting ? 'Отправка...' : 'Отправить заявку'}</span>
                                        {!isSubmitting && (
                                            <svg className="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                        {isSubmitting && (
                                            <div className="loading-spinner"></div>
                                        )}
                                    </button>

                                    <p className="form-note">
                                        Нажимая кнопку, вы соглашаетесь с
                                        <a href="#" className="form-link"> политикой конфиденциальности</a>
                                    </p>
                                </div>
                            </form>

                            <div className="booking-info">
                                <h3 className="info-title">Почему выбирают нас</h3>

                                <div className="info-items">
                                    <div className="info-item">
                                        <div className="info-icon">⏱️</div>
                                        <div className="info-content">
                                            <h4 className="info-item-title">Быстрое подтверждение</h4>
                                            <p className="info-item-text">Подтверждаем бронь в течение 15 минут</p>
                                        </div>
                                    </div>

                                    <div className="info-item">
                                        <div className="info-icon">🎁</div>
                                        <div className="info-content">
                                            <h4 className="info-item-title">Подарок на десерт</h4>
                                            <p className="info-item-text">При бронировании через сайт</p>
                                        </div>
                                    </div>

                                    <div className="info-item">
                                        <div className="info-icon">🔄</div>
                                        <div className="info-content">
                                            <h4 className="info-item-title">Бесплатная отмена</h4>
                                            <p className="info-item-text">Отмена за 24 часа без штрафа</p>
                                        </div>
                                    </div>

                                    <div className="info-item">
                                        <div className="info-icon">👑</div>
                                        <div className="info-content">
                                            <h4 className="info-item-title">VIP сервис</h4>
                                            <p className="info-item-text">Персональный менеджер для гостей</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="info-contacts">
                                    <h4 className="contacts-title">Альтернативные способы</h4>
                                    <div className="contact-methods">
                                        <a href="tel:+74957654321" className="contact-method">
                                            <svg className="method-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.93 8.58 10.52 10.83C12.11 13.08 14.41 14.88 17.08 16.02C17.62 16.24 18 16.78 18 17.37V20.37C18 20.92 17.55 21.37 17 21.37C14.24 21.37 11.55 20.72 9.17 19.48" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            <span className="method-text">+7 (495) 765-43-21</span>
                                        </a>

                                        <a href="mailto:reservation@emerald-lounge.ru" className="contact-method">
                                            <svg className="method-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" />
                                                <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" />
                                            </svg>
                                            <span className="method-text">reservation@emerald-lounge.ru</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="faq-section">
                    <div className="container">
                        <div className="section-header">
                            <span className="section-subtitle">FAQ</span>
                            <h2 className="section-title">Частые вопросы</h2>
                            <p className="section-description">
                                Ответы на самые популярные вопросы о бронировании и посещении.
                            </p>
                        </div>

                        <div className="faq-grid">
                            <div className="faq-item">
                                <h3 className="faq-question">Можно ли прийти без брони?</h3>
                                <p className="faq-answer">
                                    Да, но мы рекомендуем бронировать столик заранее, особенно в пятницу
                                    и субботу. Без брони мы не гарантируем наличие свободных мест.
                                </p>
                            </div>

                            <div className="faq-item">
                                <h3 className="faq-question">Есть ли дресс-код?</h3>
                                <p className="faq-answer">
                                    Мы придерживаемся smart casual стиля. Спортивная одежда, шлепанцы
                                    и головные уборы не приветствуются.
                                </p>
                            </div>

                            <div className="faq-item">
                                <h3 className="faq-question">Можно ли с детьми?</h3>
                                <p className="faq-answer">
                                    До 20:00 мы рады видеть семьи с детьми. После 20:00 вход лицам
                                    младше 18 лет запрещен.
                                </p>
                            </div>

                            <div className="faq-item">
                                <h3 className="faq-question">Есть ли вегетарианские блюда?</h3>
                                <p className="faq-answer">
                                    Да, в нашем меню есть специальный вегетарианский раздел.
                                    Также можем адаптировать любое блюдо под ваши предпочтения.
                                </p>
                            </div>

                            <div className="faq-item">
                                <h3 className="faq-question">Можно ли оплатить картой?</h3>
                                <p className="faq-answer">
                                    Да, мы принимаем все виды карт: Visa, Mastercard, МИР,
                                    а также Apple Pay и Google Pay.
                                </p>
                            </div>

                            <div className="faq-item">
                                <h3 className="faq-question">Есть ли парковка?</h3>
                                <p className="faq-answer">
                                    Да, для гостей предоставляется бесплатная парковка
                                    в ТЦ «Тверской пассаж». Нужно сказать администратору
                                    номер машины при входе.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default ContactsPage;