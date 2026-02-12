import PageLoader from "./PageLoader";
import "./styles/globals.css";

export const metadata = {
  title: {
    template: 'LOUNGE BAR',
    default: 'LOUNGE BAR — Премиальный лаунж-бар в городе',
  },
  description: 'Элитный лаунж-бар с авторской кухней, премиальной кальянной и живой музыкой. Уникальная атмосфера в самом центре Москвы.',
  keywords: 'лаунж-бар Москва, премиум ресторан, кальянная, авторские коктейли, живая музыка, бронь стола, VIP зал',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://emerald-lounge.ru',
    siteName: 'EMERALD LOUNGE',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
        width: 1200,
        height: 630,
        alt: 'Интерьер EMERALD LOUNGE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EMERALD LOUNGE — Премиальный лаунж-бар',
    description: 'Элитный лаунж-бар с авторской кухней в Москве',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'ваш-google-verification-code',
    yandex: 'ваш-yandex-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {children}
        <PageLoader />
      </body>
    </html>
  );
};