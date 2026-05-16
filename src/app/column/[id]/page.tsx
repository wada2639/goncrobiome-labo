import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { columns } from "@/data/columns";
import { columnContents } from "@/data/columnContent";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return columns.map((col) => ({ id: col.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const col = columns.find((c) => c.id === id);
  if (!col) return {};
  return {
    title: col.title,
    description: col.description,
  };
}

export default async function ColumnDetailPage({ params }: Props) {
  const { id } = await params;
  const col = columns.find((c) => c.id === id);
  const content = columnContents.find((c) => c.id === id);

  if (!col) notFound();

  const currentIndex = columns.findIndex((c) => c.id === id);
  const prevCol = currentIndex > 0 ? columns[currentIndex - 1] : null;
  const nextCol = currentIndex < columns.length - 1 ? columns[currentIndex + 1] : null;

  return (
    <>
      <Header />
      <main className="flex-1 py-10 bg-[var(--color-bg)]">
        <div className="max-w-3xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="text-sm text-[var(--color-text-muted)] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--color-primary)]">ホーム</Link>
            <span>/</span>
            <Link href="/column" className="hover:text-[var(--color-primary)]">コラム</Link>
            <span>/</span>
            <span className="text-[var(--color-text)] font-medium truncate">{col.title}</span>
          </nav>

          {/* Article Header */}
          <article className="bg-white rounded-3xl shadow-sm overflow-hidden mb-8">
            {col.image ? (
              <div className="relative h-56 md:h-72 overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div
                className="h-40 flex items-center justify-center"
                style={{ backgroundColor: col.color }}
              >
                <span className="text-white text-7xl font-black opacity-20">{col.id}</span>
              </div>
            )}

            <div className="p-6 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: col.color }}
                >
                  {col.category}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black mb-2 leading-tight">
                {col.title}
              </h1>
              <p className="text-[var(--color-text-muted)] text-sm mb-6">
                {col.subtitle}
              </p>

              {content && (
                <div
                  className="text-sm font-medium p-4 rounded-xl border-l-4 mb-8"
                  style={{
                    backgroundColor: `${col.color}15`,
                    borderColor: col.color,
                    color: col.color,
                  }}
                >
                  {content.summary}
                </div>
              )}

              {/* Sections */}
              {content?.sections.map((section, i) => (
                <div key={i} className="mb-10">
                  <h2
                    className="text-lg font-black mb-4 pb-2 border-b-2"
                    style={{ borderColor: col.color, color: col.color }}
                  >
                    {section.heading}
                  </h2>
                  <p className="text-[var(--color-text)] leading-relaxed text-base mb-4">
                    {section.body}
                  </p>
                  {section.image && (
                    <div className="flex justify-center my-4">
                      <Image
                        src={section.image}
                        alt={section.heading}
                        width={400}
                        height={300}
                        className="object-contain rounded-xl max-h-72"
                      />
                    </div>
                  )}
                </div>
              ))}

              {!content && (
                <p className="text-[var(--color-text)] leading-relaxed">
                  {col.description}
                </p>
              )}
            </div>
          </article>

          {/* Diagnosis CTA */}
          <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-3xl p-8 text-white text-center mb-8">
            <h3 className="text-xl font-black mb-2">
              あなたの腸内環境を診断してみよう
            </h3>
            <p className="text-sm opacity-90 mb-4">
              1分でできる腸活診断。Yes/Noで答えるだけ。
            </p>
            <Link
              href="/diagnosis"
              className="inline-block bg-white font-black px-8 py-3 rounded-full hover:scale-105 transition-transform"
              style={{ color: col.color }}
            >
              無料で診断する →
            </Link>
          </div>

          {/* Prev / Next Navigation */}
          <div className="grid grid-cols-2 gap-4">
            {prevCol ? (
              <Link
                href={`/column/${prevCol.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-xs text-[var(--color-text-muted)] block mb-1">← 前の記事</span>
                <span className="text-sm font-bold line-clamp-2">{prevCol.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextCol ? (
              <Link
                href={`/column/${nextCol.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow text-right"
              >
                <span className="text-xs text-[var(--color-text-muted)] block mb-1">次の記事 →</span>
                <span className="text-sm font-bold line-clamp-2">{nextCol.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
