import React from 'react';
import { ArrowRight, Heart, RotateCcw, Star } from 'lucide-react';
import { ShiftStats } from '../types/cafe';
import { AnimalAvatar } from './CafeSvgArt';

interface ShiftSummaryModalProps {
  isGameOver: boolean;
  stats: ShiftStats;
  totalCoins: number;
  heartsRemaining: number;
  onNextDay: () => void;
  onRestartGame: () => void;
  onReturnTitle: () => void;
}

export const ShiftSummaryModal: React.FC<ShiftSummaryModalProps> = ({
  isGameOver,
  stats,
  totalCoins,
  heartsRemaining,
  onNextDay,
  onRestartGame,
  onReturnTitle,
}) => {
  // Calculate satisfaction rating out of 5 stars based on served vs mistakes/walkouts
  const totalAttempts = stats.drinksServed + stats.mistakes + stats.walkouts;
  const accuracy = totalAttempts > 0 ? stats.drinksServed / totalAttempts : 1;
  const starCount = isGameOver
    ? Math.max(1, Math.min(3, Math.round(accuracy * 3)))
    : Math.max(1, Math.min(5, Math.round(accuracy * 4 + (heartsRemaining >= 4 ? 1 : 0))));

  const ratingLabel = isGameOver
    ? 'Closed Early'
    : starCount === 5
      ? 'Purr-fect Barista'
      : starCount === 4
        ? 'Cozy Favorite'
        : starCount === 3
          ? 'Steady Brew'
          : 'Needs Practice';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3B32]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shift-summary-heading"
    >
      <div className="w-full max-w-lg bg-[#FFFDF9] border-[3px] border-[#4A3B32] rounded-[2rem] shadow-[0_14px_0_rgba(74,59,50,0.14)] p-6 sm:p-7 flex flex-col items-center text-center gap-5 animate-pop-in">
        {/* Cute Mascot Reaction */}
        <div className="flex flex-col items-center gap-1">
          <AnimalAvatar
            species={isGameOver ? 'bear' : 'bunny'}
            furColor={isGameOver ? '#D9A77C' : '#FFFDF9'}
            accentColor={isGameOver ? '#F6DFC7' : '#FFB7B2'}
            mood={isGameOver ? 'confused' : 'happy'}
            className="w-24 h-24"
          />
          <p className="text-xs font-bold tracking-wide text-[#5B9A73]">
            {isGameOver ? `Day ${stats.day} Ended` : `Day ${stats.day} Complete`}
          </p>
          <h2 id="shift-summary-heading" className="font-display text-3xl font-bold text-[#4A3B32]">
            {isGameOver ? 'Out of Cafe Hearts!' : 'Shift Report'}
          </h2>
        </div>

        {/* Satisfaction Stars */}
        <div className="w-full bg-[#FFF8F0] border border-[#4A3B32]/15 rounded-2xl px-4 py-3 flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5" aria-label={`Customer satisfaction: ${starCount} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((idx) => (
              <Star
                key={idx}
                className={`w-6 h-6 ${
                  idx <= starCount
                    ? 'fill-[#F5C563] text-[#4A3B32]'
                    : 'fill-[#EFE4D6] text-[#C8B4A6]'
                }`}
              />
            ))}
          </div>
          <p className="text-sm font-bold text-[#4A3B32]">
            Customer Satisfaction: <span className="text-[#A67346]">{ratingLabel}</span>
          </p>
        </div>

        {/* Shift Metrics Grid */}
        <div className="w-full grid grid-cols-2 gap-3">
          <div className="bg-[#FFF8F0] border border-[#4A3B32]/12 rounded-2xl p-3">
            <p className="text-xs font-medium text-[#756054]">Coins This Shift</p>
            <p className="font-display text-2xl font-bold text-[#4A3B32] tabular-nums mt-0.5">
              +{stats.coinsEarned}
            </p>
            <p className="text-xs text-[#A67346] tabular-nums">Includes {stats.tipsEarned} tips</p>
          </div>

          <div className="bg-[#FFF8F0] border border-[#4A3B32]/12 rounded-2xl p-3">
            <p className="text-xs font-medium text-[#756054]">Drinks Served</p>
            <p className="font-display text-2xl font-bold text-[#4A3B32] tabular-nums mt-0.5">
              {stats.drinksServed}
            </p>
            <p className="text-xs text-[#5B9A73] tabular-nums">Best streak: {stats.bestStreak}</p>
          </div>

          <div className="bg-[#FFF8F0] border border-[#4A3B32]/12 rounded-2xl p-3">
            <p className="text-xs font-medium text-[#756054]">Total Cafe Bank</p>
            <p className="font-display text-xl font-bold text-[#4A3B32] tabular-nums mt-0.5">
              {totalCoins} coins
            </p>
          </div>

          <div className="bg-[#FFF8F0] border border-[#4A3B32]/12 rounded-2xl p-3">
            <p className="text-xs font-medium text-[#756054]">Hearts Remaining</p>
            <div className="flex items-center justify-center gap-1 mt-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-4 h-4 ${
                    i < heartsRemaining
                      ? 'fill-[#FF8C87] text-[#4A3B32]'
                      : 'fill-[#EFE4D6] text-[#C8B4A6]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Next Day Preview or Restart Actions */}
        {!isGameOver && (
          <p className="text-xs text-[#756054]">
            Next up: <strong className="text-[#4A3B32]">Day {stats.day + 1}</strong> brings livelier queues and richer 3-ingredient specials.
          </p>
        )}

        <div className="w-full flex flex-col sm:flex-row gap-3 pt-1">
          {isGameOver ? (
            <button
              type="button"
              onClick={onRestartGame}
              className="flex-1 min-h-[46px] px-6 py-2.5 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#94CAA8] font-display font-bold text-base text-[#4A3B32] shadow-[0_4px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_2px_0_#4A3B32] transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onNextDay}
              className="flex-1 min-h-[46px] px-6 py-2.5 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#94CAA8] font-display font-bold text-base text-[#4A3B32] shadow-[0_4px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_2px_0_#4A3B32] transition-all flex items-center justify-center gap-2"
            >
              <span>Start Day {stats.day + 1}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={onReturnTitle}
            className="min-h-[46px] px-5 py-2.5 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] font-display font-bold text-sm text-[#4A3B32] shadow-[0_4px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_2px_0_#4A3B32] transition-all"
          >
            Storefront
          </button>
        </div>
      </div>
    </div>
  );
};
