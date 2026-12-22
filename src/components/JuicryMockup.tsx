import React from 'react';
import { Flame, Plus, Sparkles, Check } from 'lucide-react';

interface JuicryMockupProps {
  compact?: boolean;
}

export const JuicryMockup: React.FC<JuicryMockupProps> = ({ compact = false }) => {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#06060b]">
      {/* Subtle dual-tone studio glow */}
      <div
        className="animate-glow-breath pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full blur-3xl"
        style={{ background: '#FC1D95' }}
      />
      <div
        className="animate-glow-breath-delayed pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rounded-full blur-3xl"
        style={{ background: '#00A3FE' }}
      />

      {/* Subtle grid line accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div
        className={`relative z-10 flex items-center justify-center gap-3 ${
          compact ? 'scale-[0.82] sm:scale-[0.86]' : 'scale-95 sm:scale-100'
        }`}
      >
        {/* Left phone: Customizer */}
        <div className="animate-float-left w-[126px] rounded-[20px] border border-[#2a2a3e] bg-[#0b0b12] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.8)]">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[#242436]" />
          <div className="rounded-[14px] bg-[#101019] p-2">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[8px] font-bold tracking-wider text-white">JUICRY</span>
              <span className="text-[7px] text-[#00A3FE]">250 ml</span>
            </div>

            {/* Layered juice bottle illustration */}
            <div className="relative mx-auto my-2 flex h-[78px] w-[42px] flex-col justify-end overflow-hidden rounded-b-[12px] rounded-t-[8px] border border-white/15 bg-black/50">
              <div className="h-[22%] w-full bg-gradient-to-r from-[#FC1D95] to-[#ff66b2] opacity-90" />
              <div className="h-[28%] w-full bg-gradient-to-r from-[#ff7a18] to-[#ffb347] opacity-95" />
              <div className="h-[30%] w-full bg-gradient-to-r from-[#00A3FE] to-[#38bdf8] opacity-85" />
              <div className="pointer-events-none absolute inset-y-0 left-1 w-1.5 rounded-full bg-white/20" />
            </div>

            <div className="mb-1.5 grid grid-cols-3 gap-1">
              <div className="rounded-md bg-[#FC1D95]/20 py-0.5 text-center text-[6px] font-semibold text-[#FC1D95]">
                Berry
              </div>
              <div className="rounded-md bg-white/5 py-0.5 text-center text-[6px] text-[#A1A1AA]">
                Mango
              </div>
              <div className="rounded-md bg-[#00A3FE]/20 py-0.5 text-center text-[6px] font-semibold text-[#00A3FE]">
                Mint
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-1.5">
              <div>
                <div className="text-[6px] text-[#A1A1AA]">Total</div>
                <div className="font-mono text-[8px] font-semibold text-white">₹189</div>
              </div>
              <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#FC1D95] text-white">
                <Plus className="h-2.5 w-2.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Right phone: Nutrition & Checkout */}
        <div className="animate-float-right w-[126px] rounded-[20px] border border-[#2a2a3e] bg-[#0b0b12] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.85)]">
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[#242436]" />
          <div className="rounded-[14px] bg-[#101019] p-2">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[7px] font-semibold text-white">Your Blend</span>
              <Sparkles className="h-2.5 w-2.5 text-[#FC1D95]" />
            </div>

            {/* Calorie ring */}
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#1f1f2e] relative">
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="#00A3FE"
                  strokeWidth="3"
                  strokeDasharray="68 100"
                  strokeLinecap="round"
                />
              </svg>
              <div className="text-center">
                <div className="font-mono text-[8px] font-bold leading-none text-white">142</div>
                <div className="text-[5px] text-[#A1A1AA]">kcal</div>
              </div>
            </div>

            <div className="space-y-1 mb-2">
              <div className="flex items-center justify-between text-[6px]">
                <span className="flex items-center gap-0.5 text-[#A1A1AA]">
                  <Flame className="h-2 w-2 text-[#FC1D95]" /> Vitamin C
                </span>
                <span className="font-mono text-white">84%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-[#00A3FE] to-[#FC1D95]" />
              </div>
              <div className="flex items-center justify-between text-[6px] pt-0.5">
                <span className="text-[#A1A1AA]">No added sugar</span>
                <Check className="h-2 w-2 text-[#00A3FE]" />
              </div>
            </div>

            <div className="rounded-md bg-[#00A3FE] py-1 text-center text-[7px] font-bold text-black">
              Order Blend
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
