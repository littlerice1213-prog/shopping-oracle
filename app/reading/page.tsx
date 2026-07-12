"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { shoppingOracleData } from "../../lib/shoppingOracleData";

function ReadingContent() {
  const searchParams = useSearchParams();
  const hexagramNumber = Number(searchParams.get("hexagram"));

  const oracle = shoppingOracleData.find(
    (item) => item.number === hexagramNumber
  );

  if (!oracle) {
    return <InvalidOracle />;
  }

  const filledStars = Math.max(
    0,
    Math.min(5, (oracle.fortune.match(/★/g) || []).length)
  );

  const decisionTone = getDecisionTone(oracle.purchaseAdvice);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6efe6] text-[#4d392e]">
      <BackgroundDecoration />

      <section className="relative z-10 mx-auto w-full max-w-[980px] px-4 py-10 sm:px-7 sm:py-14">
        {/* 頁首 */}
        <header className="text-center">
          <p className="text-[14px] font-medium tracking-[0.34em] text-[#a87952] sm:text-[15px]">
            I CHING SHOPPING ORACLE
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#c69a70]" />
            <span className="text-[16px] text-[#b98659]">✦</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#c69a70]" />
          </div>

          <p className="mt-5 font-serif text-[16px] tracking-[0.2em] text-[#917363] sm:text-[17px]">
            心念已定・神諭已成
          </p>

          {/* 第一層：卦名最大 */}
          <h1 className="mt-5 font-serif text-[42px] font-semibold leading-[1.25] tracking-[0.04em] text-[#51392d] sm:text-[58px]">
            第{oracle.number}卦・{oracle.name}
          </h1>
        </header>

        <article className="relative mt-9 overflow-hidden rounded-[34px] border border-white/90 bg-white/70 p-4 shadow-[0_28px_85px_rgba(87,61,42,.14)] backdrop-blur-sm sm:mt-11 sm:p-7">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#efd4aa]/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#d8ded5]/25 blur-3xl" />

          <div className="relative space-y-5">
            {/* 購買判定 */}
            <section className="rounded-[28px] border border-[#d9c5af]/65 bg-[linear-gradient(135deg,#fffdf9,#f7ecdd)] px-5 py-8 text-center shadow-[0_12px_32px_rgba(91,65,47,.07)] sm:px-9">
              {/* 輔助文字 */}
              <p className="text-[16px] font-medium tracking-[0.18em] text-[#957967] sm:text-[17px]">
                適合入手嗎？
              </p>

              <div
                className={`mx-auto mt-5 inline-flex min-h-[64px] items-center justify-center gap-3 rounded-full border px-7 py-4 shadow-md ${decisionTone.wrapper}`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[22px] font-bold ${decisionTone.icon}`}
                >
                  {decisionTone.symbol}
                </span>

                {/* 第二層：判定 */}
                <p className="font-serif text-[28px] font-semibold leading-[1.35] tracking-[0.04em] sm:text-[32px]">
                  {oracle.purchaseAdvice}
                </p>
              </div>
            </section>

            {/* 整體運勢 */}
            <section className="rounded-[28px] border border-[#d9c4aa]/65 bg-[#f8efe2]/92 px-5 py-8 text-center sm:px-9">
              <p className="text-[16px] font-medium tracking-[0.18em] text-[#957967] sm:text-[17px]">
                整體運勢
              </p>

              <div className="mt-5 flex justify-center gap-2 sm:gap-3">
                {Array.from({ length: 5 }).map((_, index) => {
                  const active = index < filledStars;

                  return (
                    <span
                      key={index}
                      className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border text-[30px] leading-none shadow-sm sm:h-[58px] sm:w-[58px] sm:text-[34px] ${
                        active
                          ? "border-[#d5a45e] bg-[linear-gradient(145deg,#fff0c3,#e7b565)] text-[#8a571f] shadow-[0_7px_17px_rgba(185,129,57,.23)]"
                          : "border-[#d8cbbb] bg-white/70 text-[#c9bcac]"
                      }`}
                    >
                      ★
                    </span>
                  );
                })}
              </div>

              <p className="mt-5 font-serif text-[17px] leading-8 tracking-[0.06em] text-[#8e705c] sm:text-[18px]">
                {getFortuneLabel(filledStars)}
              </p>
            </section>

            {/* 本卦神諭 */}
            <section className="relative overflow-hidden rounded-[30px] border border-[#b4855a]/50 bg-[linear-gradient(135deg,#6b4733,#8b6248_55%,#674430)] px-6 py-10 text-center shadow-[0_22px_55px_rgba(87,56,37,.22)] sm:px-12 sm:py-12">
              <div className="pointer-events-none absolute -right-14 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-12 h-52 w-52 rounded-full bg-[#eac695]/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-center gap-4">
                  <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#e4c396]/80 sm:w-24" />
                  <span className="text-[17px] text-[#efd3ab]">✦</span>
                  <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#e4c396]/80 sm:w-24" />
                </div>

                <p className="mt-5 text-[16px] font-medium tracking-[0.24em] text-[#e8cbaa] sm:text-[17px]">
                  本卦購物神諭
                </p>

                {/* 第二層：神諭標題 */}
                <h2 className="mt-4 font-serif text-[30px] font-semibold leading-[1.4] tracking-[0.08em] text-[#fff9f2] sm:text-[36px]">
                  此刻，神諭要你看見
                </h2>

                {/* 統一內文字級 */}
                <p className="mx-auto mt-7 max-w-3xl whitespace-pre-line font-serif text-[19px] leading-[2] text-[#fffaf4] sm:text-[21px]">
                  {oracle.coreMeaning}
                </p>

                <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#e4c396]/80 to-transparent" />

                <p className="mt-6 font-serif text-[17px] leading-8 text-[#ead3ba] sm:text-[18px]">
                  神諭看的不是商品好不好，
                  <br className="sm:hidden" />
                  而是它是否適合此刻的你。
                </p>
              </div>
            </section>

            {/* 內外卦 */}
            <div className="grid gap-5 md:grid-cols-2">
              <HexagramCard
                label="內卦"
                title="購物初心"
                content={oracle.innerHexagram}
                marker="心"
              />

              <HexagramCard
                label="外卦"
                title="外在局勢"
                content={oracle.outerHexagram}
                marker="境"
              />
            </div>

            {/* 收尾提醒 */}
            <section className="rounded-[28px] border border-[#d8c5b1]/65 bg-[#faf5ed]/95 px-6 py-8 text-center sm:px-10 sm:py-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a37d]/50 bg-white/85 font-serif text-[22px] text-[#805d46] shadow-sm">
                易
              </div>

              {/* 第三層：區塊標題 */}
              <h2 className="mt-5 font-serif text-[24px] font-semibold leading-[1.5] tracking-[0.08em] text-[#62483a] sm:text-[27px]">
                請把神諭帶回現實
              </h2>

              {/* 統一內文字級 */}
              <p className="mx-auto mt-5 max-w-2xl font-serif text-[19px] leading-[1.9] text-[#786255] sm:text-[20px]">
                喜歡一件商品，可以是開始；但最後的決定，仍要回到需求、預算、品質與實際使用。
              </p>

              {/* 輔助文字不再過小 */}
              <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#9a8577] sm:text-[16px]">
                本結果僅供娛樂與自我思考參考，不構成消費、財務或投資建議。
              </p>
            </section>
          </div>
        </article>

        <div className="mt-8 text-center sm:mt-10">
          <Link
            href="/"
            className="inline-flex min-h-[58px] items-center justify-center rounded-full border border-[#a68265]/50 bg-[#fffaf4]/90 px-9 py-4 font-serif text-[18px] tracking-[0.1em] text-[#654a3b] shadow-[0_8px_24px_rgba(91,65,47,.12)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_28px_rgba(91,65,47,.18)]"
          >
            再問一次購物神諭
          </Link>
        </div>
      </section>
    </main>
  );
}

function HexagramCard({
  label,
  title,
  content,
  marker,
}: {
  label: string;
  title: string;
  content: string;
  marker: string;
}) {
  return (
    <section className="rounded-[28px] border border-[#dac8b5]/65 bg-white/72 px-6 py-8 shadow-[0_12px_30px_rgba(88,63,45,.07)] sm:px-7">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#eee0cf] font-serif text-[22px] font-semibold text-[#775844] shadow-inner">
          {marker}
        </span>

        <div className="text-left">
          {/* 輔助文字 */}
          <p className="text-[15px] font-medium tracking-[0.18em] text-[#9a7d69] sm:text-[16px]">
            {label}
          </p>

          {/* 第三層：內外卦標題 */}
          <h2 className="mt-1 font-serif text-[24px] font-semibold leading-[1.4] tracking-[0.06em] text-[#5e4537] sm:text-[27px]">
            {title}
          </h2>
        </div>
      </div>

      <div className="mt-6 h-px w-full bg-gradient-to-r from-[#d1b79a]/65 to-transparent" />

      {/* 統一內文字級 */}
      <p className="mt-6 whitespace-pre-line font-serif text-[19px] leading-[1.95] text-[#705d50] sm:text-[20px]">
        {content}
      </p>
    </section>
  );
}

function getDecisionTone(advice: string) {
  if (advice.includes("✔")) {
    return {
      wrapper: "border-[#83a17f]/50 bg-[#edf5e9] text-[#496645]",
      icon:
        "bg-[#678662] text-white shadow-[0_5px_14px_rgba(77,112,72,.25)]",
      symbol: "✓",
    };
  }

  if (advice.includes("✘")) {
    return {
      wrapper: "border-[#b98977]/50 bg-[#f7e9e3] text-[#795044]",
      icon:
        "bg-[#9c6959] text-white shadow-[0_5px_14px_rgba(126,77,62,.22)]",
      symbol: "×",
    };
  }

  return {
    wrapper: "border-[#c79a5f]/50 bg-[#faf0dd] text-[#78572f]",
    icon:
      "bg-[#bd8944] text-white shadow-[0_5px_14px_rgba(159,108,43,.24)]",
    symbol: "△",
  };
}

function getFortuneLabel(stars: number) {
  switch (stars) {
    case 5:
      return "時機與條件相當有利";
    case 4:
      return "整體條件偏向順利";
    case 3:
      return "仍需確認關鍵條件";
    case 2:
      return "阻力較多，宜先觀察";
    default:
      return "目前不宜勉強行動";
  }
}

function InvalidOracle() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6efe6] text-[#4d392e]">
      <BackgroundDecoration />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-5 py-12 text-center">
        <p className="text-[14px] font-medium tracking-[0.3em] text-[#a17a5c] sm:text-[15px]">
          I CHING SHOPPING ORACLE
        </p>

        <h1 className="mt-6 font-serif text-[42px] font-semibold tracking-[0.06em] text-[#50392e] sm:text-[52px]">
          神諭尚未形成
        </h1>

        <p className="mt-7 max-w-md font-serif text-[19px] leading-9 text-[#756155] sm:text-[20px]">
          請先回到首頁，在心中默念想購買的商品，再點選中心太極完成起卦。
        </p>

        <Link
          href="/"
          className="mt-9 rounded-full border border-[#9c8067]/50 bg-white/75 px-8 py-4 font-serif text-[18px] tracking-[0.1em] text-[#654c3e] shadow-sm"
        >
          返回購物神諭
        </Link>
      </section>
    </main>
  );
}

function BackgroundDecoration() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_50%_12%,rgba(255,255,255,.98),transparent_34%),linear-gradient(rgba(112,86,62,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(112,86,62,.03)_1px,transparent_1px)] [background-size:auto,32px_32px,32px_32px]" />

      <div className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="pointer-events-none absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-rose-200/18 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-20 h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-[#b99f86]/10" />

      <div className="pointer-events-none absolute left-1/2 top-28 h-[490px] w-[490px] -translate-x-1/2 rounded-full border border-dashed border-[#b99f86]/10" />
    </>
  );
}

export default function ReadingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f6efe6]">
          <p className="animate-pulse font-serif text-[19px] tracking-[0.16em] text-[#766256]">
            神諭顯現中……
          </p>
        </main>
      }
    >
      <ReadingContent />
    </Suspense>
  );
}