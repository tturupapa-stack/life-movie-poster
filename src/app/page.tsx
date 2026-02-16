"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SAMPLE_POSTERS = [
  {
    title: "서른의 온도",
    genre: "드라마",
    tagline: "세상이 정해준 길 위에서, 나는 처음으로 멈춰 섰다",
    rating: "★ 4.7",
    director: "이창동",
    cast: "박보영 · 류준열",
    color: "#2a1f3d",
  },
  {
    title: "퇴사 런웨이",
    genre: "코미디",
    tagline: "사표는 던졌고, 통장은 텅 비었다",
    rating: "★ 4.5",
    director: "최동훈",
    cast: "마동석 · 이정은",
    color: "#3d2a1f",
  },
  {
    title: "밤의 코드",
    genre: "스릴러",
    tagline: "새벽 3시, 버그 하나가 세계를 멈춘다",
    rating: "★ 4.8",
    director: "박찬욱",
    cast: "이정재 · 전지현",
    color: "#1f2a3d",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="bg-cinematic relative overflow-hidden">
      {/* Ambient light effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gold-500/[0.03] rounded-full blur-[200px] pointer-events-none" aria-hidden="true" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/[0.05] rounded-full blur-[180px] pointer-events-none" aria-hidden="true" />

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* Film strip decoration - top */}
        <div className="absolute top-6 left-0 right-0 overflow-hidden h-5 opacity-[0.12]">
          <div className="flex gap-1.5 justify-center">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-3.5 border border-gold-500/40 rounded-[2px] flex-shrink-0"
              />
            ))}
          </div>
        </div>

        <div
          className={`transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-gold-500/50 tracking-[0.35em] text-[10px] uppercase mb-6 font-mono">
            A Film by AI Director
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 text-gold-shimmer leading-[1.1] tracking-tight">
            내 인생
            <br />
            영화 포스터
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-gray-300 text-lg sm:text-xl mb-2 max-w-md font-light">
            당신의 인생이 영화가 된다면?
          </p>
          <p className="text-gray-500 text-sm mb-12 max-w-sm">
            AI가 당신만의 시네마틱한 영화 포스터를 만들어 드립니다
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Link
            href="/create"
            className="inline-flex items-center justify-center btn-gold text-black font-bold py-4 px-12 rounded-xl text-lg tracking-wide"
            aria-label="내 인생 영화 만들기 시작"
          >
            내 인생 영화 만들기
          </Link>
          <p className="text-gray-600 text-xs mt-5 tracking-wide">
            30초면 완성 · 무료
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 flex flex-col items-center gap-2 text-gray-600" aria-hidden="true">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold-500/30 to-transparent" />
        </div>
      </section>

      {/* Example Posters Section */}
      <section className="relative z-10 py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold-500/40 tracking-[0.25em] text-[10px] uppercase mb-3 font-mono">
              Now Showing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              이런 포스터가 만들어져요
            </h2>
            <div className="divider-gold w-24 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAMPLE_POSTERS.map((poster, index) => (
              <div
                key={index}
                className="poster-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-500 group"
                role="img"
                aria-label={`샘플 영화 포스터, 제목 ${poster.title}, 장르 ${poster.genre}, 태그라인 ${poster.tagline}, 감독 ${poster.director}, 출연 ${poster.cast}, 평점 ${poster.rating}`}
              >
                {/* Top color bar */}
                <div
                  className="h-1"
                  style={{
                    background: `linear-gradient(90deg, ${poster.color}, #d4a647, ${poster.color})`,
                  }}
                />

                {/* Poster visual area */}
                <div
                  className="aspect-[3/4] relative flex items-end overflow-hidden"
                  style={{
                    background: `linear-gradient(160deg, ${poster.color}66 0%, #0a0a0a 60%, ${poster.color}33 100%)`,
                  }}
                >
                  {/* Genre + Rating */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <span className="genre-badge rounded-full uppercase">
                      {poster.genre}
                    </span>
                    <span className="star-rating text-xs">{poster.rating}</span>
                  </div>

                  {/* Title centered */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-6">
                      <h3 className="text-4xl font-black text-white mb-2 tracking-tight">
                        {poster.title}
                      </h3>
                      <div className="divider-gold w-12 mx-auto mb-2" />
                      <p className="text-gold-400/80 text-xs italic">
                        &ldquo;{poster.tagline}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Bottom gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a14] to-transparent" />
                </div>

                {/* Credits */}
                <div className="p-4 space-y-1.5">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">
                      <span className="text-gray-400">감독</span> {poster.director} 풍
                    </span>
                    <span className="text-gray-500">
                      <span className="text-gray-400">출연</span> {poster.cast}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 py-24 px-4 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-snug">
            당신의 이야기가
            <br />
            <span className="text-gold-400">스크린에 올라갈 차례</span>
          </h2>
          <p className="text-gray-500 mb-10 text-sm">
            이름, 키워드 3개, 장르만 선택하면 끝
          </p>
          <Link
            href="/create"
            className="inline-flex items-center justify-center btn-gold text-black font-bold py-4 px-12 rounded-xl text-lg tracking-wide"
            aria-label="지금 만들기 시작"
          >
            지금 만들기
          </Link>
        </div>

        {/* Film strip - bottom */}
        <div className="mt-24 flex justify-center gap-1.5 opacity-[0.08]">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="w-2.5 h-3.5 border border-gold-500/40 rounded-[2px]"
            />
          ))}
        </div>
        <p className="text-gray-700 text-[10px] mt-8 tracking-wide">
          &copy; 2026 내 인생 영화 포스터. Made with AI.
        </p>
      </section>
    </main>
  );
}
