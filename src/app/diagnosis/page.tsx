import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DiagnosisForm from "@/components/DiagnosisForm";

export const metadata: Metadata = {
  title: "腸活診断チェック",
  description:
    "1分でできる腸活診断。Yes/Noで答えるだけであなたの腸内環境タイプがわかります。今日からできる腸活アドバイスも提供。",
};

export default function DiagnosisPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10 bg-gradient-to-b from-[var(--color-primary-light)] to-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="text-[var(--color-primary)] font-bold text-sm uppercase tracking-wider">
              Diagnosis
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-2">
              腸活診断チェック
            </h1>
          </div>
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <DiagnosisForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
