import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { columns } from "@/data/columns";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[var(--color-primary-light)] via-white to-[var(--color-secondary-light)] py-16 md:py-24 overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block bg-[var(--color-primary)] text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                腸活の専門情報サイト
              </span>
              <h1 className="text-3xl md:text-5xl font-black leading-tight text-[var(--color-text)] mb-4">
                腸から、<br />
                <span className="text-[var(--color-primary)]">人生</span>を変える。
              </h1>
              <p className="text-[var(--color-text-muted)] text-base md:text-lg mb-8 leading-relaxed">
                メンタル・肌・体臭・免疫・代謝。<br />
                すべての健康は<strong className="text-[var(--color-text)]">腸内環境</strong>から始まります。
                1分間の腸活診断で、今日から変わりましょう。
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/diagnosis"
                  className="bg-[var(--color-accent)] text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:opacity-90 transition-opacity text-center"
                >
                  無料で腸活診断する
                </Link>
                <Link
                  href="/column"
                  className="border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold text-lg px-8 py-4 rounded-full hover:bg-[var(--color-primary-light)] transition-colors text-center"
                >
                  コラムを読む
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <Image
                src="/images/logo/logo.png"
                alt="Microbiome Labo"
                width={380}
                height={460}
                className="object-contain max-h-80 md:max-h-96"
                priority
              />
            </div>
          </div>
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-[var(--color-primary)] opacity-5 rounded-full" />
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-[var(--color-secondary)] opacity-5 rounded-full" />
        </section>

        {/* Health Worries Section */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-10">
              <span className="text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider">
                Health Problems
              </span>
              <h2 className="text-2xl md:text-3xl font-black mt-2">
                あなたも感じていませんか？
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                <Image
                  src="/images/health-worries/現代の健康悩みまとめ㉀.png"
                  alt="現代の健康悩みまとめ"
                  width={400}
                  height={600}
                  className="object-contain"
                />
              </div>
              <div className="space-y-4">
                {[
                  { emoji: "😰", text: "なんとなく体がだるい・疲れやすい" },
                  { emoji: "😟", text: "肌荒れ・ニキビが気になる" },
                  { emoji: "😔", text: "気分が沈みやすい・やる気が出ない" },
                  { emoji: "🚽", text: "便秘や下痢を繰り返す" },
                  { emoji: "😤", text: "体臭や口臭が気になる" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-[var(--color-bg)] p-4 rounded-xl"
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
                <div className="mt-4 p-4 bg-[var(--color-primary-light)] rounded-xl border-l-4 border-[var(--color-primary)]">
                  <p className="text-[var(--color-primary)] font-bold text-sm">
                    これらはすべて、腸内環境が関係しているかもしれません。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Diagnosis CTA Section */}
        <section className="py-16 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">
          <div className="max-w-5xl mx-auto px-4 text-center text-white">
            <h2 className="text-2xl md:text-4xl font-black mb-4">
              1分でできる腸活診断
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
              Yes / Noで答えるだけ。あなたの腸内環境タイプを診断して、今日からできる腸活を始めましょう。
            </p>
            <div className="flex justify-center mb-8">
              <Image
                src="/images/diagnosis/腸活チェック.png"
                alt="腸活診断チェック"
                width={200}
                height={200}
                className="object-contain bg-white rounded-2xl p-2"
              />
            </div>
            <Link
              href="/diagnosis"
              className="inline-block bg-white text-[var(--color-primary)] font-black text-xl px-10 py-5 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              無料で診断スタート →
            </Link>
          </div>
        </section>

        {/* Column Section */}
        <section className="py-16 bg-[var(--color-bg)]">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-10">
              <span className="text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider">
                Column
              </span>
              <h2 className="text-2xl md:text-3xl font-black mt-2">
                腸活コラム
              </h2>
              <p className="text-[var(--color-text-muted)] mt-2">
                最新の腸活・腸内環境情報をわかりやすく解説
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {columns.map((col) => (
                <Link
                  key={col.id}
                  href={`/column/${col.id}`}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {col.image ? (
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={col.image}
                        alt={col.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-44 flex items-center justify-center text-white text-5xl font-black"
                      style={{ backgroundColor: col.color }}
                    >
                      {col.id}
                    </div>
                  )}
                  <div className="p-5">
                    <span
                      className="inline-block text-xs font-bold px-2 py-1 rounded-full mb-2 text-white"
                      style={{ backgroundColor: col.color }}
                    >
                      {col.category}
                    </span>
                    <h3 className="font-black text-base leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                      {col.title}
                    </h3>
                    <p className="text-[var(--color-text-muted)] text-sm mt-1">
                      {col.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
