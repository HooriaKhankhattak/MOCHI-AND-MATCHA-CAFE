import React from 'react';
import { BookOpen, Play, Volume2, VolumeX } from 'lucide-react';
import { AnimalAvatar, LayeredDrinkCup, StorefrontAwning } from './CafeSvgArt';

interface TitleScreenProps {
  bestCoins: number;
  bestDay: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onStartShift: () => void;
  onOpenRecipes: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  bestCoins,
  bestDay,
  isMuted,
  onToggleMute,
  onStartShift,
  onOpenRecipes,
}) => {
  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#FFF8F0] text-[#4A3B32]">
      {/* Scalloped Cafe Awning Header */}
      <div className="w-full shrink-0">
        <StorefrontAwning className="h-11 sm:h-14" />
      </div>

      {/* Main Storefront Card */}
      <main className="flex-1 min-h-0 flex items-center justify-center px-4 py-4">
        <div className="w-full max-w-3xl bg-[#FFFDF9] border-[3px] border-[#4A3B32] rounded-[2rem] shadow-[0_10px_0_rgba(74,59,50,0.12)] p-6 sm:p-8 flex flex-col gap-6 relative">
          {/* Mute toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            className="absolute top-5 right-5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-2xl border-2 border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] transition-transform active:scale-95"
            aria-label={isMuted ? 'Unmute cafe sounds' : 'Mute cafe sounds'}
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Hero Split */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            {/* Mascot & Signature Drink Showcase */}
            <div className="flex items-end justify-center gap-2 bg-[#FFF8F0] border-2 border-[#D4A373]/40 rounded-3xl px-5 pt-4 pb-3 shrink-0">
              <div className="animate-gentle-bob">
                <AnimalAvatar
                  species="cat"
                  furColor="#FFE8D6"
                  accentColor="#F4A28C"
                  mood="happy"
                  className="w-28 h-28 sm:w-32 sm:h-32"
                />
              </div>
              <LayeredDrinkCup
                cup={{
                  base: 'matcha',
                  syrup: 'strawberry',
                  toppings: ['whipped_cream', 'cherry'],
                  stepOrderValid: true,
                }}
                className="w-24 h-28 sm:w-28 sm:h-32 -ml-3"
              />
            </div>

            {/* Cafe Title & Welcome Copy */}
            <div className="text-center sm:text-left space-y-2.5 flex-1">
              <p className="text-xs font-bold tracking-wide text-[#5B9A73]">
                Cozy Drink Counter · 90-Second Shifts
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#4A3B32] leading-[1.08] text-balance">
                Mochi &amp; Matcha Cafe
              </h1>
              <p className="text-sm sm:text-base text-[#756054] leading-relaxed max-w-md mx-auto sm:mx-0">
                Pour velvety matcha, swirl sweet syrups, and crown boba drinks for adorable woodland regulars before their patience runs low.
              </p>
              {bestDay > 0 && (
                <p className="text-xs font-semibold text-[#A67346] tabular-nums">
                  Personal Best: Day {bestDay} · {bestCoins} coins
                </p>
              )}
            </div>
          </div>

          {/* Quick 3-Step Visual Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#FFF8F0] rounded-2xl px-4 py-3 border border-[#4A3B32]/12">
              <p className="font-display font-bold text-sm text-[#4A3B32]">1. Read the Bubble</p>
              <p className="text-xs text-[#756054] mt-0.5">
                Check the animal guest&apos;s order from bottom to top.
              </p>
            </div>
            <div className="bg-[#FFF8F0] rounded-2xl px-4 py-3 border border-[#4A3B32]/12">
              <p className="font-display font-bold text-sm text-[#4A3B32]">2. Layer the Cup</p>
              <p className="text-xs text-[#756054] mt-0.5">
                Tap Base, Syrup, and Toppings in order inside the glass.
              </p>
            </div>
            <div className="bg-[#FFF8F0] rounded-2xl px-4 py-3 border border-[#4A3B32]/12">
              <p className="font-display font-bold text-sm text-[#4A3B32]">3. Serve &amp; Earn Tips</p>
              <p className="text-xs text-[#756054] mt-0.5">
                Quick matches earn speed tips and keep all 5 hearts full.
              </p>
            </div>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartShift}
              className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#94CAA8] font-display text-lg font-bold text-[#4A3B32] shadow-[0_4px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_2px_0_#4A3B32] transition-all flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              <Play className="w-5 h-5 fill-[#4A3B32]" aria-hidden="true" />
              <span>Start Shift</span>
            </button>

            <button
              type="button"
              onClick={onOpenRecipes}
              className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#FFB7B2]/65 hover:bg-[#FFB7B2] font-display text-base font-bold text-[#4A3B32] shadow-[0_4px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_2px_0_#4A3B32] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <span>Recipe Book</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
