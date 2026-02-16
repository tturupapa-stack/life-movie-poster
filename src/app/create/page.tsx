"use client";

import { useState, useEffect, useCallback, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const GENRES = [
  { value: "로맨스", emoji: "💕", desc: "사랑 이야기" },
  { value: "액션", emoji: "💥", desc: "역동적인 삶" },
  { value: "코미디", emoji: "😂", desc: "웃음이 있는" },
  { value: "드라마", emoji: "🎭", desc: "깊은 감동" },
  { value: "스릴러", emoji: "🔪", desc: "긴장감 넘치는" },
  { value: "SF", emoji: "🚀", desc: "미래지향적" },
];

const LOADING_MESSAGES = [
  "AI 감독이 스토리 구조를 정리하고 있습니다...",
  "시네마틱 무드 컬러를 조율하고 있습니다...",
  "포스터 타이포그래피를 배치하고 있습니다...",
  "태그라인과 크레딧을 다듬고 있습니다...",
];

export default function CreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [loadingSeconds, setLoadingSeconds] = useState(0);
  const [form, setForm] = useState({
    name: "",
    age: "",
    job: "",
    keyword1: "",
    keyword2: "",
    keyword3: "",
    genre: "",
  });

  const isFormValid =
    form.name.trim() &&
    form.age.trim() &&
    form.job.trim() &&
    form.keyword1.trim() &&
    form.keyword2.trim() &&
    form.keyword3.trim() &&
    form.genre;

  useEffect(() => {
    if (!loading) return;
    const interval = setInterval(() => {
      setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (!loading) return;
    const timer = setInterval(() => {
      setLoadingSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [loading]);

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isFormValid || loading) return;
    setLoading(true);
    setLoadingMsgIndex(0);
    setLoadingSeconds(0);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.error || "Generation failed");
      }

      const data = await res.json();
      sessionStorage.setItem("movieResult", JSON.stringify(data));
      sessionStorage.setItem("userName", form.name);
      router.push("/result");
    } catch (err) {
      const message = err instanceof Error ? err.message : "알 수 없는 오류";
      alert(`영화 포스터 생성 중 오류가 발생했습니다.\n${message}\n\n다시 시도해주세요.`);
      setLoading(false);
    }
  }, [form, isFormValid, loading, router]);

  return (
    <main className="min-h-screen bg-cinematic relative">
      {/* Ambient glow */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-500/[0.03] rounded-full blur-[180px] pointer-events-none" />

      {/* Loading overlay */}
      {loading && (
        <div
          className="fixed inset-0 z-50 loading-overlay flex flex-col items-center justify-center"
          role="status"
          aria-live="polite"
          aria-label="영화 포스터 생성 중"
        >
          <div className="cinema-strip mb-8" aria-hidden="true">
            <div className="cinema-strip-track">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="cinema-strip-hole" />
              ))}
            </div>
          </div>
          <div className="relative mb-8">
            {/* Film reel animation */}
            <div className="w-20 h-20 border-2 border-gold-500/20 border-t-gold-500 rounded-full animate-spin" aria-hidden="true" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl" aria-hidden="true">🎬</span>
            </div>
          </div>
          <p className="text-white text-lg font-medium mb-3">영화 제작 중</p>
          <p
            key={loadingMsgIndex}
            className="text-gold-400/70 text-sm loading-message"
          >
            {LOADING_MESSAGES[loadingMsgIndex]}
          </p>
          <p className="mt-2 text-xs text-red-500/80 font-medium tracking-[0.16em] uppercase">
            Recording... {String(Math.floor(loadingSeconds / 60)).padStart(2, "0")}:
            {String(loadingSeconds % 60).padStart(2, "0")}
          </p>
          <div className="mt-8 flex gap-1.5">
            {LOADING_MESSAGES.map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === loadingMsgIndex ? "bg-gold-500 w-4" : "bg-gray-700"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="relative z-10 pt-6 pb-2 px-4">
        <div className="max-w-lg mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-gray-500 text-sm hover:text-gray-300 transition-colors"
            aria-label="홈으로 돌아가기"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            처음으로
          </Link>
        </div>
      </div>

      <div className="relative z-10 max-w-lg mx-auto px-4 pb-24">
        {/* Title */}
        <div className="text-center mb-10 pt-4">
          <p className="text-gold-500/40 tracking-[0.25em] text-[10px] uppercase mb-2 font-mono">
            Casting Call
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            당신의 <span className="text-gold-400">이야기</span>를 들려주세요
          </h1>
          <p className="text-gray-500 text-sm">
            아래 정보를 입력하면 AI 감독이 영화를 만들어 드립니다
          </p>
        </div>

        <form className="space-y-7" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm text-gray-300 mb-2 font-medium">
              이름 <span className="text-gold-500/70 text-xs ml-1">필수</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="홍길동"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3.5 rounded-xl text-sm"
              maxLength={20}
              aria-label="이름 입력"
            />
          </div>

          {/* Age + Job */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="age" className="block text-sm text-gray-300 mb-2 font-medium">
                나이 <span className="text-gold-500/70 text-xs ml-1">필수</span>
              </label>
              <input
                id="age"
                type="number"
                placeholder="28"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl text-sm"
                min={1}
                max={120}
                aria-label="나이 입력"
              />
            </div>
            <div>
              <label htmlFor="job" className="block text-sm text-gray-300 mb-2 font-medium">
                직업 <span className="text-gold-500/70 text-xs ml-1">필수</span>
              </label>
              <input
                id="job"
                type="text"
                placeholder="개발자"
                value={form.job}
                onChange={(e) => setForm({ ...form, job: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl text-sm"
                maxLength={20}
                aria-label="직업 입력"
              />
            </div>
          </div>

          {/* Keywords */}
          <div>
            <label className="block text-sm text-gray-300 mb-2 font-medium">
              내 인생을 표현하는 키워드 3개{" "}
              <span className="text-gold-500/70 text-xs ml-1">필수</span>
            </label>
            <p className="text-gray-600 text-xs mb-3">
              떠오르는 단어를 자유롭게 입력해주세요
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { key: "keyword1" as const, ph: "여행" },
                { key: "keyword2" as const, ph: "도전" },
                { key: "keyword3" as const, ph: "사랑" },
              ].map(({ key, ph }) => (
                <div key={key}>
                  <label htmlFor={key} className="sr-only">
                    키워드 {key.slice(-1)}
                  </label>
                  <input
                    id={key}
                    type="text"
                    placeholder={ph}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-3.5 rounded-xl text-sm text-center"
                    maxLength={10}
                    aria-label={`키워드 ${key.slice(-1)} 입력`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Genre */}
          <div>
            <label className="block text-sm text-gray-300 mb-3 font-medium">
              인생 장르 <span className="text-gold-500/70 text-xs ml-1">필수</span>
            </label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {GENRES.map((g) => (
                <button
                  type="button"
                  key={g.value}
                  onClick={() => setForm({ ...form, genre: g.value })}
                  className={`py-4 px-3 min-h-[80px] rounded-xl text-center transition-all duration-200 border ${
                    form.genre === g.value
                      ? "border-gold-500/60 bg-gold-500/10 text-gold-400 shadow-[0_0_20px_rgba(212,166,71,0.1)]"
                      : "border-white/[0.06] bg-white/[0.03] text-gray-400 hover:border-white/[0.12] hover:bg-white/[0.06]"
                  }`}
                  aria-label={`${g.value} 장르 선택`}
                  aria-pressed={form.genre === g.value}
                >
                  <span className="text-xl block mb-0.5" aria-hidden="true">{g.emoji}</span>
                  <span className="text-xs font-medium">{g.value}</span>
                  <span className="text-[10px] text-gray-600 block mt-0.5">
                    {g.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="divider-gold" />

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-4 rounded-xl font-bold text-base tracking-wide transition-all duration-300 ${
              isFormValid && !loading
                ? "btn-gold text-black"
                : "bg-white/[0.04] text-gray-600 cursor-not-allowed border border-white/[0.06]"
            }`}
            aria-label="내 인생 영화 포스터 생성하기"
          >
            🎬 내 인생 영화 포스터 생성하기
          </button>
        </form>
      </div>
    </main>
  );
}
