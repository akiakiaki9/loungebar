'use client';

import { useState, useRef, useEffect } from 'react';
import './menu.css';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import { FaCocktail, FaSmoking, FaBirthdayCake, FaUtensils, FaArrowDown, FaPhone, FaCalendarAlt, FaWineGlassAlt, FaLeaf, FaStar, FaFire } from 'react-icons/fa';
import { GiCrystalBall, GiAbstract035 } from 'react-icons/gi';

const MenuPage = () => {
    const [activeCategory, setActiveCategory] = useState('cocktails');
    const [activeGallery, setActiveGallery] = useState('interior');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isGalleryTransitioning, setIsGalleryTransitioning] = useState(false);
    const menuRef = useRef(null);
    const galleryRef = useRef(null);

    const categories = [
        { id: 'cocktails', name: 'Авторские коктейли', icon: <FaCocktail />, color: 'gold' },
        { id: 'hookah', name: 'Премиальные кальяны', icon: <FaSmoking />, color: 'emerald' },
        { id: 'desserts', name: 'Десерты', icon: <FaBirthdayCake />, color: 'rose' },
        { id: 'food', name: 'Закуски', icon: <FaUtensils />, color: 'amber' },
    ];

    const galleries = [
        { id: 'interior', name: 'Интерьер' },
        { id: 'cocktails', name: 'Коктейли' },
        { id: 'events', name: 'Мероприятия' },
        { id: 'details', name: 'Детали' },
    ];

    const menuItems = {
        cocktails: [
            { 
                name: 'Emerald Dream', 
                price: '1200', 
                desc: 'Джин Hendrick\'s, дынный ликер, лайм, мята, огурец', 
                strong: '12%',
                image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Джин Hendrick\'s', 'Дынный ликер', 'Свежий лайм', 'Мята', 'Огурец'],
                featured: true
            },
            { 
                name: 'Golden Smoke', 
                price: '1400', 
                desc: 'Виски Macallan, медовый сироп, дымный аромат, апельсин', 
                strong: '14%',
                image: 'https://images.unsplash.com/photo-1584096642327-3f9b5c5d9c1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Виски Macallan', 'Медовый сироп', 'Дымный аромат', 'Апельсин', 'Биттер'],
                featured: true
            },
            { 
                name: 'Velvet Night', 
                price: '1300', 
                desc: 'Водка Beluga, черничный ликер, тоник, розмарин', 
                strong: '13%',
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Водка Beluga', 'Черничный ликер', 'Премиальный тоник', 'Розмарин', 'Ледяная сфера']
            },
            { 
                name: 'Royal Garden', 
                price: '1100', 
                desc: 'Ром Diplomatico, манго, имбирь, пряности, лайм', 
                strong: '11%',
                image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Ром Diplomatico', 'Свежее манго', 'Имбирный сироп', 'Пряности', 'Лайм']
            },
            { 
                name: 'Midnight Kiss', 
                price: '1350', 
                desc: 'Текила, черная смородина, гренадин, лайм', 
                strong: '13%',
                image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Текила', 'Черная смородина', 'Гренадин', 'Лайм', 'Табаско']
            },
            { 
                name: 'Sapphire Mist', 
                price: '1250', 
                desc: 'Водка, голубой кюрасао, лимон, яичный белок', 
                strong: '12%',
                image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Премиальная водка', 'Голубой кюрасао', 'Свежий лимон', 'Яичный белок', 'Ангостура']
            },
        ],
        hookah: [
            { 
                name: 'Dark Side Premium', 
                price: '2800', 
                desc: 'Табак премиум, мята, лимон, лед, дымные ноты',
                image: 'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Премиум табак', 'Свежая мята', 'Лимоны', 'Ледяной колпак', 'Дымная смесь'],
                featured: true,
                time: '90 мин'
            },
            { 
                name: 'MustHave Signature', 
                price: '2500', 
                desc: 'Двойное яблоко, виноград, свежая мята, ягоды',
                image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Табак MustHave', 'Виноградный сок', 'Свежая мята', 'Смесь ягод', 'Фруктовые кубики'],
                time: '80 мин'
            },
            { 
                name: 'Al Fakher Classic', 
                price: '2200', 
                desc: 'Классика, дымный, сочный вкус, традиционные ноты',
                image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Табак Al Fakher', 'Традиционная смесь', 'Фруктовые добавки', 'Мятный акцент'],
                time: '75 мин'
            },
            { 
                name: 'Tangiers Exclusive', 
                price: '3000', 
                desc: 'Эксклюзив, плотный дым, фруктовый букет',
                image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Эксклюзивный табак', 'Фруктовый букет', 'Пряности', 'Дымная текстура'],
                featured: true,
                time: '100 мин'
            },
        ],
        desserts: [
            { 
                name: 'Тирамису Премиум', 
                price: '950', 
                desc: 'Классический итальянский, маскарпоне, какао, амаретто',
                image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Маскарпоне', 'Эспрессо', 'Какао', 'Амаретто', 'Печенье савоярди'],
                featured: true
            },
            { 
                name: 'Шоколадный фондан', 
                price: '1100', 
                desc: 'С вишневой начинкой, ванильное мороженое, карамель',
                image: 'https://images.unsplash.com/photo-1606313564200-75f2d4fa383b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Темный шоколад', 'Вишневая начинка', 'Ванильное мороженое', 'Карамельный соус', 'Мята']
            },
            { 
                name: 'Чизкейк Нью-Йорк', 
                price: '890', 
                desc: 'С малиновым соусом, ягодное конфти, мятный декор',
                image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Сливочный сыр', 'Малиновый соус', 'Печенье', 'Ягодное конфти', 'Мята']
            },
            { 
                name: 'Панна котта Изысканная', 
                price: '850', 
                desc: 'Ванильная, ягодный соус, фисташки, золотая пыльца',
                image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Ваниль', 'Ягодный соус', 'Фисташки', 'Золотая пыльца', 'Медовые капли'],
                featured: true
            },
        ],
        food: [
            { 
                name: 'Брускетты Премиум', 
                price: '850', 
                desc: '3 вида: с лососем, с ростбифом, с баклажаном и трюфелем',
                image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Лосось', 'Ростбиф', 'Баклажан', 'Трюфельное масло', 'Микрозелень'],
                featured: true
            },
            { 
                name: 'Сырная тарелка Гранд', 
                price: '1850', 
                desc: '5 сортов сыра, грецкие орехи, мед, груша, виноград',
                image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['5 сортов сыра', 'Грецкие орехи', 'Мед', 'Груша', 'Виноград', 'Оливки']
            },
            { 
                name: 'Тартар из тунца Премиум', 
                price: '1450', 
                desc: 'С авокадо, кунжутом, соусом из лайма, васаби',
                image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Тунец', 'Авокадо', 'Кунжут', 'Соус из лайма', 'Васаби', 'Микрозелень']
            },
            { 
                name: 'Карпаччо из говядины', 
                price: '1150', 
                desc: 'С пармезаном, рукколой, трюфельным маслом, каперсами',
                image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
                ingredients: ['Говядина', 'Пармезан', 'Руккола', 'Трюфельное масло', 'Каперсы', 'Лимон']
            },
        ]
    };

    const galleriesData = {
        interior: [
            'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1534531173927-aeb928d54385?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1560611926-eaafc406e460?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        cocktails: [
            'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1584096642327-3f9b5c5d9c1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1575023782549-62ca0d244b39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1546171753-97d7676e4602?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        events: [
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1547153760-18fc86324498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1492684223066-dd23140edf6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        details: [
            'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1519643225200-94e79e383724?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1556228578-9c360e0b8f3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1572635148811-8d4c8e8c8c8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ]
    };

    const getCurrentItems = () => {
        return menuItems[activeCategory] || [];
    };

    const getCurrentPhotos = () => {
        return galleriesData[activeGallery] || [];
    };

    const scrollToMenu = () => {
        menuRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToGallery = () => {
        galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleCategoryChange = (categoryId) => {
        if (activeCategory === categoryId || isTransitioning) return;
        
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveCategory(categoryId);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 300);
        }, 300);
    };

    const handleGalleryChange = (galleryId) => {
        if (activeGallery === galleryId || isGalleryTransitioning) return;
        
        setIsGalleryTransitioning(true);
        setTimeout(() => {
            setActiveGallery(galleryId);
            setTimeout(() => {
                setIsGalleryTransitioning(false);
            }, 400);
        }, 100);
    };

    return (
        <div className="menu-page-wrapper">
            <Navbar />
            <main className="menu-page">
                {/* Герой секция с улучшенными анимациями */}
                <section className="menu-hero">
                    <div className="hero-overlay"></div>
                    <div className="floating-elements">
                        <div className="floating-element element-1"><GiCrystalBall /></div>
                        <div className="floating-element element-2"><FaLeaf /></div>
                        <div className="floating-element element-3"><FaStar /></div>
                    </div>
                    
                    <div className="container">
                        <div className="hero-content">
                            <div className="hero-breadcrumb">
                                <a href="/" className="breadcrumb-link">Главная</a>
                                <span className="breadcrumb-separator">/</span>
                                <span className="breadcrumb-current">Меню & Интерьер</span>
                            </div>

                            <h1 className="hero-title">
                                Меню <span className="gradient-text">Премиум</span> Класса
                            </h1>

                            <p className="hero-description">
                                Изучите наше эксклюзивное меню авторских коктейлей, премиальных кальянов
                                и изысканных десертов. Совершите виртуальный тур по интерьеру лаунж-бара.
                            </p>

                            <div className="hero-actions">
                                <button className="btn btn-primary btn-with-glow" onClick={scrollToMenu}>
                                    <span>Смотреть меню</span>
                                    <FaArrowDown className="btn-icon" />
                                </button>

                                <button className="btn btn-secondary" onClick={scrollToGallery}>
                                    <span>Интерьер</span>
                                    <GiAbstract035 className="btn-icon" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Меню с улучшенными карточками */}
                <section ref={menuRef} id="menu-section" className="menu-section">
                    <div className="container">
                        <div className="section-header">
                            <span className="section-subtitle">Гастрономическое искусство</span>
                            <h2 className="section-title">Наше <span className="gold-text">Эксклюзивное</span> Меню</h2>
                            <p className="section-description">
                                Каждое блюдо и напиток созданы с вниманием к деталям и любовью к искусству гастрономии.
                            </p>
                        </div>

                        <div className="menu-categories">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    className={`category-btn ${category.color} ${activeCategory === category.id ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange(category.id)}
                                >
                                    <span className="category-icon-wrapper">
                                        {category.icon}
                                    </span>
                                    <span className="category-name">{category.name}</span>
                                </button>
                            ))}
                        </div>

                        <div className={`menu-items-grid ${isTransitioning ? 'fading' : ''}`}>
                            {getCurrentItems().map((item, index) => (
                                <div key={index} className="menu-item card-hover">
                                    <div className="item-image-wrapper">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="item-image"
                                            loading="lazy"
                                        />
                                        <div className="item-image-overlay"></div>
                                        {item.featured && (
                                            <div className="item-featured-badge">
                                                <FaStar /> <span>Рекомендуем</span>
                                            </div>
                                        )}
                                        {item.time && (
                                            <div className="item-time-badge">
                                                <FaFire /> <span>{item.time}</span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="item-content">
                                        <div className="item-header">
                                            <div className="item-name-wrapper">
                                                <h3 className="item-name">{item.name}</h3>
                                                {item.strong && (
                                                    <span className="item-strong">{item.strong}</span>
                                                )}
                                            </div>
                                            <div className="item-price">{item.price} ₽</div>
                                        </div>
                                        
                                        <p className="item-description">{item.desc}</p>
                                        
                                        {item.ingredients && (
                                            <div className="item-ingredients">
                                                <div className="ingredients-label">Состав:</div>
                                                <div className="ingredients-list">
                                                    {item.ingredients.map((ingredient, idx) => (
                                                        <span key={idx} className="ingredient-tag">
                                                            {ingredient}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        
                                        <div className="item-divider"></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="menu-notice card-hover">
                            <div className="notice-icon"><FaWineGlassAlt /></div>
                            <div className="notice-content">
                                <h4 className="notice-title">Особые пожелания?</h4>
                                <p className="notice-text">
                                    Мы можем адаптировать любое блюдо под ваши предпочтения.
                                    Сообщите об аллергиях или особых пожеланиях нашему сомелье.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Галерея с улучшенными эффектами и плавным переключением */}
                <section ref={galleryRef} id="gallery-section" className="gallery-section">
                    <div className="container">
                        <div className="section-header">
                            <span className="section-subtitle">Атмосфера и интерьер</span>
                            <h2 className="section-title">Наше <span className="gold-text">Пространство</span></h2>
                            <p className="section-description">
                                Совершите виртуальный тур по нашему пространству.
                                Каждый уголок продуман для вашего комфорта и удовольствия.
                            </p>
                        </div>

                        <div className="gallery-tabs">
                            {galleries.map((gallery) => (
                                <button
                                    key={gallery.id}
                                    className={`gallery-tab ${activeGallery === gallery.id ? 'active' : ''}`}
                                    onClick={() => handleGalleryChange(gallery.id)}
                                >
                                    {gallery.name}
                                </button>
                            ))}
                        </div>

                        <div className={`gallery-grid-container ${isGalleryTransitioning ? 'gallery-transitioning' : ''}`}>
                            <div className="gallery-grid">
                                {getCurrentPhotos().map((photo, index) => (
                                    <div key={index} className="gallery-item hover-zoom">
                                        <div className="gallery-image-wrapper">
                                            <img
                                                src={photo}
                                                alt={`${activeGallery} ${index + 1}`}
                                                className="gallery-image"
                                                loading="lazy"
                                            />
                                            <div className="image-overlay">
                                                <span className="gallery-number">0{index + 1}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="gallery-features">
                            <div className="feature-card">
                                <div className="feature-icon-wrapper">
                                    <div className="feature-icon">🏛️</div>
                                    <div className="feature-glow"></div>
                                </div>
                                <div className="feature-content">
                                    <div className="feature-number">500 м²</div>
                                    <div className="feature-label">Общая площадь</div>
                                </div>
                                <div className="feature-decoration"></div>
                            </div>

                            <div className="feature-divider">
                                <div className="divider-diamond"></div>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon-wrapper">
                                    <div className="feature-icon">🎨</div>
                                    <div className="feature-glow"></div>
                                </div>
                                <div className="feature-content">
                                    <div className="feature-number">Эксклюзив</div>
                                    <div className="feature-label">Дизайн проект</div>
                                </div>
                                <div className="feature-decoration"></div>
                            </div>

                            <div className="feature-divider">
                                <div className="divider-diamond"></div>
                            </div>

                            <div className="feature-card">
                                <div className="feature-icon-wrapper">
                                    <div className="feature-icon">🛋️</div>
                                    <div className="feature-glow"></div>
                                </div>
                                <div className="feature-content">
                                    <div className="feature-number">5</div>
                                    <div className="feature-label">Отдельных зон</div>
                                </div>
                                <div className="feature-decoration"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA секция с улучшенным дизайном */}
                <section className="cta-section">
                    <div className="container">
                        <div className="cta-card card-hover">
                            <div className="cta-content">
                                <h2 className="cta-title">Хотите <span className="gradient-text">попробовать</span>?</h2>
                                <p className="cta-description">
                                    Забронируйте столик онлайн или по телефону.
                                    Мы подберем для вас лучший столик и подготовимся к вашему визиту.
                                </p>

                                <div className="cta-actions">
                                    <a href="/reservation" className="btn btn-primary btn-with-glow">
                                        <span>Забронировать стол</span>
                                        <FaCalendarAlt className="btn-icon" />
                                    </a>

                                    <a href="tel:+74957654321" className="btn btn-secondary">
                                        <FaPhone className="btn-icon" />
                                        <span>+7 (495) 765-43-21</span>
                                    </a>
                                </div>
                            </div>

                            <div className="cta-image">
                                <div className="image-frame hover-lift">
                                    <img
                                        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                        alt="Столик в лаунж-баре"
                                        loading="lazy"
                                    />
                                    <div className="frame-decoration"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default MenuPage;