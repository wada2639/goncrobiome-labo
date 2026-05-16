import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { columns } from "@/data/columns";

export const metadata: Metadata = {
  title: "腸活コラム一覧",
  description:
    "腸活・腸内環境に関する最新コラム。脳腸相関・腸皮膚相関・肝腸相関など、腸とからだの関係をわかりやすく解説します。",
};

export default function ColumnListPage() {
  const categories = [...new Set(columns.map((c) => c.category))];

  return (
    <>
      <Header />
      <main className="flex-1 py-12 bg-[var(--color-bg)]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider">
              Column
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-2">腸活コラム</h1>
            <p className="text-[var(--color-text-muted)] mt-2">
              腸活・腸内環境に関する最新情報をわかりやすく解説
            </p>
          </div>

          {/* Category Filter (static display) */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => {
              const col = columns.find((c) => c.category === cat);
              return (
                <span
                  key={cat}
                  className="text-xs font-bold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: col?.color ?? "#4BA3C3" }}
                >
                  {cat}
                </span>
              );
            })}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {columns.map((col) => (
              <Link
                key={col.id}
                href={`/column/${col.id}`}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {col.image ? (
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={col.image}
                      alt={col.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div
                    className="h-48 flex flex-col items-center justify-center text-white gap-2 px-4"
                    style={{ backgroundColor: col.color }}
                  >
                    <span className="text-4xl font-black opacity-30">
                      {col.id}
                    </span>
                    <span className="text-sm font-bold text-center opacity-90">
                      {col.title}
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <span
                    className="inline-block text-xs font-bold px-2 py-1 rounded-full mb-2 text-white"
                    style={{ backgroundColor: col.color }}
                  >
                    {col.category}
                  </span>
                  <h2 className="font-black text-base leading-snug group-hover:text-[var(--color-primary)] transition-colors mb-1">
                    {col.title}
                  </h2>
                  <p className="text-[var(--color-text-muted)] text-xs mb-3">
                    {col.subtitle}
                  </p>
                  <p className="text-sm text-[var(--color-text)] line-clamp-3">
                    {col.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
