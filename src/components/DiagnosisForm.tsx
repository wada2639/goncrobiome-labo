"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { questions, categories, resultTypes } from "@/data/diagnosisQuestions";

type Step = "intro" | "check" | "result";

export default function DiagnosisForm() {
  const [step, setStep] = useState<Step>("intro");
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [currentCategory, setCurrentCategory] = useState(0);

  const currentCategoryName = categories[currentCategory];
  const currentQuestions = questions.filter(
    (q) => q.category === currentCategoryName
  );

  const totalYes = checked.size;

  const result = resultTypes.find(
    (r) => totalYes >= r.range[0] && totalYes <= r.range[1]
  ) ?? resultTypes[2];

  const toggleCheck = (id: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleNext = () => {
    if (currentCategory < categories.length - 1) {
      setCurrentCategory((c) => c + 1);
    } else {
      setStep("result");
    }
  };

  const handleReset = () => {
    setStep("intro");
    setChecked(new Set());
    setCurrentCategory(0);
  };

  if (step === "intro") {
    return (
      <div className="max-w-xl mx-auto text-center py-8 px-4">
        <Image
          src="/images/diagnosis/腸活チェック.png"
          alt="1分でできる腸活診断"
          width={280}
          height={280}
          className="mx-auto mb-6 rounded-2xl"
        />
        <h2 className="text-2xl font-black mb-3">1分でできる腸活診断</h2>
        <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
          4つのカテゴリー、合計16問に答えるだけ。<br />
          当てはまるものにチェックして、あなたの腸内環境タイプを診断しましょう。
        </p>
        <div className="grid grid-cols-2 gap-3 mb-8 text-sm">
          {categories.map((cat) => (
            <div
              key={cat}
              className="bg-[var(--color-primary-light)] text-[var(--color-primary)] font-bold px-3 py-2 rounded-lg"
            >
              {cat}
            </div>
          ))}
        </div>
        <button
          onClick={() => setStep("check")}
          className="bg-[var(--color-accent)] text-white font-black text-lg px-10 py-4 rounded-full shadow-lg hover:opacity-90 transition-opacity w-full"
        >
          診断スタート →
        </button>
      </div>
    );
  }

  if (step === "check") {
    const progress = ((currentCategory + 1) / categories.length) * 100;
    return (
      <div className="max-w-xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-[var(--color-text-muted)] mb-2">
            <span>{currentCategoryName}</span>
            <span>{currentCategory + 1} / {categories.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h2 className="text-xl font-black mb-2 text-[var(--color-primary)]">
          {currentCategoryName}
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-6">
          当てはまるものをすべてチェックしてください
        </p>

        <div className="space-y-3 mb-8">
          {currentQuestions.map((q) => (
            <label
              key={q.id}
              className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                checked.has(q.id)
                  ? "border-[var(--color-primary)] bg-[var(--color-primary-light)]"
                  : "border-gray-200 bg-white hover:border-[var(--color-primary)]"
              }`}
            >
              <input
                type="checkbox"
                checked={checked.has(q.id)}
                onChange={() => toggleCheck(q.id)}
                className="sr-only"
              />
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  checked.has(q.id)
                    ? "bg-[var(--color-primary)] border-[var(--color-primary)]"
                    : "border-gray-300"
                }`}
              >
                {checked.has(q.id) && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="font-medium">{q.text}</span>
            </label>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="bg-[var(--color-primary)] text-white font-black text-lg px-10 py-4 rounded-full w-full hover:bg-[var(--color-primary-dark)] transition-colors"
        >
          {currentCategory < categories.length - 1 ? "次へ →" : "結果を見る →"}
        </button>
      </div>
    );
  }

  // Result
  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">{result.emoji}</div>
        <p className="text-[var(--color-text-muted)] text-sm mb-1">あなたの腸内環境タイプは…</p>
        <h2
          className="text-3xl font-black mb-2"
          style={{ color: result.color }}
        >
          {result.label}
        </h2>
        <div
          className="inline-block px-4 py-1 rounded-full text-white text-sm font-bold mb-4"
          style={{ backgroundColor: result.color }}
        >
          YES {totalYes}個 / 16問
        </div>
        <p className="text-[var(--color-text-muted)] leading-relaxed">
          {result.description}
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
        <h3 className="font-black mb-4 text-lg">今日からできる！腸活5つの習慣</h3>
        <ul className="space-y-3">
          {result.advice.map((adv, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                style={{ backgroundColor: result.color }}
              >
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed">{adv}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[var(--color-primary-light)] rounded-2xl p-5 mb-6">
        <p className="text-[var(--color-primary)] font-bold text-sm mb-3">
          腸活についてもっと詳しく知りたい方は…
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Link href="/column/09" className="text-xs bg-white px-3 py-2 rounded-lg text-center font-medium hover:shadow transition-shadow">
            脳腸相関
          </Link>
          <Link href="/column/06" className="text-xs bg-white px-3 py-2 rounded-lg text-center font-medium hover:shadow transition-shadow">
            腸ー皮膚相関
          </Link>
          <Link href="/column/11" className="text-xs bg-white px-3 py-2 rounded-lg text-center font-medium hover:shadow transition-shadow">
            サプリの選び方
          </Link>
          <Link href="/column/03" className="text-xs bg-white px-3 py-2 rounded-lg text-center font-medium hover:shadow transition-shadow">
            お通じチェック
          </Link>
        </div>
      </div>

      <button
        onClick={handleReset}
        className="border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold px-8 py-3 rounded-full w-full hover:bg-[var(--color-primary-light)] transition-colors"
      >
        もう一度診断する
      </button>
    </div>
  );
}
