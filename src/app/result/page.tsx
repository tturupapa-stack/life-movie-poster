"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface MovieResult {
  title: string;
  genre: string;
  rating: string;
  tagline: string;
  synopsis: string;
  cast: {
    lead: string;
    supporting1: string;
    supporting2: string;
  };
  director_style: string;
  release_date: string;
  score: string;
  mood_color: string;
}

export default function ResultPage() {
  const router = useRouter();
  const posterRef = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState<MovieResult | null>(null);
  const [userName, setUserName] = useState("");
  const [showContent, setShowContent] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("movieResult");
    const storedName = sessionStorage.getItem("userName");
    if (!stored) {
      router.push("/create");
      return;
    }
    setResult(JSON.parse(stored));
    setUserName(storedName || "");
    setTimeout(() => setShowContent(true), 400);
  }, [router]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }, []);

  const getShareText = useCallback(() => {
    if (!result) return "";
    return `🎬 내 인생이 영화가 된다면?\n\n🎞 제목: ${result.title}\n🎭 장르: ${result.genre}\n💬 "${result.tagline}"\n\n🌟 주연: ${result.cast.lead}\n⭐ 평점: ★ ${result.score}\n🎬 감독: ${result.director_style} 풍\n\n나도 만들어보기 👉`;
  }, [result]);

  const handleShare = useCallback(
    async (platform: string) => {
      const shareText = getShareText();
      const shareUrl =
        typeof window !== "undefined" ? window.location.origin : "";

      switch (platform) {
        case "native":
          if (typeof navigator !== "undefined" && navigator.share) {
            try {
              await navigator.share({
                title: `${result?.title} - 내 인생 영화 포스터`,
                text: shareText,
                url: shareUrl,
              });
            } catch {
              // User cancelled share
            }
          } else {
            await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
            showToast("링크가 복사되었습니다!");
          }
          break;
        case "twitter":
          window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(
              shareText
            )}&url=${encodeURIComponent(shareUrl)}`,
            "_blank"
          );
          break;
        case "copy":
          await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
          showToast("클립보드에 복사되었습니다!");
          break;
      }
    },
    [result, getShareText, showToast]
  );

  if (!result) {
    return (
      <main className="min-h-screen bg-cinematic flex items-center justify-center">
        <div className="text-center">
          <div className="loader-cinematic mx-auto mb-4" />
          <p className="text-gray-500 text-sm">포스터를 불러오는 중...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cinematic relative overflow-hidden">
      {/* Dynamic ambient glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[250px] opacity-[0.12] pointer-events-none"
        style={{ backgroundColor: result.mood_color }}
      />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/[0.03] rounded-full blur-[180px] pointer-events-none" />

      {/* Toast notification */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 toast">
          <div className="bg-gold-500/90 text-black text-sm font-medium px-5 py-2.5 rounded-full shadow-lg backdrop-blur-sm">
            {toast}
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-lg mx-auto px-4 py-8">
        {/* Header */}
        <div
          className={`text-center mb-6 transition-all duration-700 ${
            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-gold-500/40 tracking-[0.25em] text-[10px] uppercase mb-2 font-mono">
            Now Presenting
          </p>
          <h1 className="text-lg font-bold text-white">
            <span className="text-gold-400">{userName}</span>님의 인생 영화
          </h1>
        </div>

        {/* Movie Poster Card */}
        <div
          ref={posterRef}
          className={`poster-card rounded-2xl overflow-hidden transition-all duration-1000 delay-200 ${
            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Top gradient accent bar */}
          <div
            className="h-1"
            style={{
              background: `linear-gradient(90deg, transparent, ${result.mood_color}, #d4a647, ${result.mood_color}, transparent)`,
            }}
          />

          {/* Poster visual area */}
          <div
            className="relative aspect-[3/4]"
            style={{
              background: `radial-gradient(ellipse at 50% 30%, ${result.mood_color}44 0%, transparent 60%),
                           linear-gradient(180deg, ${result.mood_color}22 0%, #060608 40%, ${result.mood_color}11 100%)`,
            }}
          >
            {/* Top info: Genre + Rating */}
            <div className="absolute top-5 left-5 right-5 flex justify-between items-start">
              <span className="genre-badge rounded-full uppercase">
                {result.genre}
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider">
                {result.rating}
              </span>
            </div>

            {/* Center: Title + Tagline */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-8">
                <h2 className="text-5xl sm:text-6xl font-black text-white mb-4 tracking-tight leading-none">
                  {result.title}
                </h2>
                <div className="divider-gold w-16 mx-auto mb-4" />
                <p className="text-gold-400/80 italic text-sm sm:text-base leading-relaxed">
                  &ldquo;{result.tagline}&rdquo;
                </p>
              </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/80 to-transparent" />

            {/* Bottom: Cast names */}
            <div className="absolute bottom-5 left-0 right-0 text-center">
              <p className="text-white/80 text-sm tracking-[0.15em] font-light">
                {result.cast.lead} · {result.cast.supporting1} · {result.cast.supporting2}
              </p>
            </div>
          </div>

          {/* Movie details section */}
          <div className="p-6 space-y-5">
            {/* Synopsis */}
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-2.5 font-mono">
                Synopsis
              </p>
              <p className="text-gray-300 text-[13px] leading-[1.8]">
                {result.synopsis}
              </p>
            </div>

            <div className="divider-gold" />

            {/* Cast detail */}
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-3 font-mono">
                Cast
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <span className="text-white font-medium">
                  {result.cast.lead}
                  <span className="text-gold-500/50 text-[10px] ml-1.5 font-normal">
                    주연
                  </span>
                </span>
                <span className="text-gray-400">{result.cast.supporting1}</span>
                <span className="text-gray-400">{result.cast.supporting2}</span>
              </div>
            </div>

            <div className="divider-gold" />

            {/* Director + Score row */}
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1.5 font-mono">
                  Director Style
                </p>
                <p className="text-gray-300 text-sm">
                  {result.director_style} 풍
                </p>
              </div>
              <div className="text-right">
                <p className="star-rating text-3xl font-black tracking-tight">
                  ★ {result.score}
                </p>
              </div>
            </div>

            <div className="divider-gold" />

            {/* Release date */}
            <div className="text-center py-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1.5 font-mono">
                Grand Opening
              </p>
              <p className="text-gold-400 text-sm tracking-[0.2em] font-medium">
                {result.release_date} 대개봉
              </p>
            </div>
          </div>

          {/* Bottom accent bar */}
          <div
            className="h-0.5"
            style={{
              background: `linear-gradient(90deg, transparent, ${result.mood_color}88, transparent)`,
            }}
          />
        </div>

        {/* Share Section */}
        <div
          className={`mt-10 space-y-5 transition-all duration-1000 delay-700 ${
            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-center text-gray-400 text-sm font-medium">
            내 영화 포스터를 공유하세요
          </p>

          <div className="flex gap-2.5 justify-center">
            <button
              onClick={() => handleShare("native")}
              className="flex-1 max-w-[130px] py-3 rounded-xl bg-[#FEE500] text-black text-sm font-semibold hover:bg-[#FDD835] transition-all hover:scale-[1.02] active:scale-100"
            >
              공유하기
            </button>
            <button
              onClick={() => handleShare("twitter")}
              className="flex-1 max-w-[130px] py-3 rounded-xl btn-secondary text-white text-sm font-medium"
            >
              𝕏 공유
            </button>
            <button
              onClick={() => handleShare("copy")}
              className="flex-1 max-w-[130px] py-3 rounded-xl btn-secondary text-white text-sm font-medium"
            >
              링크 복사
            </button>
          </div>

          <div className="divider-gold mt-8" />

          {/* CTA for friends */}
          <div className="text-center pt-4">
            <p className="text-gray-400 text-sm mb-5">
              친구의 인생도 영화로 만들어보세요
            </p>
            <Link href="/create">
              <button className="btn-gold text-black font-bold py-3.5 px-10 rounded-xl text-sm tracking-wide">
                🎬 친구 영화도 만들기
              </button>
            </Link>
          </div>

          {/* New movie for myself */}
          <div className="text-center pt-2">
            <Link href="/create">
              <button className="text-gray-500 text-xs hover:text-gray-300 transition-colors underline underline-offset-4 decoration-gray-700">
                다른 키워드로 다시 만들기
              </button>
            </Link>
          </div>

          {/* Footer */}
          <div className="text-center pt-10 pb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-gray-600 text-xs hover:text-gray-400 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              처음으로
            </Link>
            <p className="text-gray-800 text-[10px] mt-4">
              &copy; 2026 내 인생 영화 포스터
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
