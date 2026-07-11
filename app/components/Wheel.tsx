"use client";

import { useRef, useState } from "react";

type WheelProps = {
  onResult: (number: number) => void;
};

const SPIN_DURATION = 3800;
const RESULT_WAIT_DURATION = 800;
const SLICE_ANGLE = 60;

const wheelItems = [
  { number: 1, angle: 0 },
  { number: 2, angle: 60 },
  { number: 3, angle: 120 },
  { number: 4, angle: 180 },
  { number: 5, angle: 240 },
  { number: 6, angle: 300 },
];

export default function Wheel({ onResult }: WheelProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(
    null
  );

  const rotationRef = useRef(0);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedNumber(null);

    const result = Math.floor(Math.random() * 6) + 1;
    const resultAngle = (result - 1) * SLICE_ANGLE;

    const currentAngle =
      ((rotationRef.current % 360) + 360) % 360;

    const targetAngle = (360 - resultAngle) % 360;

    let remainingAngle = targetAngle - currentAngle;

    if (remainingAngle < 0) {
      remainingAngle += 360;
    }

    const extraRounds = 6 * 360;

    const nextRotation =
      rotationRef.current + extraRounds + remainingAngle;

    rotationRef.current = nextRotation;
    setRotation(nextRotation);

    window.setTimeout(() => {
      setSelectedNumber(result);
      setIsSpinning(false);

      window.setTimeout(() => {
        onResult(result);
      }, RESULT_WAIT_DURATION);
    }, SPIN_DURATION);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* 轉盤區域 */}
      <div className="relative flex w-full justify-center">
        {/* 固定指針 */}
        <div className="pointer-events-none absolute left-1/2 top-[-18px] z-50 -translate-x-1/2 sm:top-[-21px]">
          <div className="flex flex-col items-center">
            <div className="h-6 w-6 rounded-full border-[3px] border-[#be7c16] bg-[#fff9df] shadow-[0_0_16px_rgba(255,198,62,0.9)] sm:h-7 sm:w-7 sm:border-[4px]" />

            <div
              className="h-0 w-0 drop-shadow-[0_5px_4px_rgba(91,48,6,0.35)]"
              style={{
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderTop: "27px solid #e1a12a",
              }}
            />
          </div>
        </div>

        {/* 轉盤尺寸：
            手機最大 88vw
            平板 460px
            桌機 490px
        */}
        <div
          className={[
            "relative aspect-square w-[min(88vw,430px)] rounded-full",
            "sm:w-[460px] lg:w-[490px]",
            "transition-transform duration-300",
            isSpinning ? "scale-[1.01]" : "",
          ].join(" ")}
        >
          {/* 外部光暈 */}
          <div className="pointer-events-none absolute inset-[-16px] rounded-full bg-[#f3b044]/25 blur-2xl sm:inset-[-20px]" />

          {/* 固定金色外框 */}
          <div className="relative h-full w-full rounded-full border-[6px] border-[#b86410] bg-gradient-to-br from-[#f6b833] via-[#d47717] to-[#8f390b] p-[10px] shadow-[0_22px_55px_rgba(123,62,13,0.28),0_0_30px_rgba(255,179,48,0.3)] sm:border-[8px] sm:p-[14px]">
            {/* 固定燈泡 */}
            <div className="pointer-events-none absolute inset-0 z-40 rounded-full">
              {Array.from({ length: 30 }).map((_, index) => {
                const angle = (index / 30) * 360;
                const radians = (angle * Math.PI) / 180;
                const radius = 46.5;

                const left = 50 + radius * Math.sin(radians);
                const top = 50 - radius * Math.cos(radians);

                return (
                  <span
                    key={index}
                    className={[
                      "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                      "h-[7px] w-[7px] sm:h-[10px] sm:w-[10px]",
                      "border border-[#f1c162]",
                      index % 5 === 0
                        ? "bg-[#bdefff] shadow-[0_0_8px_#83e2ff]"
                        : "bg-[#fffce3] shadow-[0_0_8px_#fff1a0]",
                    ].join(" ")}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                    }}
                  />
                );
              })}
            </div>

            {/* 盤面容器 */}
            <div className="relative h-full w-full rounded-full">
              {/* 會旋轉的盤面 */}
              <div
                className="pointer-events-none relative h-full w-full overflow-hidden rounded-full border-[3px] border-[#f4c85c] shadow-inner sm:border-[5px]"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning
                    ? `transform ${SPIN_DURATION}ms cubic-bezier(0.12, 0.68, 0.18, 1)`
                    : "none",
                }}
              >
                {/* 六色色塊 */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(" +
                      "from -30deg," +
                      "#ef3424 0deg 60deg," +
                      "#ff8617 60deg 120deg," +
                      "#f4c718 120deg 180deg," +
                      "#38a837 180deg 240deg," +
                      "#087bc9 240deg 300deg," +
                      "#8141b2 300deg 360deg" +
                      ")",
                  }}
                />

                {/* 圓形紋路 */}
                <div
                  className="absolute inset-0 rounded-full opacity-20 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "repeating-radial-gradient(circle at center, transparent 0 8px, rgba(255,255,255,0.18) 9px, transparent 11px)",
                  }}
                />

                {/* 高光陰影 */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_22%,rgba(255,255,255,0.34),transparent_34%,rgba(71,21,0,0.13)_100%)]" />

                {/* 分隔線 */}
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="absolute left-1/2 top-1/2 h-[50%] w-[2px] origin-top bg-[#f8d274] shadow-[0_0_2px_rgba(83,39,5,0.75)]"
                    style={{
                      transform: `rotate(${index * 60 - 30}deg)`,
                    }}
                  />
                ))}

                {/* 六個號碼 */}
                {wheelItems.map(({ number, angle }) => {
                  const radians = (angle * Math.PI) / 180;
                  const radius = 34;

                  const left = 50 + radius * Math.sin(radians);
                  const top = 50 - radius * Math.cos(radians);

                  return (
                    <div
                      key={number}
                      className="absolute z-10"
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      {/* 數字反向旋轉，保持正向 */}
                      <div
                        className="flex flex-col items-center"
                        style={{
                          transform: `rotate(${-rotation}deg)`,
                          transition: isSpinning
                            ? `transform ${SPIN_DURATION}ms cubic-bezier(0.12, 0.68, 0.18, 1)`
                            : "none",
                        }}
                      >
                        <span
                          className="font-serif text-[31px] font-bold leading-none text-[#ffe28a] sm:text-[48px] lg:text-[52px]"
                          style={{
                            WebkitTextStroke: "1.2px #783006",
                            textShadow:
                              "0 2px 0 #873706, 0 4px 7px rgba(67,22,0,0.42), 0 0 7px rgba(255,238,143,0.65)",
                          }}
                        >
                          {number}
                        </span>

                        <span className="mt-1 text-[8px] text-[#fff0a2] sm:text-[11px]">
                          ─ ✦ ─
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 中央開始按鈕 */}
              <button
                type="button"
                onClick={spinWheel}
                disabled={isSpinning}
                aria-label="開始購物占卜"
                className={[
                  "absolute left-1/2 top-1/2 z-50",
                  "flex h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2",
                  "flex-col items-center justify-center rounded-full",
                  "border-[4px] border-[#efb83b] sm:border-[6px]",
                  "bg-[radial-gradient(circle_at_35%_25%,#ef4026,#b5120e_66%,#720906)]",
                  "shadow-[0_0_0_4px_#873506,0_7px_18px_rgba(61,15,0,0.5)]",
                  "outline-none transition-all duration-300",
                  isSpinning
                    ? "cursor-wait"
                    : "cursor-pointer hover:scale-[1.06] hover:shadow-[0_0_0_4px_#873506,0_0_28px_rgba(255,215,93,0.75),0_9px_22px_rgba(61,15,0,0.5)] active:scale-[0.96]",
                ].join(" ")}
              >
                <span className="pointer-events-none absolute inset-[6px] rounded-full border border-dashed border-[#ffd86e]/65" />

                <span className="relative z-10 flex flex-col items-center justify-center text-[#ffe086]">
                  {isSpinning ? (
                    <>
                      <span className="text-[12px] font-semibold tracking-[0.12em] sm:text-[15px]">
                        神諭中
                      </span>

                      <span className="mt-1 animate-pulse text-[11px] tracking-[0.25em] sm:text-[14px]">
                        •••
                      </span>
                    </>
                  ) : selectedNumber ? (
                    <>
                      <span className="text-[11px] font-semibold tracking-[0.12em] sm:text-[14px]">
                        神諭
                      </span>

                      <span
                        className="mt-1 text-[20px] font-black leading-none sm:text-[27px]"
                        style={{
                          WebkitTextStroke: "0.8px #842205",
                          textShadow:
                            "0 2px 0 #702006, 0 4px 7px rgba(49,9,0,0.42)",
                        }}
                      >
                        完成
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-[11px] font-semibold tracking-[0.16em] sm:text-[14px]">
                        開始
                      </span>

                      <span
                        className="mt-1 text-[20px] font-black leading-none sm:text-[28px]"
                        style={{
                          WebkitTextStroke: "0.8px #842205",
                          textShadow:
                            "0 2px 0 #702006, 0 4px 7px rgba(49,9,0,0.42)",
                        }}
                      >
                        占卜
                      </span>

                      <span className="mt-1.5 text-[7px] font-medium tracking-[0.1em] text-[#ffe9a8]/90 sm:text-[9px]">
                        點擊開始
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 下方狀態 */}
      <div className="mt-7 min-h-[62px] text-center sm:mt-8">
        {isSpinning ? (
          <>
            <p className="animate-pulse text-[16px] font-semibold tracking-[0.1em] text-[#a2531c] sm:text-[18px]">
              神諭盤正在轉動……
            </p>

            <p className="mt-1.5 text-[12px] text-[#8c7868] sm:text-sm">
              請靜候心念落定
            </p>
          </>
        ) : selectedNumber ? (
          <>
            <p className="text-[17px] font-semibold tracking-[0.1em] text-[#984509] sm:text-[20px]">
              神諭已選定第 {selectedNumber} 號
            </p>

            <p className="mt-1.5 text-[12px] text-[#8c7868] sm:text-sm">
              正在為你開啟神諭
            </p>
          </>
        ) : (
          <>
            <p className="text-[14px] tracking-[0.05em] text-[#866d5d] sm:text-[16px]">
              請依照第一直覺，點擊中央開始占卜
            </p>

            <p className="mt-1.5 text-[11px] text-[#a08b7d] sm:text-[13px]">
              點擊中央紅色按鈕即可啟動神諭盤
            </p>
          </>
        )}
      </div>
    </div>
  );
}