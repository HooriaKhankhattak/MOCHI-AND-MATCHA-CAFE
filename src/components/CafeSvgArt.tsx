import React from 'react';
import {
  AnimalSpecies,
  BaseId,
  CupContents,
  CustomerMood,
  IngredientId,
  SyrupId,
} from '../types/cafe';

const ESPRESSO_STROKE = '#4A3B32';

const BASE_VISUALS: Record<BaseId, { fill: string; surface: string; isWarm: boolean }> = {
  espresso: { fill: '#7C4D34', surface: '#9D684B', isWarm: true },
  matcha: { fill: '#A8D5BA', surface: '#C6E7D3', isWarm: true },
  black_tea: { fill: '#CE8652', surface: '#E4A879', isWarm: true },
  steamed_milk: { fill: '#FFF7EC', surface: '#FFFFFF', isWarm: true },
};

const SYRUP_VISUALS: Record<SyrupId, { swirl: string; tint: string }> = {
  vanilla: { swirl: '#F5D688', tint: '#FDF2D2' },
  strawberry: { swirl: '#F28B87', tint: '#FFB7B2' },
  brown_sugar: { swirl: '#8C4E2C', tint: '#B87B54' },
  caramel: { swirl: '#D49452', tint: '#E7BC8A' },
};

export const StorefrontAwning: React.FC<{ className?: string }> = ({ className = '' }) => {
  const stripes = [
    '#FFB7B2',
    '#FFFDF9',
    '#A8D5BA',
    '#FFFDF9',
    '#FFB7B2',
    '#FFFDF9',
    '#A8D5BA',
    '#FFFDF9',
    '#FFB7B2',
    '#FFFDF9',
    '#A8D5BA',
    '#FFFDF9',
  ];
  const w = 100 / stripes.length;

  return (
    <svg
      viewBox="0 0 600 54"
      preserveAspectRatio="none"
      className={`w-full block ${className}`}
      aria-hidden="true"
    >
      {stripes.map((color, idx) => {
        const x = idx * w * 6;
        const width = w * 6;
        return (
          <g key={idx}>
            <path
              d={`M ${x} 0 L ${x + width} 0 L ${x + width} 32 A ${width / 2} 18 0 0 1 ${x} 32 Z`}
              fill={color}
              stroke={ESPRESSO_STROKE}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <line x1="0" y1="1.5" x2="600" y2="1.5" stroke={ESPRESSO_STROKE} strokeWidth="3" />
    </svg>
  );
};

export const AnimalAvatar: React.FC<{
  species: AnimalSpecies;
  furColor: string;
  accentColor: string;
  mood?: CustomerMood;
  className?: string;
}> = ({ species, furColor, accentColor, mood = 'waiting', className = 'w-28 h-28' }) => {
  const renderEyesAndMouth = () => {
    if (mood === 'happy') {
      return (
        <>
          {/* Happy curved eyes */}
          <path
            d="M 41 59 Q 46 53 51 59"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M 69 59 Q 74 53 79 59"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Rosy cheeks */}
          <ellipse cx="38" cy="67" rx="5.5" ry="3.2" fill="#FFB7B2" opacity="0.9" />
          <ellipse cx="82" cy="67" rx="5.5" ry="3.2" fill="#FFB7B2" opacity="0.9" />
          {/* Big happy cat/animal smile */}
          <path
            d="M 52 67 Q 56 72 60 67 Q 64 72 68 67"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Floating tiny hearts */}
          <path
            d="M 96 28 C 96 24 101 22 103 26 C 105 22 110 24 110 28 C 110 33 103 37 103 37 C 103 37 96 33 96 28 Z"
            fill="#FF8C87"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2"
          />
        </>
      );
    }

    if (mood === 'confused') {
      return (
        <>
          {/* Confused squint / unequal eyes */}
          <path
            d="M 41 56 L 50 60 L 41 63"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="74" cy="59" r="3.6" fill={ESPRESSO_STROKE} />
          <path
            d="M 54 70 Q 60 66 66 70"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Sweat drop */}
          <path
            d="M 94 42 C 94 42 100 50 100 54 A 6 6 0 1 1 88 54 C 88 50 94 42 94 42 Z"
            fill="#BFE8F7"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2"
          />
        </>
      );
    }

    if (mood === 'impatient') {
      return (
        <>
          <circle cx="46" cy="60" r="3.8" fill={ESPRESSO_STROKE} />
          <circle cx="74" cy="60" r="3.8" fill={ESPRESSO_STROKE} />
          {/* Slightly furrowed brows */}
          <path d="M 40 52 L 51 55" stroke={ESPRESSO_STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 80 52 L 69 55" stroke={ESPRESSO_STROKE} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="38" cy="68" rx="4.5" ry="2.8" fill="#FFB7B2" opacity="0.7" />
          <ellipse cx="82" cy="68" rx="4.5" ry="2.8" fill="#FFB7B2" opacity="0.7" />
          <circle cx="60" cy="70" r="3" fill={ESPRESSO_STROKE} opacity="0.85" />
        </>
      );
    }

    // Default waiting mood
    return (
      <>
        <circle cx="46" cy="59" r="4" fill={ESPRESSO_STROKE} />
        <circle cx="44.8" cy="57.6" r="1.3" fill="#FFFFFF" />
        <circle cx="74" cy="59" r="4" fill={ESPRESSO_STROKE} />
        <circle cx="72.8" cy="57.6" r="1.3" fill="#FFFFFF" />
        <ellipse cx="38" cy="67" rx="5" ry="3" fill="#FFB7B2" opacity="0.8" />
        <ellipse cx="82" cy="67" rx="5" ry="3" fill="#FFB7B2" opacity="0.8" />
        <path
          d="M 54 67 Q 57 70 60 67 Q 63 70 66 67"
          fill="none"
          stroke={ESPRESSO_STROKE}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </>
    );
  };

  return (
    <svg viewBox="0 0 120 116" className={className} aria-hidden="true">
      {/* Shoulders / Apron collar */}
      <path
        d="M 28 114 C 28 91 92 91 92 114 Z"
        fill={furColor}
        stroke={ESPRESSO_STROKE}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M 45 96 Q 60 107 75 96 L 78 114 L 42 114 Z"
        fill={accentColor}
        stroke={ESPRESSO_STROKE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {species === 'cat' && (
        <>
          {/* Cat Ears */}
          <path
            d="M 27 46 L 23 18 L 48 32 Z"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 29 41 L 27 25 L 43 34 Z" fill="#FFB7B2" />
          <path
            d="M 93 46 L 97 18 L 72 32 Z"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 91 41 L 93 25 L 77 34 Z" fill="#FFB7B2" />
          {/* Head */}
          <ellipse
            cx="60"
            cy="61"
            rx="36"
            ry="31"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          {/* Forehead stripes */}
          <path d="M 55 31 L 55 38 M 60 30 L 60 39 M 65 31 L 65 38" stroke="#D4A373" strokeWidth="2.6" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M 18 60 L 30 62 M 18 68 L 30 67" stroke={ESPRESSO_STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 102 60 L 90 62 M 102 68 L 90 67" stroke={ESPRESSO_STROKE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Tiny nose */}
          <polygon points="57,63 63,63 60,66" fill="#EB7D77" />
        </>
      )}

      {species === 'bunny' && (
        <>
          {/* Tall floppy/perky bunny ears */}
          <ellipse
            cx="43"
            cy="24"
            rx="9"
            ry="20"
            transform="rotate(-10 43 24)"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <ellipse cx="43" cy="24" rx="4.5" ry="13" transform="rotate(-10 43 24)" fill="#FFB7B2" />
          <ellipse
            cx="77"
            cy="24"
            rx="9"
            ry="20"
            transform="rotate(10 77 24)"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <ellipse cx="77" cy="24" rx="4.5" ry="13" transform="rotate(10 77 24)" fill="#FFB7B2" />
          {/* Head */}
          <ellipse
            cx="60"
            cy="63"
            rx="35"
            ry="30"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <ellipse cx="60" cy="64" rx="3.2" ry="2.2" fill="#EB7D77" />
        </>
      )}

      {species === 'bear' && (
        <>
          {/* Round bear ears */}
          <circle
            cx="32"
            cy="35"
            r="12"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <circle cx="32" cy="35" r="6" fill={accentColor} />
          <circle
            cx="88"
            cy="35"
            r="12"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <circle cx="88" cy="35" r="6" fill={accentColor} />
          {/* Head */}
          <ellipse
            cx="60"
            cy="61"
            rx="36"
            ry="31"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          {/* Muzzle patch */}
          <ellipse cx="60" cy="68" rx="14" ry="10" fill={accentColor} />
          <ellipse cx="60" cy="63" rx="4.5" ry="3.2" fill={ESPRESSO_STROKE} />
        </>
      )}

      {species === 'frog' && (
        <>
          {/* Frog eye bumps */}
          <circle
            cx="39"
            cy="37"
            r="13"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          <circle
            cx="81"
            cy="37"
            r="13"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          {/* Wide frog head */}
          <ellipse
            cx="60"
            cy="63"
            rx="38"
            ry="29"
            fill={furColor}
            stroke={ESPRESSO_STROKE}
            strokeWidth="3.2"
          />
          {/* Cream belly chin */}
          <ellipse cx="60" cy="76" rx="22" ry="11" fill="#E8F6ED" />
        </>
      )}

      {renderEyesAndMouth()}
    </svg>
  );
};

export const IngredientIcon: React.FC<{ id: IngredientId; className?: string }> = ({
  id,
  className = 'w-9 h-9',
}) => {
  switch (id) {
    case 'espresso':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Coffee cup & dark roast shot */}
          <path
            d="M 10 18 L 32 18 L 29 35 C 28.5 37.5 26 39 21 39 C 16 39 13.5 37.5 13 35 Z"
            fill="#7C4D34"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M 32 21 C 37 21 38 28 31 30"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <ellipse cx="21" cy="18" rx="11" ry="3.5" fill="#C99B78" stroke={ESPRESSO_STROKE} strokeWidth="2.4" />
          <path d="M 16 10 Q 14 7 17 5 M 24 10 Q 22 7 25 5" stroke={ESPRESSO_STROKE} strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'matcha':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Matcha bowl & whisk foam */}
          <path
            d="M 8 20 L 40 20 C 39 33 32 39 24 39 C 16 39 9 33 8 20 Z"
            fill="#FFFDF9"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <ellipse cx="24" cy="20" rx="16" ry="5" fill="#A8D5BA" stroke={ESPRESSO_STROKE} strokeWidth="2.4" />
          {/* Matcha leaf/foam swirl */}
          <path
            d="M 18 20 Q 24 17 30 20"
            fill="none"
            stroke="#5B9A73"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Tiny bamboo whisk */}
          <path
            d="M 30 7 L 26 16 M 33 8 L 28 16 M 36 10 L 30 16"
            stroke="#D4A373"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'black_tea':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Teapot / tea glass + leaf */}
          <circle cx="24" cy="27" r="12" fill="#CE8652" stroke={ESPRESSO_STROKE} strokeWidth="2.6" />
          <path d="M 15 21 L 33 21" stroke={ESPRESSO_STROKE} strokeWidth="2.4" />
          <path d="M 21 15 L 27 15 L 26 12 L 22 12 Z" fill="#FFFDF9" stroke={ESPRESSO_STROKE} strokeWidth="2.2" />
          <path d="M 35 23 C 40 22 40 31 35 31" fill="none" stroke={ESPRESSO_STROKE} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 12 24 L 8 20" stroke={ESPRESSO_STROKE} strokeWidth="2.8" strokeLinecap="round" />
          {/* Tea leaf highlight */}
          <path d="M 21 28 Q 24 23 28 28 Q 24 32 21 28 Z" fill="#F5D688" stroke={ESPRESSO_STROKE} strokeWidth="1.6" />
        </svg>
      );

    case 'steamed_milk':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Milk pitcher */}
          <path
            d="M 14 14 L 32 14 L 34 36 C 34 38 31 39 24 39 C 17 39 14 38 14 36 Z"
            fill="#FFFDF9"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M 14 14 L 10 12 L 14 19" fill="#FFFDF9" stroke={ESPRESSO_STROKE} strokeWidth="2.4" strokeLinejoin="round" />
          <path
            d="M 32 19 C 38 19 38 30 33 30"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M 17 25 Q 24 22 31 25" fill="none" stroke="#D4A373" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'vanilla':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Cream vanilla blossom */}
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="24"
              cy="14"
              rx="6"
              ry="10"
              fill="#FBE8B6"
              stroke={ESPRESSO_STROKE}
              strokeWidth="2.2"
              transform={`rotate(${angle} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="5" fill="#D4A373" stroke={ESPRESSO_STROKE} strokeWidth="2.2" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Cute kawaii strawberry */}
          <path
            d="M 24 40 C 14 38 10 27 12 20 C 14 14 34 14 36 20 C 38 27 34 38 24 40 Z"
            fill="#FFB7B2"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Leaves */}
          <path
            d="M 16 17 Q 20 11 24 15 Q 28 11 32 17 Q 24 20 16 17 Z"
            fill="#A8D5BA"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Seeds */}
          <circle cx="19" cy="25" r="1.2" fill={ESPRESSO_STROKE} />
          <circle cx="29" cy="25" r="1.2" fill={ESPRESSO_STROKE} />
          <circle cx="24" cy="31" r="1.2" fill={ESPRESSO_STROKE} />
        </svg>
      );

    case 'brown_sugar':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Warm brown sugar cubes */}
          <rect
            x="10"
            y="22"
            width="14"
            height="14"
            rx="3"
            fill="#9E623C"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.4"
          />
          <rect
            x="23"
            y="20"
            width="14"
            height="14"
            rx="3"
            fill="#B87B54"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.4"
          />
          <rect
            x="17"
            y="10"
            width="13"
            height="13"
            rx="3"
            fill="#C98D64"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.4"
          />
        </svg>
      );

    case 'caramel':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Caramel syrup bottle / golden drip */}
          <path
            d="M 24 9 C 24 9 36 22 36 30 A 12 12 0 1 1 12 30 C 12 22 24 9 24 9 Z"
            fill="#D4A373"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M 19 30 C 19 33 21 36 24 36"
            fill="none"
            stroke="#FFF8F0"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'boba':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Glossy tapioca pearls */}
          <circle cx="17" cy="31" r="6.5" fill="#4A3B32" stroke={ESPRESSO_STROKE} strokeWidth="2.2" />
          <circle cx="31" cy="31" r="6.5" fill="#4A3B32" stroke={ESPRESSO_STROKE} strokeWidth="2.2" />
          <circle cx="24" cy="20" r="6.5" fill="#4A3B32" stroke={ESPRESSO_STROKE} strokeWidth="2.2" />
          <circle cx="15" cy="29" r="1.8" fill="#FFF8F0" opacity="0.7" />
          <circle cx="29" cy="29" r="1.8" fill="#FFF8F0" opacity="0.7" />
          <circle cx="22" cy="18" r="1.8" fill="#FFF8F0" opacity="0.7" />
        </svg>
      );

    case 'ice':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Chilled ice cubes */}
          <rect
            x="10"
            y="18"
            width="15"
            height="15"
            rx="3.5"
            transform="rotate(-10 17 25)"
            fill="#D9F2FA"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.4"
          />
          <rect
            x="23"
            y="14"
            width="15"
            height="15"
            rx="3.5"
            transform="rotate(12 30 21)"
            fill="#BCE8F6"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.4"
          />
          <path d="M 14 23 L 19 21 M 28 19 L 33 20" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'whipped_cream':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Fluffy whipped cream rosette */}
          <path
            d="M 10 35 C 8 28 15 26 15 26 C 13 19 21 17 24 12 C 27 17 35 19 33 26 C 33 26 40 28 38 35 Z"
            fill="#FFFDF9"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M 16 28 Q 24 31 32 28" fill="none" stroke="#E8D8C8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'cherry':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          {/* Cherry + curved stem */}
          <path
            d="M 24 22 C 25 14 31 10 35 9"
            fill="none"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M 29 12 Q 35 8 38 14 Q 32 16 29 12 Z"
            fill="#A8D5BA"
            stroke={ESPRESSO_STROKE}
            strokeWidth="2"
          />
          <circle cx="22" cy="31" r="10.5" fill="#E55B64" stroke={ESPRESSO_STROKE} strokeWidth="2.6" />
          <ellipse cx="18.5" cy="27.5" rx="2.8" ry="1.8" transform="rotate(-30 18.5 27.5)" fill="#FFF8F0" opacity="0.85" />
        </svg>
      );
  }
};

export const LayeredDrinkCup: React.FC<{
  cup: CupContents;
  className?: string;
}> = ({ cup, className = 'w-40 h-48' }) => {
  const hasBase = cup.base !== null;
  const baseVisual = cup.base ? BASE_VISUALS[cup.base] : null;
  const syrupVisual = cup.syrup ? SYRUP_VISUALS[cup.syrup] : null;

  const hasBoba = cup.toppings.includes('boba');
  const hasIce = cup.toppings.includes('ice');
  const hasWhipped = cup.toppings.includes('whipped_cream');
  const hasCherry = cup.toppings.includes('cherry');

  const showSteam = hasBase && !hasIce && !hasWhipped;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 180 210" className="w-full h-full overflow-visible" aria-label="Cafe drink cup">
        <defs>
          <clipPath id="cup-interior-clip">
            <path d="M 46 64 L 134 64 L 122 178 C 121 185 114 190 90 190 C 66 190 59 185 58 178 Z" />
          </clipPath>
          {syrupVisual && (
            <linearGradient id="syrup-blend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={baseVisual?.fill || '#FFFDF9'} />
              <stop offset="55%" stopColor={syrupVisual.tint} stopOpacity="0.92" />
              <stop offset="100%" stopColor={syrupVisual.swirl} stopOpacity="0.95" />
            </linearGradient>
          )}
        </defs>

        {/* Rising steam wisps when hot */}
        {showSteam && (
          <g aria-hidden="true">
            <path
              d="M 70 46 Q 64 34 72 24"
              fill="none"
              stroke="#C8B4A6"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="animate-steam-1"
            />
            <path
              d="M 92 42 Q 98 30 90 18"
              fill="none"
              stroke="#C8B4A6"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="animate-steam-2"
            />
            <path
              d="M 112 48 Q 106 36 113 26"
              fill="none"
              stroke="#C8B4A6"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="animate-steam-3"
            />
          </g>
        )}

        {/* Cup shadow on counter */}
        <ellipse cx="90" cy="194" rx="40" ry="7" fill="#E6D5C3" />

        {/* Back glass silhouette */}
        <path
          d="M 44 62 L 136 62 L 123 179 C 122 187 114 192 90 192 C 66 192 58 187 57 179 Z"
          fill="#FFFDF9"
          fillOpacity="0.72"
          stroke={ESPRESSO_STROKE}
          strokeWidth="3.6"
          strokeLinejoin="round"
        />

        {/* Interior clipped layers */}
        <g clipPath="url(#cup-interior-clip)">
          {/* Base liquid fill */}
          {hasBase && baseVisual && (
            <g className="animate-pop-in" style={{ transformOrigin: '90px 180px' }}>
              <rect
                x="42"
                y="84"
                width="96"
                height="112"
                fill={syrupVisual ? 'url(#syrup-blend)' : baseVisual.fill}
              />
              {/* Liquid top wave */}
              <ellipse cx="90" cy="84" rx="44" ry="7" fill={baseVisual.surface} />
            </g>
          )}

          {/* Syrup ribbon swirl */}
          {cup.syrup && syrupVisual && (
            <g className="animate-pop-in">
              <path
                d="M 52 135 Q 72 122 92 136 T 128 130"
                fill="none"
                stroke={syrupVisual.swirl}
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d="M 56 156 Q 76 146 95 158 T 124 152"
                fill="none"
                stroke={syrupVisual.swirl}
                strokeWidth="5.5"
                strokeLinecap="round"
                opacity="0.75"
              />
            </g>
          )}

          {/* Boba pearls settled at the bottom */}
          {hasBoba && (
            <g className="animate-pop-in">
              {[
                { cx: 68, cy: 179 },
                { cx: 81, cy: 181 },
                { cx: 95, cy: 181 },
                { cx: 109, cy: 179 },
                { cx: 74, cy: 169 },
                { cx: 88, cy: 170 },
                { cx: 102, cy: 169 },
              ].map((p, i) => (
                <g key={i}>
                  <circle cx={p.cx} cy={p.cy} r="6.2" fill="#4A3B32" />
                  <circle cx={p.cx - 2} cy={p.cy - 2} r="1.6" fill="#FFF8F0" opacity="0.6" />
                </g>
              ))}
            </g>
          )}

          {/* Floating Ice Cubes */}
          {hasIce && (
            <g className="animate-pop-in">
              <rect
                x="60"
                y="76"
                width="20"
                height="20"
                rx="4"
                transform="rotate(-12 70 86)"
                fill="#E3F7FD"
                fillOpacity="0.88"
                stroke={ESPRESSO_STROKE}
                strokeWidth="2.2"
              />
              <rect
                x="84"
                y="79"
                width="19"
                height="19"
                rx="4"
                transform="rotate(14 93 88)"
                fill="#CCF0FA"
                fillOpacity="0.88"
                stroke={ESPRESSO_STROKE}
                strokeWidth="2.2"
              />
              <rect
                x="104"
                y="75"
                width="18"
                height="18"
                rx="4"
                transform="rotate(-6 113 84)"
                fill="#E3F7FD"
                fillOpacity="0.88"
                stroke={ESPRESSO_STROKE}
                strokeWidth="2.2"
              />
            </g>
          )}
        </g>

        {/* Glass shine & rim outline */}
        <path
          d="M 44 62 L 136 62 L 123 179 C 122 187 114 192 90 192 C 66 192 58 187 57 179 Z"
          fill="none"
          stroke={ESPRESSO_STROKE}
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        <ellipse cx="90" cy="62" rx="46" ry="7" fill="none" stroke={ESPRESSO_STROKE} strokeWidth="3.2" />
        {/* Vertical glass highlight */}
        <path
          d="M 55 82 L 62 168"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Whipped Cream Swirl on Top */}
        {hasWhipped && (
          <g className="animate-pop-in" style={{ transformOrigin: '90px 62px' }}>
            <path
              d="M 48 64 C 44 51 57 47 57 47 C 54 35 69 31 74 28 C 79 20 88 15 90 13 C 92 15 101 20 106 28 C 111 31 126 35 123 47 C 123 47 136 51 132 64 C 122 69 58 69 48 64 Z"
              fill="#FFFDF9"
              stroke={ESPRESSO_STROKE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M 60 54 Q 90 60 120 54"
              fill="none"
              stroke="#E9DACB"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 68 41 Q 90 46 112 41"
              fill="none"
              stroke="#E9DACB"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Maraschino Cherry perched on top */}
        {hasCherry && (
          <g
            className="animate-pop-in"
            transform={hasWhipped ? 'translate(0, -14)' : hasBase ? 'translate(0, 12)' : 'translate(0, 96)'}
          >
            <path
              d="M 90 22 C 92 12 99 6 105 5"
              fill="none"
              stroke={ESPRESSO_STROKE}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 96 9 Q 104 4 108 11 Q 100 14 96 9 Z"
              fill="#A8D5BA"
              stroke={ESPRESSO_STROKE}
              strokeWidth="2"
            />
            <circle cx="89" cy="29" r="10.5" fill="#E55B64" stroke={ESPRESSO_STROKE} strokeWidth="3" />
            <ellipse
              cx="85"
              cy="25.5"
              rx="3"
              ry="1.8"
              transform="rotate(-30 85 25.5)"
              fill="#FFF8F0"
              opacity="0.85"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
