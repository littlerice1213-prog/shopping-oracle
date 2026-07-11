"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

type OracleResult = {
  name: string;
  fortune: string;
  suitable: string;
  notice: string;
  risk: string;
  reminder: string;
};

const oracleResults: Record<number, OracleResult> = {
  1: {
    name: "第一卦",
    fortune: "⭐⭐⭐⭐⭐",
    suitable:
      "✅ 可以放心購買。\n目前判斷力清晰，若事前做好規劃與比較，容易買到符合需求且價格合理的商品。",
    notice:
      "購買前仍建議多比較商品規格、價格及售後服務。若有值得信賴的專業人士或親友提供建議，不妨參考。",
    risk:
      "過於自信、沒有再次確認商品細節，可能錯過更好的方案。",
    reminder:
      "真正好的購物，不只是買得便宜，而是買得值得。貨比三家 做好功課後，自然有貴人相助，可安心出手。",
  },

  2: {
    name: "第二卦",
    fortune: "⭐⭐⭐⭐⭐",
    suitable:
      "✅ 適合購買。\n目前眼光敏銳，能分辨商品品質與價值。",
    notice:
      "確認保固、來源及售後服務，相信自己的判斷，也別忽略細節。",
    risk:
      "只看優惠而忽略品質，便宜未必划算。",
    reminder:
      "要非常注意買到的可能會是水貨、非正品。\n相信自己的眼光，只要來源可靠，這次購物多半能讓你滿意。",
  },

  3: {
    name: "第三卦",
    fortune: "⭐⭐",
    suitable:
      "❌ 建議暫緩購買。\n目前市場資訊混亂，現在下決定未必划算。",
    notice:
      "不要因限時優惠、直播促銷或他人催促而急著下單。",
    risk:
      "容易買到價格偏高或品質普通的商品，事後後悔。",
    reminder:
      "不是不能買，而是現在不是最好的時機，而且對方不是個好賣家或是介紹給你的人是小人，買錯不如別買，懂得等待也是智慧。",
  },

  4: {
    name: "第四卦",
    fortune: "⭐⭐⭐⭐",
    suitable:
      "✅ 可以購買。\n符合需求即可，不必追求完美。",
    notice:
      "成交前再次確認規格、價格、保固，不必過度受網路評論影響。",
    risk:
      "過度比較、猶豫不決，反而錯失適合商品。",
    reminder:
      "商品的小細節，你要再三確認，商品會符合你的需求、價格合理時，就安心做決定。",
  },

  5: {
    name: "第五卦",
    fortune: "⭐⭐⭐",
    suitable:
      "⚠️ 建議再等等。\n目前價格或時機尚未成熟。",
    notice:
      "持續觀察市場價格、優惠活動或新品資訊。",
    risk:
      "衝動買高價商品，之後卻遇到降價或新版上市。",
    reminder:
      "商品評價跟價格都很兩極!\n如果你是夏季要買這個商品不建議，在春季或是冬季購買，對你比較有利。",
  },

  6: {
    name: "第六卦",
    fortune: "⭐⭐⭐⭐",
    suitable:
      "✅ 可以購買，但請把握合理時機。",
    notice:
      "多留意市場價格變化，不必執著最低價。",
    risk:
      "過度等待最低價，反而錯失最佳入手機會。",
    reminder:
      "這個商品的價格起起落落的，需要仔細研究跟觀察，現在買時機有點不對。\n如果價格優惠是你能接受的，原則上就能敗家了哈。",
  },
};

export default function ResultPage() {
  return (
    <Suspense fallback={<ResultLoading />}>
      <ResultContent />
    </Suspense>
  );
}

function ResultContent() {
  const searchParams = useSearchParams();
  const number = Number(searchParams.get("number"));
  const result = oracleResults[number];

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf7f1] px-5 text-[#3f342c]">
        <div className="text-center">
          <p className="text-sm font-medium tracking-[0.35em] text-[#b76d2c]">
            SHOPPING ORACLE
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-[0.08em] text-[#8c5a32]">
            找不到神諭結果
          </h1>

          <p className="mt-4 leading-8 text-[#756456]">
            這次的神諭資料似乎沒有正確傳入，
            <br />
            請返回首頁重新占卜。
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#b9783f] bg-[#fffaf4] px-9 py-3 font-semibold tracking-[0.1em] text-[#95501f] shadow-[0_8px_24px_rgba(139,82,34,0.12)] transition hover:-translate-y-0.5 hover:bg-[#fff3e5]"
          >
            返回購物神諭
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbf7f1] px-5 py-12 text-[#3f342c] sm:py-16">
      {/* 背景柔光 */}
      <div className="pointer-events-none absolute left-[-170px] top-[100px] h-[430px] w-[430px] rounded-full bg-[#f5d9be]/30 blur-[110px]" />

      <div className="pointer-events-none absolute bottom-[-180px] right-[-160px] h-[480px] w-[480px] rounded-full bg-[#f6d8cc]/25 blur-[120px]" />

      <section className="relative z-10 mx-auto w-full max-w-2xl">
        {/* 結果頁標題 */}
        <header className="text-center">
          <p className="text-[13px] font-medium tracking-[0.4em] text-[#b76d2c] sm:text-[15px]">
            SHOPPING ORACLE
          </p>

          <h1 className="mt-3 text-[42px] font-bold tracking-[0.08em] text-[#8c5a32] sm:text-[54px]">
            購物神諭
          </h1>

          <p className="mt-8 text-[17px] tracking-[0.08em] text-[#806b5b]">
            你抽到的是
          </p>

          <h2 className="mt-3 text-[32px] font-bold tracking-[0.12em] text-[#9c450d] sm:text-[40px]">
            {result.name}
          </h2>
        </header>

        {/* 結果卡片 */}
        <div className="mt-10 overflow-hidden rounded-[30px] border border-[#ead5c0] bg-white/80 shadow-[0_20px_60px_rgba(120,73,32,0.12)] backdrop-blur-sm">
          {/* 整體運勢 */}
          <div className="border-b border-[#eedfd0] bg-[#fff9f2] px-6 py-8 text-center sm:px-9">
            <p className="text-[16px] font-bold tracking-[0.12em] text-[#8c5a32]">
              整體運勢
            </p>

            <p
              className="mt-4 text-[28px] leading-none sm:text-[34px]"
              aria-label={`整體運勢 ${result.fortune.length} 顆星`}
            >
              {result.fortune}
            </p>
          </div>

          <div className="space-y-0 px-6 sm:px-9">
            <ResultBlock
              title="適合購買嗎？"
              content={result.suitable}
              first
            />

            <ResultBlock
              title="需要注意什麼？"
              content={result.notice}
            />

            <ResultBlock
              title="容易踩雷的地方"
              content={result.risk}
            />

            <ResultBlock
              title="神諭提醒"
              content={result.reminder}
              highlight
            />
          </div>
        </div>

        {/* 返回首頁 */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#b9783f] bg-[#fffaf4] px-10 py-3 text-[17px] font-semibold tracking-[0.12em] text-[#95501f] shadow-[0_8px_24px_rgba(139,82,34,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#fff3e5] hover:shadow-[0_12px_30px_rgba(139,82,34,0.18)] active:translate-y-0"
          >
            再問一次購物神諭
          </Link>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-[#a08b7e]">
          神諭內容僅供娛樂與自我整理參考，
          <br className="sm:hidden" />
          實際購買仍請依需求與預算審慎判斷。
        </p>
      </section>
    </main>
  );
}

function ResultBlock({
  title,
  content,
  first = false,
  highlight = false,
}: {
  title: string;
  content: string;
  first?: boolean;
  highlight?: boolean;
}) {
  return (
    <section
      className={[
        "py-7 sm:py-8",
        first ? "" : "border-t border-[#eee1d5]",
      ].join(" ")}
    >
      <h3 className="text-[18px] font-bold tracking-[0.05em] text-[#8c5a32] sm:text-[20px]">
        {title}
      </h3>

      <p
        className={[
          "mt-3 whitespace-pre-line text-[16px] leading-8 sm:text-[17px]",
          highlight
            ? "rounded-2xl bg-[#fff7ed] px-5 py-4 font-medium text-[#74431e]"
            : "text-[#53483f]",
        ].join(" ")}
      >
        {content}
      </p>
    </section>
  );
}

function ResultLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbf7f1] px-5">
      <div className="text-center">
        <p className="animate-pulse text-lg font-semibold tracking-[0.12em] text-[#9c450d]">
          正在開啟購物神諭……
        </p>
      </div>
    </main>
  );
}