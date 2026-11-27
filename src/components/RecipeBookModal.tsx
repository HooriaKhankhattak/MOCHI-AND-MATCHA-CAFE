import React, { useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import { BASES, SIGNATURE_RECIPES, SYRUPS, TOPPINGS, ALL_INGREDIENTS } from '../data/cafeData';
import { IngredientIcon } from './CafeSvgArt';

interface RecipeBookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecipeBookModal: React.FC<RecipeBookModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3B32]/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-book-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[86dvh] flex flex-col bg-[#FFFDF9] border-[3px] border-[#4A3B32] rounded-3xl shadow-[0_14px_0_rgba(74,59,50,0.12)] overflow-hidden animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FFF8F0] border-b-2 border-[#4A3B32]/15">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-[#5B9A73]" aria-hidden="true" />
            <h2 id="recipe-book-title" className="font-display text-2xl font-bold text-[#4A3B32]">
              Cafe Recipe Book
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl border-2 border-[#4A3B32] bg-[#FFB7B2]/45 hover:bg-[#FFB7B2] text-[#4A3B32] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3B32]"
            aria-label="Close recipe book"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* How to Craft */}
          <div className="bg-[#FFF8F0] border-2 border-[#D4A373]/45 rounded-2xl p-4">
            <h3 className="font-display text-base font-bold text-[#4A3B32] mb-1">
              How to Craft Every Order
            </h3>
            <p className="text-sm text-[#756054] leading-relaxed">
              Build each drink from bottom to top in order: start with a <strong className="text-[#4A3B32]">1. Base</strong>, add a{' '}
              <strong className="text-[#4A3B32]">2. Flavor Syrup</strong> (if ordered), and finish with{' '}
              <strong className="text-[#4A3B32]">3. Toppings</strong>. Serve fast while patience is green to earn speed tips.
            </p>
          </div>

          {/* Ingredient Visual Key */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#4A3B32] mb-3">
              Ingredient Icon Key
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#FFF8F0] rounded-2xl p-3.5 border border-[#4A3B32]/15">
                <p className="text-xs font-bold tracking-wide text-[#5B9A73] mb-2.5">1. Bases</p>
                <div className="space-y-2">
                  {BASES.map((item) => (
                    <div key={item.id} className="flex items-center gap-2.5">
                      <IngredientIcon id={item.id} className="w-7 h-7 shrink-0" />
                      <span className="text-sm font-semibold text-[#4A3B32]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF8F0] rounded-2xl p-3.5 border border-[#4A3B32]/15">
                <p className="text-xs font-bold tracking-wide text-[#D96862] mb-2.5">2. Flavor Syrups</p>
                <div className="space-y-2">
                  {SYRUPS.map((item) => (
                    <div key={item.id} className="flex items-center gap-2.5">
                      <IngredientIcon id={item.id} className="w-7 h-7 shrink-0" />
                      <span className="text-sm font-semibold text-[#4A3B32]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF8F0] rounded-2xl p-3.5 border border-[#4A3B32]/15">
                <p className="text-xs font-bold tracking-wide text-[#A67346] mb-2.5">3. Toppings</p>
                <div className="space-y-2">
                  {TOPPINGS.map((item) => (
                    <div key={item.id} className="flex items-center gap-2.5">
                      <IngredientIcon id={item.id} className="w-7 h-7 shrink-0" />
                      <span className="text-sm font-semibold text-[#4A3B32]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Signature Drinks */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#4A3B32] mb-3">
              Signature House Specials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SIGNATURE_RECIPES.map((recipe) => {
                const steps = [
                  recipe.base,
                  ...(recipe.syrup ? [recipe.syrup] : []),
                  ...recipe.toppings,
                ];
                return (
                  <div
                    key={recipe.id}
                    className="flex flex-col justify-between gap-2 bg-[#FFF8F0] border border-[#4A3B32]/15 rounded-2xl p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-bold text-sm text-[#4A3B32]">
                        {recipe.name}
                      </span>
                      <span className="text-xs font-bold text-[#A67346] tabular-nums shrink-0">
                        {recipe.price} coins
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {steps.map((ingId, idx) => (
                        <React.Fragment key={`${recipe.id}-${ingId}-${idx}`}>
                          {idx > 0 && (
                            <span className="text-xs text-[#756054]" aria-hidden="true">
                              +
                            </span>
                          )}
                          <div className="flex items-center gap-1.5 bg-[#FFFDF9] border border-[#4A3B32]/12 rounded-xl px-2 py-1">
                            <IngredientIcon id={ingId} className="w-5 h-5" />
                            <span className="text-xs font-medium text-[#4A3B32]">
                              {ALL_INGREDIENTS[ingId].shortName}
                            </span>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#FFF8F0] border-t-2 border-[#4A3B32]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl border-2 border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#95CAA9] font-display font-bold text-[#4A3B32] shadow-[0_3px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_1px_0_#4A3B32] transition-all"
          >
            Back to Counter
          </button>
        </div>
      </div>
    </div>
  );
};
