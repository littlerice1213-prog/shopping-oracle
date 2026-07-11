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
      <div className="pointer-events-none absolute left-[-180px] top-[180px] h-[480px] w-[480px] rounded-full bg-[#f5d9be]/25 blur-[110px]" />

      <div className="pointer-events-none absolute right-[-180px] top-[420px] h-[480px] w-[480px] rounded-full bg-[#f6d8cc]/25 blur-[120px]" />

      {/* 小裝飾 */}
      <div className="pointer-events-none absolute left-[8%] top-[28%] text-3xl opacity-25">
        ✦
      </div>

      <div className="pointer-events-none absolute right-[10%] top-[22%] text-2xl opacity-20">
        ✧
      </div>

      <div className="pointer-events-none absolute left-[12%] top-[68%] text-xl opacity-20">
        ✦
      </div>

      <div className="pointer-events-none absolute right-[8%] top-[72%] text-3xl opacity-20">
        ✧
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        {/* 英文標題 */}
        <p className="mb-3 text-center text-[20px] font-medium tracking-[0.48em] text-[#b76d2c] sm:text-[16px]">
          SHOPPING ORACLE
        </p>

        {/* 主標題 */}
        <h1 className="text-center text-[40px] font-bold leading-tight tracking-[0.08em] text-[#8c5a32] sm:text-[64px]">
          購物神諭
        </h1>

        {/* 首頁文案 */}
        <div className="mt-12 space-y-2 text-center text-[17px] leading-[1.9] text-[#3d3935] sm:mt-14 sm:text-[22px]">
          <p>有些商品，不是買不起，而是還不到時候。</p>
          <p>有些東西，不是一定要買，而是值得再想一想。</p>

          <p>請在心中默念你想購買的商品，</p>
          <p>當心意已定，依照第一直覺點選神諭盤。</p>
        </div>

        <p className="mt-8 text-center text-[30px] font-semibold tracking-[0.12em] text-[#9c450d] sm:text-[23px]">
          心念所至，即是神諭。
        </p>

        {/* 神諭轉盤 */}
        <div className="mt-14 w-full">
          <Wheel onResult={handleResult} />
        </div>
      </section>
    </main>
  );
}