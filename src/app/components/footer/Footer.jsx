'use client';

import Link from 'next/link';
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaClock,
    FaInstagram,
    FaTelegramPlane
} from 'react-icons/fa';
import './footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">

                    {/* Логотип и описание */}
                    <div className="footer-logo">
                        <div className="logo-wrapper">
                            <div className="logo-mark">
                                <div className="logo-line"></div>
                                <div className="logo-diamond"></div>
                                <div className="logo-line"></div>
                            </div>
                            <div className="logo-text">
                                <span className="logo-title">PREMIUM</span>
                                <span className="logo-subtitle">LOUNGE & RESTAURANT</span>
                            </div>
                        </div>
                        <p className="footer-description">
                            Премиальный лаунж-бар с авторской кухней, элитной кальянной
                            и непревзойденным сервисом в самом центре Москвы.
                        </p>
                    </div>

                    {/* Быстрые ссылки */}
                    <div className="footer-links">
                        <h3 className="footer-title">Навигация</h3>
                        <div className="links-grid">
                            <Link href="/" className="footer-link">Главная</Link>
                            <Link href="/menu" className="footer-link">Меню</Link>
                            <Link href="/hookah" className="footer-link">Кальянная</Link>
                            <Link href="/rooms" className="footer-link">Залы</Link>
                            <Link href="/reservation" className="footer-link">Бронь</Link>
                            <Link href="/contacts" className="footer-link">Контакты</Link>
                        </div>
                    </div>

                    {/* Контактная информация */}
                    <div className="footer-contacts">
                        <h3 className="footer-title">Контакты</h3>
                        <div className="contacts-list">
                            <div className="contact-info">
                                <FaMapMarkerAlt className="contact-icon" />
                                <span>Москва, Тверская ул., 25</span>
                            </div>

                            <div className="contact-info">
                                <FaPhoneAlt className="contact-icon" />
                                <span>+7 (495) 765-43-21</span>
                            </div>

                            <div className="contact-info">
                                <FaClock className="contact-icon" />
                                <span>18:00 - 04:00</span>
                            </div>
                        </div>

                        <div className="footer-social">
                            <h4 className="social-title">Мы в соцсетях</h4>
                            <div className="social-icons">
                                <a href="#" className="social-link" aria-label="Instagram">
                                    <FaInstagram />
                                </a>
                                <a href="#" className="social-link" aria-label="Telegram">
                                    <FaTelegramPlane />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Нижняя часть футера */}
                <div className="footer-bottom">
                    <div className="footer-copyright">
                        <span>© {currentYear} EMERALD LOUNGE & RESTAURANT. Все права защищены.</span>
                    </div>

                    <div className="footer-legal">
                        <a href="#" className="legal-link">Политика конфиденциальности</a>
                        <span className="legal-separator">•</span>
                        <a href="#" className="legal-link">Пользовательское соглашение</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;