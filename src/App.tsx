import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Clock,
  Coins,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_INGREDIENTS,
  BASES,
  createCustomer,
  MAX_HEARTS,
  MAX_QUEUE_SIZE,
  SHIFT_DURATION_SECONDS,
  SYRUPS,
  TOPPINGS,
} from './data/cafeData';
import {
  BaseId,
  CupContents,
  Customer,
  FloatingFeedback,
  GameState,
  IngredientDef,
  ShiftStats,
  SyrupId,
  ToppingId,
} from './types/cafe';
import { AnimalAvatar, IngredientIcon, LayeredDrinkCup, StorefrontAwning } from './components/CafeSvgArt';
import { RecipeBookModal } from './components/RecipeBookModal';
import { TitleScreen } from './components/TitleScreen';
import { ShiftSummaryModal } from './components/ShiftSummaryModal';
import { soundFx } from './utils/soundFx';

const EMPTY_CUP: CupContents = {
  base: null,
  syrup: null,
  toppings: [],
  stepOrderValid: true,
};

function createInitialShiftStats(day: number): ShiftStats {
  return {
    day,
    coinsEarned: 0,
    tipsEarned: 0,
    drinksServed: 0,
    perfectStreak: 0,
    bestStreak: 0,
    mistakes: 0,
    walkouts: 0,
  };
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [day, setDay] = useState(1);
  const [totalCoins, setTotalCoins] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [shiftTimeLeft, setShiftTimeLeft] = useState(SHIFT_DURATION_SECONDS);
  const [shiftStats, setShiftStats] = useState<ShiftStats>(() => createInitialShiftStats(1));

  const [queue, setQueue] = useState<Customer[]>([]);
  const [cup, setCup] = useState<CupContents>(EMPTY_CUP);
  const [isRecipeOpen, setIsRecipeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [feedbackList, setFeedbackList] = useState<FloatingFeedback[]>([]);
  const [prepHint, setPrepHint] = useState<string | null>(null);
  const [bestCoins, setBestCoins] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('mochi_cafe_best_coins') || '0');
    } catch {
      return 0;
    }
  });
  const [bestDay, setBestDay] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('mochi_cafe_best_day') || '0');
    } catch {
      return 0;
    }
  });

  const customerUidRef = useRef(1);
  const spawnCooldownRef = useRef(0);
  const celebratingUidRef = useRef<string | null>(null);
  const hintTimeoutRef = useRef<number | null>(null);
  const queueRef = useRef<Customer[]>([]);
  const shiftTimeRef = useRef(SHIFT_DURATION_SECONDS);
  const heartsRef = useRef(MAX_HEARTS);

  const updateQueue = useCallback((updater: Customer[] | ((prev: Customer[]) => Customer[])) => {
    const next = typeof updater === 'function' ? updater(queueRef.current) : updater;
    queueRef.current = next;
    setQueue(next);
  }, []);

  const pushFeedback = useCallback(
    (text: string, tone: FloatingFeedback['tone'], subtext?: string) => {
      const id = `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setFeedbackList((prev) => [...prev.slice(-3), { id, text, subtext, tone }]);
      window.setTimeout(() => {
        setFeedbackList((prev) => prev.filter((item) => item.id !== id));
      }, 1150);
    },
    []
  );

  const showPrepHint = useCallback((message: string) => {
    setPrepHint(message);
    if (hintTimeoutRef.current) {
      window.clearTimeout(hintTimeoutRef.current);
    }
    hintTimeoutRef.current = window.setTimeout(() => {
      setPrepHint(null);
    }, 1800);
  }, []);

  const updateBestRecords = useCallback(
    (coinsNow: number, dayNow: number) => {
      setBestCoins((prev) => {
        const next = Math.max(prev, coinsNow);
        try {
          localStorage.setItem('mochi_cafe_best_coins', String(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
      setBestDay((prev) => {
        const next = Math.max(prev, dayNow);
        try {
          localStorage.setItem('mochi_cafe_best_day', String(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    },
    []
  );

  const startShift = useCallback(
    (targetDay: number, resetBank: boolean) => {
      const firstCustomer = createCustomer(targetDay, customerUidRef.current++);
      const secondCustomer = createCustomer(targetDay, customerUidRef.current++);

      celebratingUidRef.current = null;
      spawnCooldownRef.current = Math.max(2.6, 5.2 - (targetDay - 1) * 0.65);

      setDay(targetDay);
      if (resetBank) {
        setTotalCoins(0);
        heartsRef.current = MAX_HEARTS;
        setHearts(MAX_HEARTS);
      } else {
        const refreshed = Math.min(MAX_HEARTS, heartsRef.current + 1);
        heartsRef.current = refreshed;
        setHearts(refreshed);
      }

      shiftTimeRef.current = SHIFT_DURATION_SECONDS;
      setShiftTimeLeft(SHIFT_DURATION_SECONDS);
      setShiftStats(createInitialShiftStats(targetDay));
      updateQueue([firstCustomer, secondCustomer]);
      setCup(EMPTY_CUP);
      setPrepHint(null);
      setFeedbackList([]);
      setGameState('PLAYING');
      soundFx.playPop(580);
    },
    [updateQueue]
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      return next;
    });
  }, []);

  // Main 100ms game loop for shift timer, customer patience, and queue arrivals
  useEffect(() => {
    if (gameState !== 'PLAYING' || isRecipeOpen) return;

    const interval = window.setInterval(() => {
      // 1. Update shift countdown
      const nextTime = Math.max(0, shiftTimeRef.current - 0.1);
      shiftTimeRef.current = nextTime;
      setShiftTimeLeft(nextTime);

      if (nextTime <= 0) {
        soundFx.playShiftComplete();
        setGameState('SHIFT_SUMMARY');
        return;
      }

      // 2. Update queue patience and handle walkouts
      let walkoutCount = 0;
      const updatedQueue: Customer[] = [];
      for (const cust of queueRef.current) {
        if (cust.uid === celebratingUidRef.current) {
          updatedQueue.push(cust);
          continue;
        }
        const nextPatience = cust.patience - 0.1;
        if (nextPatience <= 0) {
          walkoutCount += 1;
          continue;
        }
        const ratio = nextPatience / cust.maxPatience;
        const nextMood =
          cust.mood === 'confused'
            ? 'confused'
            : ratio < 0.28
              ? 'impatient'
              : 'waiting';
        updatedQueue.push({
          ...cust,
          patience: nextPatience,
          mood: nextMood,
        });
      }

      // 3. Spawn new customers into queue
      spawnCooldownRef.current -= 0.1;
      if (updatedQueue.length < MAX_QUEUE_SIZE) {
        if (updatedQueue.length === 0 && spawnCooldownRef.current > 0.7) {
          spawnCooldownRef.current = 0.7;
        }
        if (spawnCooldownRef.current <= 0) {
          const intervalSec = Math.max(2.6, 5.4 - (day - 1) * 0.75);
          spawnCooldownRef.current = intervalSec;
          updatedQueue.push(createCustomer(day, customerUidRef.current++));
        }
      }

      updateQueue(updatedQueue);

      if (walkoutCount > 0) {
        soundFx.playError();
        pushFeedback('Guest left!', 'error', `-${walkoutCount} Heart`);
        setShiftStats((prev) => ({
          ...prev,
          perfectStreak: 0,
          walkouts: prev.walkouts + walkoutCount,
        }));
        const nextHearts = Math.max(0, heartsRef.current - walkoutCount);
        heartsRef.current = nextHearts;
        setHearts(nextHearts);
        if (nextHearts === 0) {
          setGameState('GAME_OVER');
        }
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [gameState, isRecipeOpen, day, pushFeedback, updateQueue]);

  // Update personal best records whenever shift ends or coins increase
  useEffect(() => {
    if (gameState === 'SHIFT_SUMMARY' || gameState === 'GAME_OVER') {
      updateBestRecords(totalCoins, day);
    }
  }, [gameState, totalCoins, day, updateBestRecords]);

  // Ingredient selection handlers enforcing Base -> Syrup -> Toppings order
  const handleSelectIngredient = useCallback(
    (ing: IngredientDef) => {
      if (gameState !== 'PLAYING') return;

      if (ing.category === 'base') {
        if (cup.base !== null) {
          soundFx.playError();
          showPrepHint('Base already poured! Tap Remake to start over.');
          return;
        }
        soundFx.playPour();
        setCup((prev) => ({ ...prev, base: ing.id as BaseId }));
        setPrepHint(null);
        return;
      }

      if (ing.category === 'syrup') {
        if (cup.base === null) {
          soundFx.playError();
          showPrepHint('Pour a 1. Base first!');
          return;
        }
        if (cup.toppings.length > 0) {
          soundFx.playError();
          showPrepHint('Add Flavor Syrup before Toppings!');
          return;
        }
        if (cup.syrup !== null) {
          soundFx.playError();
          showPrepHint('Flavor Syrup already added! Tap Remake to change.');
          return;
        }
        soundFx.playSyrup();
        setCup((prev) => ({ ...prev, syrup: ing.id as SyrupId }));
        setPrepHint(null);
        return;
      }

      if (ing.category === 'topping') {
        if (cup.base === null) {
          soundFx.playError();
          showPrepHint('Pour a 1. Base first!');
          return;
        }
        const toppingId = ing.id as ToppingId;
        if (cup.toppings.includes(toppingId)) {
          soundFx.playPop(440);
          showPrepHint(`${ing.shortName} is already in the cup!`);
          return;
        }
        if (cup.toppings.length >= 2) {
          soundFx.playError();
          showPrepHint('Cup already has 2 toppings!');
          return;
        }
        if (toppingId === 'ice') {
          soundFx.playIce();
        } else {
          soundFx.playPop(620);
        }
        setCup((prev) => ({ ...prev, toppings: [...prev.toppings, toppingId] }));
        setPrepHint(null);
      }
    },
    [gameState, cup, showPrepHint]
  );

  const handleTrashCup = useCallback(() => {
    if (cup.base === null && cup.syrup === null && cup.toppings.length === 0) return;
    soundFx.playTrash();
    setCup(EMPTY_CUP);
    setPrepHint(null);
  }, [cup]);

  const activeCustomer = queue[0] ?? null;

  const handleServeDrink = useCallback(() => {
    if (gameState !== 'PLAYING' || !activeCustomer) return;
    if (celebratingUidRef.current === activeCustomer.uid) return;

    if (cup.base === null) {
      soundFx.playError();
      showPrepHint('Your cup is empty! Pour a Base first.');
      return;
    }

    const order = activeCustomer.order;
    const expectedToppings = [...order.toppings].sort().join(',');
    const actualToppings = [...cup.toppings].sort().join(',');

    const isExactMatch =
      cup.base === order.base &&
      cup.syrup === order.syrup &&
      expectedToppings === actualToppings;

    if (isExactMatch) {
      soundFx.playSuccess();
      const patienceRatio = activeCustomer.patience / activeCustomer.maxPatience;
      const speedTip = patienceRatio >= 0.62 ? 6 : patienceRatio >= 0.35 ? 3 : 0;
      const earned = order.price + speedTip;

      celebratingUidRef.current = activeCustomer.uid;
      updateQueue((prev) =>
        prev.map((c) => (c.uid === activeCustomer.uid ? { ...c, mood: 'happy' } : c))
      );

      setTotalCoins((prev) => prev + earned);
      setShiftStats((prev) => {
        const nextStreak = prev.perfectStreak + 1;
        return {
          ...prev,
          coinsEarned: prev.coinsEarned + earned,
          tipsEarned: prev.tipsEarned + speedTip,
          drinksServed: prev.drinksServed + 1,
          perfectStreak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });

      pushFeedback(
        `+${earned} coins!`,
        'success',
        speedTip > 0 ? `Includes +${speedTip} speed tip` : 'Exact match'
      );

      setCup(EMPTY_CUP);
      setPrepHint(null);

      const servedUid = activeCustomer.uid;
      window.setTimeout(() => {
        updateQueue((prev) => prev.filter((c) => c.uid !== servedUid));
        if (celebratingUidRef.current === servedUid) {
          celebratingUidRef.current = null;
        }
      }, 450);
    } else {
      soundFx.playError();
      const targetUid = activeCustomer.uid;
      updateQueue((prev) =>
        prev.map((c) => (c.uid === targetUid ? { ...c, mood: 'confused' } : c))
      );

      window.setTimeout(() => {
        updateQueue((prev) =>
          prev.map((c) =>
            c.uid === targetUid && c.mood === 'confused'
              ? { ...c, mood: c.patience / c.maxPatience < 0.28 ? 'impatient' : 'waiting' }
              : c
          )
        );
      }, 650);

      setShiftStats((prev) => ({
        ...prev,
        perfectStreak: 0,
        mistakes: prev.mistakes + 1,
      }));

      const nextHearts = Math.max(0, heartsRef.current - 1);
      heartsRef.current = nextHearts;
      setHearts(nextHearts);
      if (nextHearts === 0) {
        setGameState('GAME_OVER');
      }

      pushFeedback('Wrong drink!', 'error', '-1 Heart');
      setCup(EMPTY_CUP);
      showPrepHint('Order mismatch! Check the customer bubble and try again.');
    }
  }, [gameState, activeCustomer, cup, pushFeedback, showPrepHint, updateQueue]);

  // Suggested active step for visual guidance
  const activeStep: 1 | 2 | 3 = useMemo(() => {
    if (cup.base === null) return 1;
    if (cup.syrup === null && cup.toppings.length === 0) return 2;
    return 3;
  }, [cup]);

  if (gameState === 'TITLE_MENU') {
    return (
      <>
        <TitleScreen
          bestCoins={bestCoins}
          bestDay={bestDay}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onStartShift={() => startShift(1, true)}
          onOpenRecipes={() => setIsRecipeOpen(true)}
        />
        <RecipeBookModal isOpen={isRecipeOpen} onClose={() => setIsRecipeOpen(false)} />
      </>
    );
  }

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#FFF8F0] text-[#4A3B32]">
      {/* Top Cafe HUD Bar */}
      <header className="shrink-0 bg-[#FFFDF9] border-b-[2.5px] border-[#4A3B32] px-3 sm:px-6 py-2 flex items-center justify-between gap-3 z-20">
        {/* Left: Cafe Wordmark & Day */}
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="font-display text-lg sm:text-xl font-bold text-[#4A3B32] truncate">
            Mochi &amp; Matcha
          </span>
          <span className="text-xs font-bold text-[#5B9A73] whitespace-nowrap shrink-0">
            Day {day}
          </span>
        </div>

        {/* Center: Core Shift Telemetry (Clean unboxed tabular counters) */}
        <div className="flex items-center gap-3 sm:gap-6 text-sm font-bold">
          {/* Shift Timer */}
          <div
            className={`flex items-center gap-1.5 tabular-nums ${
              shiftTimeLeft <= 15 ? 'text-[#D96862]' : 'text-[#4A3B32]'
            }`}
            title="Shift time remaining"
          >
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{formatTimer(shiftTimeLeft)}</span>
          </div>

          <span className="text-[#D4A373] hidden sm:inline" aria-hidden="true">
            ·
          </span>

          {/* Coins */}
          <div className="flex items-center gap-1.5 tabular-nums text-[#A67346]" title="Total coins">
            <Coins className="w-4 h-4 shrink-0 fill-[#F5C563] text-[#4A3B32]" aria-hidden="true" />
            <span>{totalCoins}</span>
          </div>

          <span className="text-[#D4A373] hidden sm:inline" aria-hidden="true">
            ·
          </span>

          {/* Reputation Hearts */}
          <div
            className="flex items-center gap-0.5 sm:gap-1"
            aria-label={`Cafe reputation: ${hearts} of ${MAX_HEARTS} hearts`}
          >
            {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-4 h-4 transition-transform ${
                  idx < hearts
                    ? 'fill-[#FF8C87] text-[#4A3B32]'
                    : 'fill-[#EFE4D6] text-[#C8B4A6]'
                }`}
              />
            ))}
          </div>

          <span className="text-[#D4A373] hidden md:inline" aria-hidden="true">
            ·
          </span>

          <div className="hidden md:flex items-center gap-1 text-xs font-semibold text-[#756054] tabular-nums">
            <span>Served:</span>
            <span className="text-[#4A3B32] font-bold">{shiftStats.drinksServed}</span>
          </div>
        </div>

        {/* Right: Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsRecipeOpen(true)}
            className="min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-[#5B9A73]" aria-hidden="true" />
            <span className="hidden sm:inline">Recipes</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev))
            }
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border-2 border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] transition-transform active:scale-95"
            aria-label={gameState === 'PAUSED' ? 'Resume shift' : 'Pause shift'}
            title={gameState === 'PAUSED' ? 'Resume shift' : 'Pause shift'}
          >
            {gameState === 'PAUSED' ? (
              <Play className="w-4 h-4 fill-[#4A3B32]" />
            ) : (
              <Pause className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border-2 border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] transition-transform active:scale-95"
            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* TOP HALF: Customer Queue & Counter */}
      <section
        aria-label="Customer Counter"
        className="relative flex-[1.02] min-h-0 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFFDF9] to-[#FFF5E8]"
      >
        {/* Decorative Scalloped Storefront Trim */}
        <div className="w-full shrink-0 opacity-90 pointer-events-none">
          <StorefrontAwning className="h-7 sm:h-9" />
        </div>

        {/* Floating Feedback Toast Layer */}
        <div className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1">
          {feedbackList.map((fb) => (
            <div
              key={fb.id}
              className={`animate-float-feedback px-4 py-1.5 rounded-2xl border-2 border-[#4A3B32] shadow-[0_4px_0_rgba(74,59,50,0.16)] font-display font-bold text-sm sm:text-base flex items-center gap-2 whitespace-nowrap ${
                fb.tone === 'success'
                  ? 'bg-[#A8D5BA] text-[#4A3B32]'
                  : 'bg-[#FFB7B2] text-[#4A3B32]'
              }`}
            >
              <span>{fb.text}</span>
              {fb.subtext && <span className="text-xs font-sans font-semibold opacity-85">{fb.subtext}</span>}
            </div>
          ))}
        </div>

        {/* Customer Queue Stage */}
        <div className="flex-1 min-h-0 max-w-6xl w-full mx-auto px-3 sm:px-6 flex items-end justify-between gap-3 sm:gap-6 pb-0">
          {activeCustomer ? (
            <>
              {/* Active Front Customer + Detailed Order Bubble */}
              <div className="flex items-end gap-3 sm:gap-5 flex-1 min-w-0">
                {/* Active Animal Character */}
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={
                      activeCustomer.mood === 'happy'
                        ? 'animate-happy-bounce'
                        : activeCustomer.mood === 'confused'
                          ? 'animate-confused-wobble'
                          : 'animate-gentle-bob'
                    }
                  >
                    <AnimalAvatar
                      species={activeCustomer.species}
                      furColor={activeCustomer.furColor}
                      accentColor={activeCustomer.accentColor}
                      mood={activeCustomer.mood}
                      className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 -mb-2"
                    />
                  </div>
                </div>

                {/* Speech Bubble with Order & Patience Meter */}
                <div className="mb-3 sm:mb-4 relative bg-[#FFFDF9] border-[2.5px] border-[#4A3B32] rounded-3xl shadow-[0_6px_0_rgba(74,59,50,0.1)] px-4 py-3 sm:px-5 sm:py-3.5 max-w-md w-full animate-pop-in">
                  {/* Speech bubble tail pointing left to customer */}
                  <div
                    className="absolute -left-2.5 bottom-6 w-4 h-4 bg-[#FFFDF9] border-l-[2.5px] border-b-[2.5px] border-[#4A3B32] rotate-45"
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-[#756054]">
                      {activeCustomer.name} wants:
                    </span>
                    <span className="text-xs font-bold text-[#A67346] tabular-nums shrink-0">
                      {activeCustomer.order.price} coins
                    </span>
                  </div>

                  <h2 className="font-display text-base sm:text-lg font-bold text-[#4A3B32] leading-tight mb-2.5 truncate">
                    {activeCustomer.order.name}
                  </h2>

                  {/* Visual Step-by-Step Recipe Sequence */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mb-3">
                    {[
                      activeCustomer.order.base,
                      ...(activeCustomer.order.syrup ? [activeCustomer.order.syrup] : []),
                      ...activeCustomer.order.toppings,
                    ].map((ingId, idx) => {
                      const def = ALL_INGREDIENTS[ingId];
                      return (
                        <React.Fragment key={`${activeCustomer.uid}-${ingId}-${idx}`}>
                          {idx > 0 && (
                            <span className="text-xs font-bold text-[#B89F8D]" aria-hidden="true">
                              →
                            </span>
                          )}
                          <div className="flex items-center gap-1.5 bg-[#FFF8F0] border border-[#4A3B32]/20 rounded-xl px-2 py-1">
                            <IngredientIcon id={ingId} className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                            <span className="text-xs font-semibold text-[#4A3B32] whitespace-nowrap">
                              {def.shortName}
                            </span>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Patience Timer Bar (Color + Text State) */}
                  {(() => {
                    const ratio = Math.max(0, Math.min(1, activeCustomer.patience / activeCustomer.maxPatience));
                    const pct = Math.round(ratio * 100);
                    const barColor =
                      ratio > 0.55
                        ? 'bg-[#A8D5BA]'
                        : ratio > 0.28
                          ? 'bg-[#F5C563]'
                          : 'bg-[#FFB7B2]';
                    const statusText =
                      ratio > 0.55 ? 'Happy' : ratio > 0.28 ? 'Waiting' : 'Hurry!';

                    return (
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-2.5 bg-[#F5EBE0] border border-[#4A3B32]/30 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${barColor} transition-all duration-100 rounded-full`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-bold tabular-nums w-12 text-right ${
                            ratio <= 0.28 ? 'text-[#D96862]' : 'text-[#756054]'
                          }`}
                        >
                          {statusText}
                        </span>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Waiting Queue Slots (Next Guests in Line) */}
              <div className="hidden md:flex items-end gap-4 shrink-0 pr-2">
                {queue.slice(1).map((guest, idx) => {
                  const ratio = Math.max(0, Math.min(1, guest.patience / guest.maxPatience));
                  return (
                    <div
                      key={guest.uid}
                      className="flex flex-col items-center opacity-90"
                      title={`${guest.name} waiting in line`}
                    >
                      {/* Compact preview bubble */}
                      <div className="mb-1.5 bg-[#FFFDF9] border-2 border-[#4A3B32]/80 rounded-2xl px-2.5 py-1.5 shadow-sm flex items-center gap-1">
                        <IngredientIcon id={guest.order.base} className="w-5 h-5" />
                        {guest.order.syrup && <IngredientIcon id={guest.order.syrup} className="w-5 h-5" />}
                        {guest.order.toppings.map((t) => (
                          <IngredientIcon key={t} id={t} className="w-5 h-5" />
                        ))}
                      </div>
                      {/* Mini patience sliver */}
                      <div className="w-16 h-1.5 bg-[#F5EBE0] border border-[#4A3B32]/25 rounded-full overflow-hidden mb-1">
                        <div
                          className={`h-full ${
                            ratio > 0.55 ? 'bg-[#A8D5BA]' : ratio > 0.28 ? 'bg-[#F5C563]' : 'bg-[#FFB7B2]'
                          }`}
                          style={{ width: `${Math.round(ratio * 100)}%` }}
                        />
                      </div>
                      <div style={{ transform: `scale(${idx === 0 ? 0.85 : 0.78})` }} className="origin-bottom -mb-2">
                        <AnimalAvatar
                          species={guest.species}
                          furColor={guest.furColor}
                          accentColor={guest.accentColor}
                          mood={guest.mood}
                          className="w-24 h-24"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center pb-6">
              <p className="font-display text-lg text-[#756054]">
                Next cozy guest is walking up to the counter...
              </p>
            </div>
          )}
        </div>

        {/* Warm Caramel Wooden Counter Ledge */}
        <div className="h-4 sm:h-5 w-full bg-[#D4A373] border-y-[2.5px] border-[#4A3B32] shrink-0" />
      </section>

      {/* BOTTOM HALF: Drink Preparation Station */}
      <main
        aria-label="Drink Preparation Station"
        className="flex-1 min-h-0 bg-[#FFF8F0] px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-stretch justify-center overflow-hidden"
      >
        <div className="w-full max-w-6xl flex flex-col md:flex-row items-stretch gap-3 sm:gap-5 min-h-0">
          {/* Left Stage: Live Cup Preview + Serve / Remake Controls */}
          <div className="md:w-[34%] bg-[#FFFDF9] border-[2.5px] border-[#4A3B32] rounded-3xl shadow-[0_6px_0_rgba(74,59,50,0.08)] p-3 sm:p-4 flex flex-row md:flex-col items-center justify-between gap-3 shrink-0">
            {/* Cup Visual */}
            <div className="relative flex flex-col items-center justify-center flex-1 min-h-0">
              <LayeredDrinkCup
                cup={cup}
                className="w-28 h-32 sm:w-36 sm:h-40 md:w-40 md:h-44"
              />
              {/* Helpful guidance toast or current cup contents */}
              <div className="min-h-[22px] flex items-center justify-center mt-0.5">
                {prepHint ? (
                  <p className="text-xs font-bold text-[#D96862] text-center animate-pop-in">
                    {prepHint}
                  </p>
                ) : (
                  <p className="text-xs font-medium text-[#756054] text-center truncate max-w-[230px]">
                    {cup.base
                      ? [
                          ALL_INGREDIENTS[cup.base].shortName,
                          cup.syrup ? ALL_INGREDIENTS[cup.syrup].shortName : null,
                          ...cup.toppings.map((t) => ALL_INGREDIENTS[t].shortName),
                        ]
                          .filter(Boolean)
                          .join(' · ')
                      : 'Tap a 1. Base to start pouring'}
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons: Trash / Remake & Serve */}
            <div className="flex flex-col sm:flex-row md:w-full items-stretch gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleTrashCup}
                disabled={!cup.base && !cup.syrup && cup.toppings.length === 0}
                className="min-h-[44px] px-4 py-2 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#FFB7B2]/55 disabled:opacity-45 disabled:hover:bg-[#FFF8F0] font-display font-bold text-sm text-[#4A3B32] shadow-[0_3px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_1px_0_#4A3B32] disabled:active:translate-y-0 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Remake</span>
              </button>

              <button
                type="button"
                onClick={handleServeDrink}
                disabled={!activeCustomer || !cup.base}
                className="flex-1 min-h-[44px] px-5 py-2 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#93C9A7] disabled:opacity-45 disabled:hover:bg-[#A8D5BA] font-display font-bold text-base text-[#4A3B32] shadow-[0_3px_0_#4A3B32] active:translate-y-[2px] active:shadow-[0_1px_0_#4A3B32] disabled:active:translate-y-0 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Serve Drink</span>
              </button>
            </div>
          </div>

          {/* Right Stage: 3-Category Ingredient Prep Bar */}
          <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
            {/* Category 1: Bases */}
            <div
              className={`bg-[#FFFDF9] border-[2.5px] rounded-3xl p-2.5 sm:p-3 flex flex-col justify-between transition-colors ${
                activeStep === 1 ? 'border-[#5B9A73] shadow-[0_5px_0_rgba(91,154,115,0.18)]' : 'border-[#4A3B32]'
              }`}
            >
              <div className="flex items-center justify-between px-1 mb-1.5">
                <h3 className="font-display text-sm sm:text-base font-bold text-[#4A3B32]">
                  1. Base
                </h3>
                <span className="text-[11px] font-bold text-[#5B9A73]">
                  {cup.base ? 'Poured' : 'Pick 1'}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-2 gap-2 flex-1">
                {BASES.map((ing) => {
                  const isSelected = cup.base === ing.id;
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => handleSelectIngredient(ing)}
                      className={`min-h-[44px] rounded-2xl border-2 p-1.5 sm:p-2 flex flex-col items-center justify-center gap-1 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 ${
                        isSelected
                          ? 'bg-[#A8D5BA]/55 border-[#4A3B32] shadow-[0_2px_0_#4A3B32]'
                          : 'bg-[#FFF8F0] hover:bg-[#F5EBE0] border-[#4A3B32]/80 shadow-[0_3px_0_rgba(74,59,50,0.14)]'
                      }`}
                    >
                      <IngredientIcon id={ing.id} className="w-7 h-7 sm:w-9 sm:h-9" />
                      <span className="text-[11px] sm:text-xs font-bold text-[#4A3B32] leading-tight text-center">
                        {ing.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category 2: Syrups */}
            <div
              className={`bg-[#FFFDF9] border-[2.5px] rounded-3xl p-2.5 sm:p-3 flex flex-col justify-between transition-colors ${
                activeStep === 2 ? 'border-[#D96862] shadow-[0_5px_0_rgba(217,104,98,0.18)]' : 'border-[#4A3B32]'
              }`}
            >
              <div className="flex items-center justify-between px-1 mb-1.5">
                <h3 className="font-display text-sm sm:text-base font-bold text-[#4A3B32]">
                  2. Syrup
                </h3>
                <span className="text-[11px] font-bold text-[#D96862]">
                  {cup.syrup ? 'Added' : 'Optional'}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-2 gap-2 flex-1">
                {SYRUPS.map((ing) => {
                  const isSelected = cup.syrup === ing.id;
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => handleSelectIngredient(ing)}
                      className={`min-h-[44px] rounded-2xl border-2 p-1.5 sm:p-2 flex flex-col items-center justify-center gap-1 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 ${
                        isSelected
                          ? 'bg-[#FFB7B2]/60 border-[#4A3B32] shadow-[0_2px_0_#4A3B32]'
                          : 'bg-[#FFF8F0] hover:bg-[#F5EBE0] border-[#4A3B32]/80 shadow-[0_3px_0_rgba(74,59,50,0.14)]'
                      }`}
                    >
                      <IngredientIcon id={ing.id} className="w-7 h-7 sm:w-9 sm:h-9" />
                      <span className="text-[11px] sm:text-xs font-bold text-[#4A3B32] leading-tight text-center">
                        {ing.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category 3: Toppings */}
            <div
              className={`bg-[#FFFDF9] border-[2.5px] rounded-3xl p-2.5 sm:p-3 flex flex-col justify-between transition-colors ${
                activeStep === 3 ? 'border-[#A67346] shadow-[0_5px_0_rgba(166,115,70,0.18)]' : 'border-[#4A3B32]'
              }`}
            >
              <div className="flex items-center justify-between px-1 mb-1.5">
                <h3 className="font-display text-sm sm:text-base font-bold text-[#4A3B32]">
                  3. Toppings
                </h3>
                <span className="text-[11px] font-bold text-[#A67346] tabular-nums">
                  {cup.toppings.length}/2
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-2 gap-2 flex-1">
                {TOPPINGS.map((ing) => {
                  const isSelected = cup.toppings.includes(ing.id as ToppingId);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => handleSelectIngredient(ing)}
                      className={`min-h-[44px] rounded-2xl border-2 p-1.5 sm:p-2 flex flex-col items-center justify-center gap-1 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 ${
                        isSelected
                          ? 'bg-[#D4A373]/45 border-[#4A3B32] shadow-[0_2px_0_#4A3B32]'
                          : 'bg-[#FFF8F0] hover:bg-[#F5EBE0] border-[#4A3B32]/80 shadow-[0_3px_0_rgba(74,59,50,0.14)]'
                      }`}
                    >
                      <IngredientIcon id={ing.id} className="w-7 h-7 sm:w-9 sm:h-9" />
                      <span className="text-[11px] sm:text-xs font-bold text-[#4A3B32] leading-tight text-center">
                        {ing.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Pause Overlay */}
      {gameState === 'PAUSED' && !isRecipeOpen && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#4A3B32]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
        >
          <div className="w-full max-w-sm bg-[#FFFDF9] border-[3px] border-[#4A3B32] rounded-[2rem] shadow-[0_12px_0_rgba(74,59,50,0.14)] p-6 text-center space-y-4 animate-pop-in">
            <h2 id="pause-title" className="font-display text-2xl font-bold text-[#4A3B32]">
              Coffee Break
            </h2>
            <p className="text-sm text-[#756054]">
              Your shift timer is paused. Ready to get back behind the espresso bar?
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setGameState('PLAYING')}
                className="min-h-[46px] px-6 py-2.5 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#A8D5BA] hover:bg-[#93C9A7] font-display font-bold text-[#4A3B32] shadow-[0_3px_0_#4A3B32] flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-[#4A3B32]" />
                <span>Resume Shift</span>
              </button>
              <button
                type="button"
                onClick={() => startShift(1, true)}
                className="min-h-[44px] px-6 py-2 rounded-2xl border-2 border-[#4A3B32] bg-[#FFF8F0] hover:bg-[#F5EBE0] font-display font-bold text-sm text-[#4A3B32] flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart Day 1</span>
              </button>
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="min-h-[42px] px-6 py-2 rounded-2xl border-2 border-[#4A3B32]/30 hover:bg-[#F5EBE0] font-display font-bold text-sm text-[#756054]"
              >
                Back to Storefront
              </button>
            </div>
          </div>
        </div>
      )}

      {/* End of Shift / Game Over Summary */}
      {(gameState === 'SHIFT_SUMMARY' || gameState === 'GAME_OVER') && (
        <ShiftSummaryModal
          isGameOver={gameState === 'GAME_OVER'}
          stats={shiftStats}
          totalCoins={totalCoins}
          heartsRemaining={hearts}
          onNextDay={() => startShift(day + 1, false)}
          onRestartGame={() => startShift(1, true)}
          onReturnTitle={() => setGameState('TITLE_MENU')}
        />
      )}

      {/* Recipe Book Modal */}
      <RecipeBookModal isOpen={isRecipeOpen} onClose={() => setIsRecipeOpen(false)} />
    </div>
  );
}
