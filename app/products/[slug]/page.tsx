import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';

import { processedItems } from '@/lib/graveyard';

type ProductPageProps = {
    params: Promise<{ slug: string }>;
};

const findProduct = (slug: string) =>
    processedItems.find((product) => product.slug === slug);

export function generateStaticParams() {
    return processedItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = findProduct(slug);

    if (!product) return {};

    return {
        title: `${product.name} — Killed by Google`,
        description: product.description,
        alternates: { canonical: `/products/${product.slug}` },
        openGraph: {
            title: `${product.name} — Killed by Google`,
            description: product.description,
            type: 'article',
        },
    };
}

function dateLabel(value: string | undefined, label: string) {
    if (!value) return null;

    const date = parseISO(value);
    const formatted = value.length === 7 ? format(date, 'LLLL yyyy') : format(date, 'd LLLL yyyy');

    return (
        <div className="memorial-date">
            <dt>{label}</dt>
            <dd><time dateTime={value}>{formatted}</time></dd>
        </div>
    );
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = findProduct(slug);

    if (!product) notFound();

    return (
        <main className="memorial-page">
            <div className="memorial-frame">
                <nav className="memorial-nav" aria-label="Product navigation">
                    <Link href="/" className="back-link">
                        <span aria-hidden="true">←</span> Back to the graveyard
                    </Link>
                    <span className="memorial-kicker">A product memorial</span>
                </nav>

                <div className="memorial-grid">
                    <aside className="memorial-image-panel" aria-label={`Memorial for ${product.name}`}>
                        <div className="placeholder-orbit" aria-hidden="true">
                            <span className="placeholder-ring placeholder-ring-one" />
                            <span className="placeholder-ring placeholder-ring-two" />
                            <span className="placeholder-star placeholder-star-one">✦</span>
                            <span className="placeholder-star placeholder-star-two">·</span>
                            <div className="placeholder-mark">†</div>
                        </div>
                        <div className="placeholder-caption">
                            <span>Image unavailable</span>
                            <span>Remembered here</span>
                        </div>
                    </aside>

                    <article className="memorial-article">
                        <p className="article-eyebrow">In loving memory of</p>
                        <h1>{product.name}</h1>
                        <p className="article-intro">A small record of something that once made the internet feel different.</p>

                        <dl className="memorial-details">
                            {product.type && (
                                <div className="memorial-date">
                                    <dt>Category</dt>
                                    <dd>{product.type}</dd>
                                </div>
                            )}
                            {dateLabel(product.dateOpen, 'Date discovered')}
                            {dateLabel(product.dateClose, 'Date killed')}
                        </dl>

                        <div className="note-rule" />
                        <section className="maddy-note" aria-labelledby="maddy-note-heading">
                            <p className="note-label" id="maddy-note-heading">Maddy’s note</p>
                            <p className="note-body">{product.description}</p>
                        </section>

                        <a className="reference-link" href={product.link} target="_blank" rel="noopener noreferrer">
                            <span>Reference</span>
                            <span aria-hidden="true">↗</span>
                        </a>
                    </article>
                </div>
            </div>
        </main>
    );
}
