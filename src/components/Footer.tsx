import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-text)] text-white mt-auto">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
          <div className="flex-shrink-0">
            <Image
              src="/images/logo/logo.png"
              alt="Microbiome Labo"
              width={100}
              height={40}
              className="object-contain brightness-0 invert h-10 w-auto"
            />
            <p className="text-gray-400 text-sm mt-3 max-w-xs">
              腸内環境の最新情報をわかりやすくお届け。1分診断で今日から腸活スタート。
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div>
              <p className="font-bold mb-3 text-[var(--color-secondary)]">コンテンツ</p>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/diagnosis" className="hover:text-white transition-colors">腸活診断チェック</Link></li>
                <li><Link href="/column" className="hover:text-white transition-colors">コラム一覧</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-3 text-[var(--color-secondary)]">人気コラム</p>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/column/09" className="hover:text-white transition-colors">脳腸相関</Link></li>
                <li><Link href="/column/06" className="hover:text-white transition-colors">腸ー皮膚相関</Link></li>
                <li><Link href="/column/03" className="hover:text-white transition-colors">お通じチェック</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center text-gray-500 text-xs">
          © 2025 Microbiome Labo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
