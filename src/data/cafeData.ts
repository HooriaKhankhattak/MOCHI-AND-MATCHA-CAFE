import {
  AnimalSpecies,
  BaseId,
  Customer,
  DrinkRecipe,
  IngredientDef,
  IngredientId,
  SyrupId,
  ToppingId,
} from '../types/cafe';

export const SHIFT_DURATION_SECONDS = 90;
export const MAX_HEARTS = 5;
export const MAX_QUEUE_SIZE = 3;

export const BASES: IngredientDef[] = [
  {
    id: 'espresso',
    name: 'Espresso',
    shortName: 'Espresso',
    category: 'base',
    color: '#7C4D34',
    accentColor: '#A87354',
    description: 'Rich double-shot roasted arabica espresso.',
  },
  {
    id: 'matcha',
    name: 'Matcha',
    shortName: 'Matcha',
    category: 'base',
    color: '#93C9A5',
    accentColor: '#CBE8D5',
    description: 'Ceremonial stone-ground Uji green tea.',
  },
  {
    id: 'black_tea',
    name: 'Black Tea',
    shortName: 'Black Tea',
    category: 'base',
    color: '#C87E4B',
    accentColor: '#E5AD80',
    description: 'Fragrant amber Assam leaf brew.',
  },
  {
    id: 'steamed_milk',
    name: 'Steamed Milk',
    shortName: 'Milk',
    category: 'base',
    color: '#FFFDF8',
    accentColor: '#F3E7D9',
    description: 'Velvety microfoam warm oat & dairy milk.',
  },
];

export const SYRUPS: IngredientDef[] = [
  {
    id: 'vanilla',
    name: 'Vanilla',
    shortName: 'Vanilla',
    category: 'syrup',
    color: '#FBE8B6',
    accentColor: '#E8C675',
    description: 'Sweet Madagascar vanilla bean nectar.',
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    shortName: 'Strawberry',
    category: 'syrup',
    color: '#FFB7B2',
    accentColor: '#EB7D77',
    description: 'Crushed sun-ripened berry puree.',
  },
  {
    id: 'brown_sugar',
    name: 'Brown Sugar',
    shortName: 'Brown Sugar',
    category: 'syrup',
    color: '#9E623C',
    accentColor: '#C5895F',
    description: 'Toasted Okinawan muscovado glaze.',
  },
  {
    id: 'caramel',
    name: 'Caramel',
    shortName: 'Caramel',
    category: 'syrup',
    color: '#D4A373',
    accentColor: '#B57D49',
    description: 'Silky salted butterscotch caramel.',
  },
];

export const TOPPINGS: IngredientDef[] = [
  {
    id: 'boba',
    name: 'Boba Pearls',
    shortName: 'Boba',
    category: 'topping',
    color: '#4A3B32',
    accentColor: '#7A6356',
    description: 'Chewy honey-glazed tapioca pearls.',
  },
  {
    id: 'ice',
    name: 'Ice Cubes',
    shortName: 'Ice',
    category: 'topping',
    color: '#D9F2FA',
    accentColor: '#A6DFEE',
    description: 'Crystal-clear chilled cafe cubes.',
  },
  {
    id: 'whipped_cream',
    name: 'Whipped Cream',
    shortName: 'Whipped Cream',
    category: 'topping',
    color: '#FFFDF9',
    accentColor: '#EFE4D6',
    description: 'Fluffy cloud-piped sweet cream.',
  },
  {
    id: 'cherry',
    name: 'Cherry',
    shortName: 'Cherry',
    category: 'topping',
    color: '#E55B64',
    accentColor: '#F79CA2',
    description: 'Glossy maraschino cherry on top.',
  },
];

export const ALL_INGREDIENTS: Record<IngredientId, IngredientDef> = [...BASES, ...SYRUPS, ...TOPPINGS].reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<IngredientId, IngredientDef>
);

export const SIGNATURE_RECIPES: DrinkRecipe[] = [
  {
    id: 'strawberry-matcha-cloud',
    name: 'Strawberry Matcha Cloud',
    base: 'matcha',
    syrup: 'strawberry',
    toppings: ['whipped_cream'],
    price: 18,
  },
  {
    id: 'brown-sugar-boba-milk',
    name: 'Brown Sugar Boba Milk',
    base: 'steamed_milk',
    syrup: 'brown_sugar',
    toppings: ['boba'],
    price: 18,
  },
  {
    id: 'iced-caramel-macchiato',
    name: 'Iced Caramel Espresso',
    base: 'espresso',
    syrup: 'caramel',
    toppings: ['ice'],
    price: 18,
  },
  {
    id: 'vanilla-cream-milk',
    name: 'Vanilla Cloud Milk',
    base: 'steamed_milk',
    syrup: 'vanilla',
    toppings: ['whipped_cream', 'cherry'],
    price: 22,
  },
  {
    id: 'iced-matcha-boba',
    name: 'Chilled Matcha Boba',
    base: 'matcha',
    syrup: 'vanilla',
    toppings: ['boba', 'ice'],
    price: 22,
  },
  {
    id: 'classic-boba-tea',
    name: 'Brown Sugar Milk Tea',
    base: 'black_tea',
    syrup: 'brown_sugar',
    toppings: ['boba'],
    price: 18,
  },
  {
    id: 'berry-tea-parfait',
    name: 'Berry Cream Black Tea',
    base: 'black_tea',
    syrup: 'strawberry',
    toppings: ['whipped_cream', 'cherry'],
    price: 22,
  },
  {
    id: 'espresso-cherry-sundae',
    name: 'Caramel Cherry Espresso',
    base: 'espresso',
    syrup: 'caramel',
    toppings: ['whipped_cream', 'cherry'],
    price: 22,
  },
];

const SIMPLE_RECIPES: DrinkRecipe[] = [
  {
    id: 'matcha-ice',
    name: 'Iced Uji Matcha',
    base: 'matcha',
    syrup: null,
    toppings: ['ice'],
    price: 12,
  },
  {
    id: 'matcha-vanilla',
    name: 'Vanilla Matcha Latte',
    base: 'matcha',
    syrup: 'vanilla',
    toppings: [],
    price: 14,
  },
  {
    id: 'espresso-caramel',
    name: 'Caramel Espresso',
    base: 'espresso',
    syrup: 'caramel',
    toppings: [],
    price: 14,
  },
  {
    id: 'espresso-ice',
    name: 'Iced Americano',
    base: 'espresso',
    syrup: null,
    toppings: ['ice'],
    price: 12,
  },
  {
    id: 'tea-boba',
    name: 'Classic Boba Black Tea',
    base: 'black_tea',
    syrup: null,
    toppings: ['boba'],
    price: 14,
  },
  {
    id: 'strawberry-milk',
    name: 'Strawberry Steamed Milk',
    base: 'steamed_milk',
    syrup: 'strawberry',
    toppings: [],
    price: 14,
  },
  {
    id: 'milk-cream',
    name: 'Steamed Milk Cloud',
    base: 'steamed_milk',
    syrup: null,
    toppings: ['whipped_cream'],
    price: 12,
  },
  {
    id: 'vanilla-tea',
    name: 'Vanilla Black Tea',
    base: 'black_tea',
    syrup: 'vanilla',
    toppings: [],
    price: 14,
  },
];

const ANIMAL_CAST: Array<{
  species: AnimalSpecies;
  names: string[];
  furColor: string;
  accentColor: string;
}> = [
  {
    species: 'cat',
    names: ['Mochi', 'Yuzu', 'Sesame', 'Kinako'],
    furColor: '#FFE8D6',
    accentColor: '#F4A28C',
  },
  {
    species: 'bunny',
    names: ['Pudding', 'Daifuku', 'Clover', 'Shortcake'],
    furColor: '#FFFDF9',
    accentColor: '#FFB7B2',
  },
  {
    species: 'bear',
    names: ['Kuma', 'Chestnut', 'Maple', 'Biscuit'],
    furColor: '#D9A77C',
    accentColor: '#F6DFC7',
  },
  {
    species: 'frog',
    names: ['Sprout', 'Matcha', 'Dewdrop', 'Pebble'],
    furColor: '#A8D5BA',
    accentColor: '#FFB7B2',
  },
];

function randomChoice<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildProceduralRecipe(day: number): DrinkRecipe {
  const base = randomChoice(BASES).id as BaseId;
  const syrup = randomChoice(SYRUPS).id as SyrupId;
  const allToppings: ToppingId[] = ['boba', 'ice', 'whipped_cream', 'cherry'];

  // Day 1: mostly 2-3 ingredients; Day 2+: always 3 ingredients, with some 4-ingredient doubles on Day 3+
  const includeDoubleTopping = day >= 3 ? Math.random() < 0.35 : day === 2 ? Math.random() < 0.15 : false;
  const firstTopping = randomChoice(allToppings);
  const toppings: ToppingId[] = [firstTopping];

  if (includeDoubleTopping) {
    const remaining = allToppings.filter((t) => t !== firstTopping);
    toppings.push(randomChoice(remaining));
  }

  const baseInfo = ALL_INGREDIENTS[base];
  const syrupInfo = ALL_INGREDIENTS[syrup];
  const toppingNames = toppings.map((t) => ALL_INGREDIENTS[t].shortName).join(' & ');

  return {
    id: `custom-${base}-${syrup}-${toppings.join('-')}`,
    name: `${syrupInfo.shortName} ${baseInfo.shortName} w/ ${toppingNames}`,
    base,
    syrup,
    toppings,
    price: 14 + toppings.length * 4,
  };
}

export function generateCustomerOrder(day: number): DrinkRecipe {
  if (day === 1) {
    // 60% simple 2-ingredient recipes, 40% classic 3-ingredient signature recipes
    if (Math.random() < 0.6) {
      return randomChoice(SIMPLE_RECIPES);
    }
    const threeIngSignatures = SIGNATURE_RECIPES.filter((r) => r.toppings.length === 1);
    return randomChoice(threeIngSignatures);
  }

  if (day === 2) {
    if (Math.random() < 0.55) {
      return randomChoice(SIGNATURE_RECIPES);
    }
    return buildProceduralRecipe(day);
  }

  // Day 3+: lively mix of signature and multi-topping orders
  if (Math.random() < 0.4) {
    return randomChoice(SIGNATURE_RECIPES);
  }
  return buildProceduralRecipe(day);
}

export function createCustomer(day: number, uidCounter: number): Customer {
  const template = randomChoice(ANIMAL_CAST);
  const name = randomChoice(template.names);
  const order = generateCustomerOrder(day);

  // Patience scales politely with day progression: Day 1 ~28s, Day 2 ~23s, Day 3 ~20s, floor at 15s
  const ingredientCount = 1 + (order.syrup ? 1 : 0) + order.toppings.length;
  const basePatience = Math.max(15, 27 - (day - 1) * 3.2) + (ingredientCount >= 4 ? 3 : 0);

  return {
    uid: `cust-${uidCounter}-${Date.now()}`,
    name,
    species: template.species,
    furColor: template.furColor,
    accentColor: template.accentColor,
    order,
    patience: basePatience,
    maxPatience: basePatience,
    mood: 'waiting',
    arrivedAt: Date.now(),
  };
}
