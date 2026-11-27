export type BaseId = 'espresso' | 'matcha' | 'black_tea' | 'steamed_milk';
export type SyrupId = 'vanilla' | 'strawberry' | 'brown_sugar' | 'caramel';
export type ToppingId = 'boba' | 'ice' | 'whipped_cream' | 'cherry';
export type IngredientId = BaseId | SyrupId | ToppingId;
export type IngredientCategory = 'base' | 'syrup' | 'topping';

export interface IngredientDef {
  id: IngredientId;
  name: string;
  shortName: string;
  category: IngredientCategory;
  color: string;
  accentColor: string;
  description: string;
}

export interface DrinkRecipe {
  id: string;
  name: string;
  base: BaseId;
  syrup: SyrupId | null;
  toppings: ToppingId[];
  price: number;
}

export interface CupContents {
  base: BaseId | null;
  syrup: SyrupId | null;
  toppings: ToppingId[];
  stepOrderValid: boolean;
}

export type AnimalSpecies = 'cat' | 'bunny' | 'bear' | 'frog';
export type CustomerMood = 'waiting' | 'happy' | 'confused' | 'impatient';

export interface Customer {
  uid: string;
  name: string;
  species: AnimalSpecies;
  furColor: string;
  accentColor: string;
  order: DrinkRecipe;
  patience: number;
  maxPatience: number;
  mood: CustomerMood;
  arrivedAt: number;
}

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'SHIFT_SUMMARY' | 'GAME_OVER';

export interface ShiftStats {
  day: number;
  coinsEarned: number;
  tipsEarned: number;
  drinksServed: number;
  perfectStreak: number;
  bestStreak: number;
  mistakes: number;
  walkouts: number;
}

export interface FloatingFeedback {
  id: string;
  text: string;
  subtext?: string;
  tone: 'success' | 'warning' | 'error';
}
