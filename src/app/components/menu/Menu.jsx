'use client';

import { useState, useEffect } from 'react';
import './menu.css';

const MenuPreview = () => {
    const [activeCategory, setActiveCategory] = useState('hookah');
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Функция для открытия PDF
    const openPDF = () => {
        window.open('https://sf.imcsoft.ru/image/1122/109/109_1705944943b3e450797b9f2ece17e3e98443f26e8e.pdf', '_blank');
    };

    const categories = [
        { 
            id: 'hookah', 
            name: 'Кальяны', 
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcyh9ELTu0inVX4jL4m22r4AYK6PouMs8YWg&s',
            gradient: 'from-emerald-900/40 via-emerald-800/20 to-transparent'
        },
        { 
            id: 'desserts', 
            name: 'Десерты', 
            image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            gradient: 'from-amber-900/40 via-amber-800/20 to-transparent'
        },
        { 
            id: 'signature', 
            name: 'Авторские',
            image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            gradient: 'from-rose-900/40 via-rose-800/20 to-transparent'
        },
    ];

    const hookahItems = [
        { 
            name: 'Dark Side', 
            price: '2500', 
            description: 'Табак премиум класса, мята, лимон',
            image: 'https://smoke-jeen.com/images/companies/1/DarkSide.jpg?1693806098906'
        },
        { 
            name: 'MustHave', 
            price: '2200', 
            description: 'Двойное яблоко, виноград, лед',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1F5VsrV6w3xiFc-wRXUNKf8a_Z_KVS-Er2w&s'
        },
        { 
            name: 'Al Fakher', 
            price: '2000', 
            description: 'Классика, дымный, сочный',
            image: 'https://hardsmoke.store/images/tabak_2.jpg'
        },
        { 
            name: 'Tangiers', 
            price: '2800', 
            description: 'Эксклюзив, плотный дым',
            image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
    ];

    const dessertItems = [
        { 
            name: 'Тирамису', 
            price: '890', 
            description: 'Классический итальянский десерт с какао и маскарпоне',
            image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Шоколадный фондан', 
            price: '950', 
            description: 'С вишневой начинкой, ванильным мороженым',
            image: 'https://images.unsplash.com/photo-1606313564200-75f2d4fa383b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Чизкейк Нью-Йорк', 
            price: '850', 
            description: 'С малиновым соусом и мятой',
            image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Панна котта', 
            price: '790', 
            description: 'Ванильная, с ягодным соусом и фисташками',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
    ];

    const signatureItems = [
        { 
            name: 'Emerald Fizz', 
            price: '1200', 
            description: 'Джин, лайм, мята, содовая, огурцы',
            image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Golden Smoke', 
            price: '1400', 
            description: 'Виски, медовый сироп, дымчатый, апельсин',
            image: 'https://images.unsplash.com/photo-1584096642327-3f9b5c5d9c1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Velvet Night', 
            price: '1300', 
            description: 'Водка, черничный ликер, тоник, розмарин',
            image: 'https://images.unsplash.com/photo-1556855810-ac404aa91e85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
        { 
            name: 'Royal Garden', 
            price: '1100', 
            description: 'Ром, манго, имбирь, пряности, лайм',
            image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
        },
    ];

    const getMenuItems = () => {
        switch (activeCategory) {
            case 'hookah': return hookahItems;
            case 'desserts': return dessertItems;
            case 'signature': return signatureItems;
            default: return hookahItems;
        }
    };

    const getCurrentCategory = () => {
        return categories.find(cat => cat.id === activeCategory);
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

    return (
        <section className="menu-preview section">
            <div className="container">
                <div className="section-title">
                    <span className="subtitle">Наше меню</span>
                    <h2>Вкусы и наслаждения</h2>
                </div>

                <div className="menu-categories">
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => handleCategoryChange(category.id)}
                            style={{ backgroundImage: `url(${category.image})` }}
                        >
                            <div className="category-gradient"></div>
                            <div className="category-content">
                                <span className="category-name">{category.name}</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="menu-content-wrapper">
                    <div className={`menu-category-image ${!isTransitioning ? 'visible' : ''}`}>
                        <img 
                            src={getCurrentCategory()?.image} 
                            alt={getCurrentCategory()?.name}
                            className="category-main-image"
                        />
                        <div className="image-overlay"></div>
                    </div>

                    <div className={`menu-items ${!isTransitioning ? 'visible' : 'fading'}`}>
                        {getMenuItems().map((item, index) => (
                            <div key={index} className="menu-item">
                                <div className="item-image-wrapper">
                                    <img 
                                        src={item.image} 
                                        alt={item.name}
                                        className="item-image"
                                    />
                                    <div className="image-gradient"></div>
                                </div>
                                <div className="item-content">
                                    <div className="item-header">
                                        <h3 className="item-name">{item.name}</h3>
                                        <span className="item-price">{item.price} ₽</span>
                                    </div>
                                    <p className="item-description">{item.description}</p>
                                    <div className="item-decoration"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="menu-footer">
                    <button 
                        className="btn btn-secondary"
                        onClick={openPDF} // Добавлен обработчик клика
                    >
                        <span>Полное меню PDF</span>
                        <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9M13 7L21 7M21 7V15M21 7L15 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MenuPreview;