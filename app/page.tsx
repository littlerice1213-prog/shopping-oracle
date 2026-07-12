"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const SHOW_FORMED_DELAY = 1200;
const GO_TO_RESULT_DELAY = 2600;

export default function HomePage() {
  const router = useRouter();
  const timers = useRef<number[]>([]);

  const [isSpinning, setIsSpinning] = useState(false);
  const [isFormed, setIsFormed] = useState(false);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const castOracle = () => {
    if (isSpinning) return;

    const hexagramNumber = Math.floor(Math.random() * 64) + 1;
    const extraRotation = 2160 + Math.floor(Math.random() * 720);

    setIsSpinning(true);
    setIsFormed(false);
    setRotation((current) => current + extraRotation);

    const formedTimer = window.setTimeout(() => {
      setIsFormed(true);
    }, SHOW_FORMED_DELAY);

    const resultTimer = window.setTimeout(() => {
      router.push(`/reading?hexagram=${hexagramNumber}`);
    }, GO_TO_RESULT_DELAY);

    timers.current.push(formedTimer, resultTimer);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f1e8] text-[#4c382d]">
      <Background />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-20">
        <header>
          <p className="text-[11px] tracking-[0.42em] text-[#a87850] sm:text-xs">
            I CHING SHOPPING ORACLE
          </p>

          <h1 className="mt-4 font-serif text-[46px] font-semibold leading-none tracking-[0.12em] text-[#5b4030] sm:text-[68px]">
            購物神諭
          </h1>

          <div className="mx-auto mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#c9a477]" />
            <span className="text-sm text-[#b98959]">✦</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#c9a477]" />
          </div>
        </header>

        <div className="mt-7 font-serif text-[17px] leading-9 text-[#70594a] sm:text-[19px]">
          <p>有些商品，不是買不起，而是還不到時候。</p>
          <p>有些東西，不是一定要買，而是值得再想一想。</p>
        </div>

        <div className="mt-6 font-serif text-[15px] leading-8 text-[#947967] sm:text-[17px]">
          <p>請在心中默念你想購買的商品。</p>
          <p>當心意已定，點選中心太極。</p>
        </div>

        <div className="relative mt-9 flex h-[min(78vw,470px)] w-[min(78vw,470px)] items-center justify-center sm:mt-11">
          <div
            className={`pointer-events-none absolute inset-[4%] rounded-full bg-[#d9ae72]/20 blur-3xl transition-all duration-700 ${
              isSpinning ? "scale-110 opacity-100" : "opacity-70"
            }`}
          />

          <button
            type="button"
            onClick={castOracle}
            disabled={isSpinning}
            aria-label="點擊太極開始購物神諭"
            className="group relative flex h-full w-full items-center justify-center rounded-full outline-none transition-transform duration-300 hover:scale-[1.025] focus-visible:ring-4 focus-visible:ring-[#c8a178]/30 disabled:cursor-default disabled:hover:scale-100"
          >
            <div
              className="absolute inset-[2%] rounded-full transition-transform duration-[2200ms] ease-[cubic-bezier(.12,.75,.16,1)]"
              style={{
                transform: `rotate(${rotation}deg)`,
              }}
            >
              {/* 外圍金框 */}
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#80502f,#d5a35c,#f0d296,#a6713f,#d6ad72,#7e4e2e)] p-[7px] shadow-[0_28px_70px_rgba(92,57,34,.22)]">
                <div className="h-full w-full rounded-full bg-[#f8efe2]" />
              </div>

              {/* 內部暖色盤面 */}
              <div className="absolute inset-[5%] rounded-full border border-[#dfc29a] bg-[radial-gradient(circle_at_50%_45%,#fffaf3_0%,#f2e2cc_60%,#e3c49c_100%)]" />

              <div className="absolute inset-[11%] rounded-full border-[2px] border-[#c79a62]/70" />
              <div className="absolute inset-[18%] rounded-full border border-[#d8b88f]/75" />
              <div className="absolute inset-[26%] rounded-full border border-[#e1cab0]/90" />

              {/* 十二個金色圓章 */}
              {Array.from({ length: 12 }).map((_, index) => (
                <span
                  key={index}
                  className="absolute left-1/2 top-1/2 flex h-6 w-6 items-center justify-center rounded-full border border-[#b87f42] bg-[linear-gradient(145deg,#f8dda7,#c88d49)] shadow-[0_3px_8px_rgba(116,73,34,.22)]"
                  style={{
                    transform: `
                      translate(-50%, -50%)
                      rotate(${index * 30}deg)
                      translateY(-205px)
                    `,
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fff5dc]" />
                </span>
              ))}

              {/* 八方短金線 */}
              {Array.from({ length: 8 }).map((_, index) => (
                <span
                  key={index}
                  className="absolute left-1/2 top-1/2 h-[18%] w-[3px] rounded-full bg-gradient-to-t from-[#c08c52]/20 to-[#a66d36]/70"
                  style={{
                    transform: `
                      translate(-50%, -100%)
                      rotate(${index * 45}deg)
                    `,
                    transformOrigin: "bottom center",
                  }}
                />
              ))}
            </div>

            {/* 太極中心座 */}
            <div
              className={`absolute flex h-[46%] w-[46%] items-center justify-center rounded-full border-[7px] border-[#f8ecdc] bg-[#ead5bb] shadow-[0_16px_38px_rgba(80,52,34,.2),inset_0_0_0_2px_rgba(170,118,70,.28)] transition-all duration-500 ${
                isSpinning
                  ? "scale-105 shadow-[0_0_60px_rgba(208,155,86,.5),0_16px_38px_rgba(80,52,34,.22)]"
                  : "group-hover:scale-[1.04]"
              }`}
            >
              <div className="absolute inset-[6%] rounded-full border border-[#b7834d]/45" />

              <div
                className={`relative h-[75%] w-[75%] overflow-hidden rounded-full shadow-[0_8px_22px_rgba(67,43,30,.2)] transition-transform duration-[1800ms] ease-out ${
                  isSpinning ? "rotate-[1080deg]" : ""
                }`}
              >
                <div className="absolute inset-0 bg-[#f8f1e7]" />
                <div className="absolute left-0 top-0 h-full w-1/2 bg-[#493d36]" />
                <div className="absolute left-1/4 top-0 h-1/2 w-1/2 rounded-full bg-[#493d36]" />
                <div className="absolute bottom-0 left-1/4 h-1/2 w-1/2 rounded-full bg-[#f8f1e7]" />

                <div className="absolute left-1/2 top-1/4 h-[11%] w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f8f1e7]" />

                <div className="absolute left-1/2 top-3/4 h-[11%] w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#493d36]" />
              </div>
            </div>
          </button>
        </div>

        <div className="mt-8 min-h-[92px]">
          {!isSpinning && (
            <>
              <p className="font-serif text-[22px] tracking-[0.18em] text-[#654938] sm:text-[25px]">
                心念所至，即是神諭
              </p>

              <p className="mt-3 text-[15px] tracking-[0.08em] text-[#9a7b66] sm:text-base">
                點一下中心太極
              </p>
            </>
          )}

          {isSpinning && !isFormed && (
            <p className="animate-pulse font-serif text-[24px] tracking-[0.24em] text-[#73533e]">
              心念已定。
            </p>
          )}

          {isFormed && (
            <div>
              <p className="font-serif text-[22px] tracking-[0.22em] text-[#654938]">
                心念已定。
              </p>

              <p className="mt-3 font-serif text-[30px] tracking-[0.24em] text-[#654938]">
                神諭已成。
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function Background() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(112,83,57,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(112,83,57,.025)_1px,transparent_1px)] [background-size:36px_36px]" />

      <div className="pointer-events-none absolute left-1/2 top-16 h-[580px] w-[580px] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 top-36 h-80 w-80 rounded-full bg-[#e9c995]/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-24 h-80 w-80 rounded-full bg-[#d9b99d]/20 blur-3xl" />
    </>
  );
}