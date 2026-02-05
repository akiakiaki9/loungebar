'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BookingModal from '../booking/BookingModal';
import './navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const navItems = [
    { name: 'Главная', href: '/' },
    { name: 'Меню & Интерьер', href: '/menu' },
    { name: 'Контакты & Бронь', href: '/contacts' },
  ];

  const openBookingModal = () => {
    setIsBookingOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    document.body.style.overflow = 'auto';
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container container">
          
          <Link href="/" className="navbar-logo">
            <div className="logo-mark">
              <div className="logo-line"></div>
              <div className="logo-diamond"></div>
              <div className="logo-line"></div>
            </div>
            <div className="logo-text">
              <span className="logo-title">PREMIUM</span>
              <span className="logo-subtitle">LOUNGE & RESTAURANT</span>
            </div>
          </Link>

          <div className="nav-menu">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-item ${pathname === item.href ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                <span className="nav-text">{item.name}</span>
                <span className="nav-underline"></span>
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            <div className="contact-info">
              <div className="phone-number">
                <svg className="phone-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.93 8.58 10.52 10.83C12.11 13.08 14.41 14.88 17.08 16.02C17.62 16.24 18 16.78 18 17.37V20.37C18 20.92 17.55 21.37 17 21.37C14.24 21.37 11.55 20.72 9.17 19.48" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>+7 (495) 765-43-21</span>
              </div>
              <div className="working-hours">
                Ежедневно с 18:00 до 03:00
              </div>
            </div>
            <button className="btn-reservation" onClick={openBookingModal}>
              Забронировать стол
            </button>
          </div>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className="navbar-border">
          <div className="border-progress"></div>
        </div>
      </nav>

      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <div className="mobile-logo">EMERALD LOUNGE</div>
            <button 
              className="mobile-close"
              onClick={closeMobileMenu}
              aria-label="Закрыть меню"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          
          <div className="mobile-nav-items">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`mobile-nav-item ${pathname === item.href ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                <span className="mobile-nav-text">{item.name}</span>
                <svg className="mobile-nav-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            ))}
          </div>

          <div className="mobile-contacts">
            <div className="mobile-phone">
              <svg className="phone-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.93 8.58 10.52 10.83C12.11 13.08 14.41 14.88 17.08 16.02C17.62 16.24 18 16.78 18 17.37V20.37C18 20.92 17.55 21.37 17 21.37C14.24 21.37 11.55 20.72 9.17 19.48" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <div className="phone-number">+7 (495) 765-43-21</div>
                <div className="phone-label">Для бронирования</div>
              </div>
            </div>
            
            <div className="mobile-hours">
              <div className="hours-title">Часы работы</div>
              <div className="hours-schedule">
                <div>ВС-ЧТ: 18:00 - 02:00</div>
                <div>ПТ-СБ: 18:00 - 04:00</div>
              </div>
            </div>
            
            <button 
              className="mobile-reservation-btn" 
              onClick={() => {
                openBookingModal();
                closeMobileMenu();
              }}
            >
              Забронировать стол
            </button>
          </div>
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
    </>
  );
};

export default Navbar;