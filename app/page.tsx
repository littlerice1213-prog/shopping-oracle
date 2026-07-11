"use client";

import { useRouter } from "next/navigation";
import Wheel from "./components/Wheel";

export default function HomePage() {
  const router = useRouter();

  const handleResult = (number: number) => {
    router.push(`/result?number=${number}`);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fbf7f1] text-[#3f342c]">
      {/* 背景柔光 */}
      <div className="pointer-events-none absolute left-[-180px] top-[120px] h-[420px] w-[420px] rounded-full bg-[#f5d9be]/25 blur-[110px]" />

      <div className="pointer-events-none absolute right-[-180px] top-[360px] h-[440px] w-[440px] rounded-full bg-[#f6d8cc]/25 blur-[120px]" />

      {/* 背景裝飾 */}
      <div className="pointer-events-none absolute left-[7%] top-[26%] text-2xl opacity-20">
        ✦
      </div>

      <div className="pointer-events-none absolute right-[9%] top-[20%] text-xl opacity-20">
        ✧
      </div>

      <div className="pointer-events-none absolute bottom-[18%] left-[10%] text-xl opacity-15">
        ✧
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[780px] flex-col items-center px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:pt-8">
        {/* 英文標題 */}
        <p className="text-center text-[11px] font-medium tracking-[0.42em] text-[#b76d2c] sm:text-[13px]">
          SHOPPING ORACLE
        </p>

        {/* 主標題 */}
        <h1 className="mt-2 text-center text-[38px] font-bold leading-tight tracking-[0.08em] text-[#8c5a32] sm:text-[48px] lg:text-[52px]">
          購物神諭
        </h1>

        {/* 文案一 */}
        <div className="mt-8 space-y-1 text-center text-[15px] leading-[1.85] text-[#3d3935] sm:mt-9 sm:text-[18px]">
          <p>有些商品，不是買不起，而是還不到時候。</p>
          <p>有些東西，不是一定要買，而是值得再想一想。</p>
        </div>

        {/* 文案二 */}
        <div className="mt-6 space-y-1 text-center text-[15px] leading-[1.85] text-[#3d3935] sm:mt-7 sm:text-[18px]">
          <p>請在心中默念你想購買的商品，</p>
          <p>當心意已定，依照第一直覺點選神諭盤。</p>
        </div>

        {/* 神諭文案 */}
        <p className="mt-6 text-center text-[17px] font-semibold tracking-[0.1em] text-[#9c450d] sm:mt-7 sm:text-[20px]">
          心念所至，即是神諭。
        </p>

        {/* 神諭轉盤 */}
        <div className="mt-10 w-full sm:mt-11">
          <Wheel onResult={handleResult} />
        </div>
      </section>
    </main>
  );
}