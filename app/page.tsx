import { Metadata, Viewport } from 'next';

// Data
import { processedItems } from '../lib/graveyard';

// Components
import Header from '../components/Header';
import App from '../components/App';
import Footer from '../components/Footer';

const description = 'A graveyard for the foods, products and stores Maddy loved and lost.';

export const metadata: Metadata = {
    title: 'Killed by Maddy',
    description,
    metadataBase: new URL('https://killedbymaddy.com'),
    alternates: {
        canonical: '/',
    },
    openGraph: {
        title: 'Killed by Maddy',
        description,
        url: 'https://killedbymaddy.com',
        siteName: 'Killed by Maddy',
        images: [
            {
                url: '/social/card.png',
                width: 1200,
                height: 630,
                alt: 'Killed by Maddy',
            },
        ],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Killed by Maddy',
        description,
        images: ['/social/card.png'],
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#fafafa' },
        { media: '(prefers-color-scheme: dark)', color: '#121416' },
    ],
};

export default function HomePage() {
    return (
        <>
            <Header />
            <App items={processedItems} />
            <Footer />
        </>
    );
}

