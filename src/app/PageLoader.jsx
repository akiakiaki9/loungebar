// components/PageReloader.jsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const PageLoader = () => {
    const pathname = usePathname();

    useEffect(() => {
        // Список страниц для перезагрузки
        const reloadPages = ['/', '/menu', '/contacts'];
        
        // Проверяем, нужно ли перезагружать текущую страницу
        if (reloadPages.includes(pathname)) {
            // Сохраняем в sessionStorage что мы уже перезагружали эту страницу
            const reloaded = sessionStorage.getItem(`reloaded_${pathname}`);
            
            if (!reloaded) {
                sessionStorage.setItem(`reloaded_${pathname}`, 'true');
                window.location.reload();
            }
        }

        // Очищаем при уходе со страницы
        return () => {
            if (reloadPages.includes(pathname)) {
                sessionStorage.removeItem(`reloaded_${pathname}`);
            }
        };
    }, [pathname]);

    return null;
};

export default PageLoader;