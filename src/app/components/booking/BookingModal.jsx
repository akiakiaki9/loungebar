'use client';

import { useState, useEffect } from 'react';
import {
    FaUser,
    FaPhone,
    FaCalendarAlt,
    FaClock,
    FaUsers,
    FaComment,
    FaInfoCircle,
    FaTimes,
    FaPaperPlane
} from 'react-icons/fa';
import './booking.css';

const BookingModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        time: '20:00',
        guests: '2',
        message: ''
    });

    const times = [
        '18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00'
    ];

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Booking form submitted:', formData);
        alert('Бронь отправлена! Мы свяжемся с вами для подтверждения.');
        setFormData({
            name: '',
            phone: '',
            date: '',
            time: '20:00',
            guests: '2',
            message: ''
        });
        onClose();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    if (!isOpen) return null;

    return (
        <div className="booking-modal">
            <div className="modal-overlay" onClick={onClose}></div>

            <div className="modal-content">
                <div className="modal-header">
                    <h2 className="modal-title">Забронировать стол</h2>
                    <button
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Закрыть"
                    >
                        <FaTimes />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="booking-form">
                    <div className="form-row">
                        <div className="form-group">
                            {/* <label htmlFor="modal-name" className="form-label">
                                <FaUser className="label-icon" />
                                Имя *
                            </label> */}
                            <input
                                type="text"
                                id="modal-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Ваше имя"
                            />
                        </div>

                        <div className="form-group">
                            {/* <label htmlFor="modal-phone" className="form-label">
                                <FaPhone className="label-icon" />
                                Телефон *
                            </label> */}
                            <input
                                type="tel"
                                id="modal-phone"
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
                            {/* <label htmlFor="modal-date" className="form-label">
                                <FaCalendarAlt className="label-icon" />
                                Дата *
                            </label> */}
                            <input
                                type="date"
                                id="modal-date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                                className="form-input"
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>

                        <div className="form-group">
                            {/* <label htmlFor="modal-time" className="form-label">
                                <FaClock className="label-icon" />
                                Время *
                            </label> */}
                            <div className="select-wrapper">
                                <select
                                    id="modal-time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    required
                                    className="form-select"
                                >
                                    {times.map(time => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            {/* <label htmlFor="modal-guests" className="form-label">
                                <FaUsers className="label-icon" />
                                Гостей *
                            </label> */}
                            <div className="select-wrapper">
                                <select
                                    id="modal-guests"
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
                    </div>

                    <div className="form-group">
                        {/* <label htmlFor="modal-message" className="form-label">
                            <FaComment className="label-icon" />
                            Комментарий
                        </label> */}
                        <textarea
                            id="modal-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder="Особые пожелания, повод мероприятия, аллергии..."
                            rows="4"
                        />
                    </div>

                    <div className="form-notice">
                        <FaInfoCircle className="notice-icon" />
                        <p className="notice-text">
                            Мы перезвоним для подтверждения брони в течение 15 минут.
                            Отмена возможна за 24 часа без штрафа.
                        </p>
                    </div>

                    <button type="submit" className="btn btn-primary form-submit">
                        <span>Отправить заявку</span>
                        <FaPaperPlane className="btn-icon" />
                    </button>
                </form>

                <div className="modal-footer">
                    <div className="footer-content">
                        <p className="footer-text">Или позвоните нам:</p>
                        <a href="tel:+74957654321" className="footer-phone">
                            <FaPhone className="footer-phone-icon" />
                            +7 (495) 765-43-21
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;