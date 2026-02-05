'use client';

import { useState, useRef } from 'react';
import './contacts.css';

const Contacts = () => {
    const formRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        guests: '2',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            console.log('Form submitted:', formData);
            await new Promise(resolve => setTimeout(resolve, 1000));

            alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
            setFormData({
                name: '',
                phone: '',
                date: '',
                guests: '2',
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
        const taxiUrl = `https://3.redirect.appmetrica.yandex.com/route?end-lat=55.761590&end-lon=37.609423&end-text=Москва%2C%20Тверская%20ул.%2C%2025`;
        window.open(taxiUrl, '_blank');
    };

    const openYandexMaps = () => {
        const mapsUrl = `https://maps.app.goo.gl/ggMiwN7kJnAHESZt5`;
        window.open(mapsUrl, '_blank');
    };

    const openGoogleMaps = () => {
        const mapsUrl = `https://maps.app.goo.gl/ggMiwN7kJnAHESZt5`;
        window.open(mapsUrl, '_blank');
    };

    const open2gis = () => {
        const dgisUrl = `https://2gis.ru/moscow/geo/4504334751585811/37.609423%2C55.761590?m=37.609423%2C55.761590%2F19`;
        window.open(dgisUrl, '_blank');
    };

    // URL для статичной карты Google Maps (вид со спутника)
    const staticMapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=55.761590,37.609423&zoom=17&size=1200x600&scale=2&maptype=roadmap&markers=color:gold%7C55.761590,37.609423&key=&style=feature:all%7Celement:labels%7Cvisibility:off&style=feature:road%7Celement:geometry%7Ccolor:0x2d4a4a&style=feature:landscape%7Ccolor:0x142222&style=feature:water%7Ccolor:0x1a2d2d`;

    return (
        <section className="contacts section" id="contacts">
            <div className="container">
                <div className="section-title">
                    <span className="subtitle">Контакты</span>
                    <h2>Посетите нас</h2>
                    <p className="section-description">
                        Мы находимся в самом центре города. Приходите насладиться атмосферой и сервисом премиум уровня.
                    </p>
                </div>

                <div className="contacts-content-wrapper">
                    {/* Левая часть - контактная информация */}
                    <div className="contact-info-section">
                        <div className="contact-card">
                            <div className="contact-card-header">
                                <div className="header-content">
                                    <h3 className="contact-title">EMERALD LOUNGE</h3>
                                    <div className="contact-rating">
                                        <span className="rating-stars">★★★★★</span>
                                        <span className="rating-value">4.9</span>
                                        <span className="rating-reviews">(128 отзывов)</span>
                                    </div>
                                </div>
                                <div className="header-decoration">
                                    <div className="decoration-line"></div>
                                    <div className="decoration-diamond"></div>
                                </div>
                            </div>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12 11.5C13.3807 11.5 14.5 10.3807 14.5 9C14.5 7.61929 13.3807 6.5 12 6.5C10.6193 6.5 9.5 7.61929 9.5 9C9.5 10.3807 10.6193 11.5 12 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="contact-text">
                                        <div className="contact-label">Адрес</div>
                                        <div className="contact-value">Москва, Тверская ул., 25</div>
                                        <div className="contact-subvalue">Вход с торца здания</div>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.93 8.58 10.52 10.83C12.11 13.08 14.41 14.88 17.08 16.02C17.62 16.24 18 16.78 18 17.37V20.37C18 20.92 17.55 21.37 17 21.37C14.24 21.37 11.55 20.72 9.17 19.48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="contact-text">
                                        <div className="contact-label">Телефон</div>
                                        <div className="contact-value">
                                            <a href="tel:+74957654321" className="phone-link">+7 (495) 765-43-21</a>
                                        </div>
                                        <div className="contact-subvalue">Для бронирования и вопросов</div>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16 5L12 2L8 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12 12H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                            <path d="M8 12H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                            <path d="M16 12H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <div className="contact-text">
                                        <div className="contact-label">Метро</div>
                                        <div className="contact-value">Тверская, Пушкинская, Чеховская</div>
                                        <div className="contact-subvalue">5 минут пешком от метро</div>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div className="contact-text">
                                        <div className="contact-label">Часы работы</div>
                                        <div className="contact-value">
                                            <div className="hours-row">
                                                <span className="hours-days">ВС-ЧТ:</span>
                                                <span className="hours-time">18:00 - 02:00</span>
                                            </div>
                                            <div className="hours-row">
                                                <span className="hours-days">ПТ-СБ:</span>
                                                <span className="hours-time">18:00 - 04:00</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-actions">
                                <div className="actions-grid">
                                    <button className="action-btn map-btn" onClick={openYandexMaps}>
                                        <div className="btn-icon-wrapper">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="btn-content">
                                            <span className="btn-title">Яндекс Карты</span>
                                            <span className="btn-subtitle">Построить маршрут</span>
                                        </div>
                                    </button>

                                    <button className="action-btn taxi-btn" onClick={openYandexTaxi}>
                                        <div className="btn-icon-wrapper">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M16 3H8C5.79086 3 4 4.79086 4 7V17C4 19.2091 5.79086 21 8 21H16C18.2091 21 20 19.2091 20 17V7C20 4.79086 18.2091 3 16 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M4 12H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M8 7.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="btn-content">
                                            <span className="btn-title">Яндекс Такси</span>
                                            <span className="btn-subtitle">Заказать такси</span>
                                        </div>
                                    </button>

                                    <button className="action-btn dgis-btn" onClick={open2gis}>
                                        <div className="btn-icon-wrapper">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <div className="btn-content">
                                            <span className="btn-title">2ГИС</span>
                                            <span className="btn-subtitle">Найти на карте</span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="social-section">
                            <div className="social-header">
                                <h4 className="social-title">Мы в соцсетях</h4>
                                <div className="social-decoration"></div>
                            </div>
                            <div className="social-grid">
                                <a href="#" className="social-card instagram" aria-label="Instagram">
                                    <div className="social-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M17 2H7C4.23858 2 2 4.23858 2 7V17C2 19.7614 4.23858 21 7 21H17C19.7614 21 21 19.7614 21 17V7C21 4.23858 19.7614 2 17 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5932 15.1514 13.8416 15.5297C13.0901 15.9079 12.2385 16.0396 11.4078 15.9059C10.5771 15.7723 9.80977 15.3801 9.21485 14.7852C8.61993 14.1902 8.22774 13.4229 8.09408 12.5922C7.96042 11.7615 8.09208 10.9099 8.47034 10.1584C8.8486 9.40685 9.4542 8.79374 10.201 8.40624C10.9478 8.01874 11.7978 7.87659 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.12831C15.4785 9.73515 15.8741 10.5211 16 11.37Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M17.5 6.5H17.51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <span className="social-name">Instagram</span>
                                    <span className="social-followers">@emerald_lounge</span>
                                </a>

                                <a href="#" className="social-card telegram" aria-label="Telegram">
                                    <div className="social-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M21 5L2 12.5L9 15M21 5L15.5 21L9 15M21 5L9 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="social-name">Telegram</span>
                                    <span className="social-followers">@emerald_channel</span>
                                </a>

                                <a href="#" className="social-card vkontakte" aria-label="VK">
                                    <div className="social-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M21 8C21 8 21 4 17 4H15C11 4 9 7 8 9C7 10 5 13 3 13H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M3 13C3 13 7 13 9 16C11 19 12 20 15 20H17C21 20 21 16 21 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M11 8H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="social-name">VK</span>
                                    <span className="social-followers">emerald_lounge</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Правая часть - форма бронирования */}
                    <div className="booking-section">
                        <div className="booking-card">
                            <div className="booking-header">
                                <div className="booking-header-decoration">
                                    <div className="decoration-diamond"></div>
                                    <div className="decoration-line"></div>
                                    <div className="decoration-diamond"></div>
                                </div>
                                <h3 className="booking-title">Забронировать стол</h3>
                                <p className="booking-subtitle">Оставьте заявку и мы перезвоним для подтверждения в течение 15 минут</p>
                            </div>

                            <form ref={formRef} onSubmit={handleSubmit} className="booking-form">
                                <div className="form-group">
                                    <div className="input-wrapper">
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder=" "
                                        />
                                        <label htmlFor="name" className="form-label">Ваше имя *</label>
                                        <div className="input-border"></div>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <div className="input-wrapper">
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder=" "
                                        />
                                        <label htmlFor="phone" className="form-label">Телефон *</label>
                                        <div className="input-border"></div>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <div className="input-wrapper">
                                            <input
                                                type="date"
                                                id="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder=" "
                                            />
                                            <label htmlFor="date" className="form-label">Дата визита</label>
                                            <div className="input-border"></div>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <div className="input-wrapper">
                                            <select
                                                id="guests"
                                                name="guests"
                                                value={formData.guests}
                                                onChange={handleChange}
                                                className="form-select"
                                            >
                                                <option value="" disabled hidden> </option>
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                    <option key={num} value={num}>{num} {num === 1 ? 'гость' : num <= 4 ? 'гостя' : 'гостей'}</option>
                                                ))}
                                                <option value="more">10+ (уточнять)</option>
                                            </select>
                                            <label htmlFor="guests" className="form-label">Количество гостей</label>
                                            <div className="input-border"></div>
                                            <div className="select-arrow">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                                                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <div className="input-wrapper">
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="form-textarea"
                                            placeholder=" "
                                            rows="3"
                                        />
                                        <label htmlFor="message" className="form-label">Комментарий или пожелания</label>
                                        <div className="input-border"></div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="submit-btn"
                                    disabled={isSubmitting}
                                >
                                    <span className="btn-text">
                                        {isSubmitting ? 'Отправка...' : 'Забронировать стол'}
                                    </span>
                                    <span className="btn-icon">
                                        {isSubmitting ? (
                                            <div className="loading-spinner"></div>
                                        ) : (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </span>
                                </button>

                                <div className="form-footer">
                                    <div className="privacy-note">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            <path d="M12 16V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            <path d="M12 8H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                        <span>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности</span>
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="booking-features">
                            <div className="feature">
                                <div className="feature-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <div className="feature-title">Быстрый ответ</div>
                                    <div className="feature-description">Подтверждение в течение 15 минут</div>
                                </div>
                            </div>

                            <div className="feature">
                                <div className="feature-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="feature-content">
                                    <div className="feature-title">Персональный подход</div>
                                    <div className="feature-description">Индивидуальное обслуживание</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Секция карты */}
                <div className="map-section">
                    <div className="map-header">
                        <h3 className="map-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span>Как добраться</span>
                        </h3>
                        <p className="map-description">
                            Вход со стороны Тверской улицы, между домами 23 и 27.
                            Рядом с метро «Тверская», 5 минут пешком.
                        </p>
                    </div>

                    <div className="map-container">
                        {/* Фон - настоящая карта */}
                        <div
                            className="map-background"
                            style={{
                                backgroundImage: `url(${staticMapUrl})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <div className="map-overlay"></div>
                        </div>

                        {/* Маркер поверх карты */}
                        <div className="map-marker-wrapper">
                            <div className="map-marker">
                                <div className="marker-pulse"></div>
                                <div className="marker-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" fill="#D4AF37" />
                                        <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="#0C1A1A" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Кнопки управления */}
                        <div className="map-controls">
                            <div className="map-address-card">
                                <div className="address-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" />
                                        <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" />
                                    </svg>
                                </div>
                                <div className="address-info">
                                    <div className="address-title">Emerald Lounge</div>
                                    <div className="address-text">Москва, Тверская ул., 25</div>
                                </div>
                            </div>

                            <div className="map-buttons">
                                <button className="map-open-btn primary" onClick={openGoogleMaps}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" />
                                        <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" stroke="currentColor" strokeWidth="1.5" />
                                    </svg>
                                    Открыть карту
                                </button>

                                <div className="map-app-buttons">
                                    <button className="map-app-btn" onClick={openGoogleMaps}>
                                        Google Maps
                                    </button>
                                    <button className="map-app-btn" onClick={openYandexMaps}>
                                        Яндекс Карты
                                    </button>
                                    <button className="map-app-btn" onClick={open2gis}>
                                        2ГИС
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacts;