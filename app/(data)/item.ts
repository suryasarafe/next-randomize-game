import {
  Apple, Banana, Car, Bike, Dog, Gem, Sparkles, LucideIcon,
  Cherry, Grape, Bird, Fish, Rabbit, Turtle, Mouse, Rat,
  Bus, Train, Plane, Truck, Tractor, Rocket, Helicopter,
  Trophy, Star, Crown, Diamond, Zap, Shield, Heart,
  Cat
} from 'lucide-react';

export type Rarity = 'Common' | 'Rare' | 'Legendary';

export interface Item {
  name: string;
  type: string;
  rarity: Rarity;
  value: number;
  weight: number;
}

export const itemsData: Record<string, Item[]> = {
  fruit: [
    { name: 'Apple', type: 'Fruit', rarity: 'Common', value: 10, weight: 100 },
    { name: 'Banana', type: 'Fruit', rarity: 'Common', value: 5, weight: 80 },
    { name: 'Cherry', type: 'Fruit', rarity: 'Common', value: 15, weight: 60 },
    { name: 'Grape', type: 'Fruit', rarity: 'Common', value: 8, weight: 70 },
    { name: 'Lemon', type: 'Fruit', rarity: 'Common', value: 5, weight: 50 },
    { name: 'Orange', type: 'Fruit', rarity: 'Common', value: 12, weight: 65 },
    { name: 'Kiwi', type: 'Fruit', rarity: 'Rare', value: 25, weight: 30 },
    { name: 'Mango', type: 'Fruit', rarity: 'Rare', value: 30, weight: 25 },
    { name: 'Peach', type: 'Fruit', rarity: 'Rare', value: 20, weight: 35 },
    { name: 'Pear', type: 'Fruit', rarity: 'Common', value: 10, weight: 40 },
    { name: 'Pineapple', type: 'Fruit', rarity: 'Rare', value: 50, weight: 15 },
    { name: 'Strawberry', type: 'Fruit', rarity: 'Common', value: 15, weight: 55 },
    { name: 'Blueberry', type: 'Fruit', rarity: 'Rare', value: 20, weight: 20 },
    { name: 'Watermelon', type: 'Fruit', rarity: 'Rare', value: 40, weight: 10 },
    { name: 'Melon', type: 'Fruit', rarity: 'Rare', value: 35, weight: 12 },
  ],
  animals: [
    { name: 'Dog', type: 'Animal', rarity: 'Common', value: 50, weight: 80 },
    { name: 'Cat', type: 'Animal', rarity: 'Common', value: 45, weight: 80 },
    { name: 'Bird', type: 'Animal', rarity: 'Common', value: 30, weight: 60 },
    { name: 'Fish', type: 'Animal', rarity: 'Common', value: 20, weight: 70 },
    { name: 'Rabbit', type: 'Animal', rarity: 'Rare', value: 100, weight: 20 },
    { name: 'Turtle', type: 'Animal', rarity: 'Rare', value: 80, weight: 25 },
    { name: 'Snake', type: 'Animal', rarity: 'Rare', value: 120, weight: 15 },
    { name: 'Mouse', type: 'Animal', rarity: 'Common', value: 10, weight: 90 },
    { name: 'Hamster', type: 'Animal', rarity: 'Common', value: 40, weight: 50 },
    { name: 'Lizard', type: 'Animal', rarity: 'Rare', value: 90, weight: 15 },
    { name: 'Frog', type: 'Animal', rarity: 'Common', value: 15, weight: 60 },
    { name: 'Ferret', type: 'Animal', rarity: 'Rare', value: 150, weight: 10 },
    { name: 'Chinchilla', type: 'Animal', rarity: 'Rare', value: 200, weight: 8 },
    { name: 'Parrot', type: 'Animal', rarity: 'Rare', value: 300, weight: 5 },
    { name: 'Goldfish', type: 'Animal', rarity: 'Common', value: 5, weight: 100 },
  ],
  transportation: [
    { name: 'Car', type: 'Transportation', rarity: 'Rare', value: 500, weight: 20 },
    { name: 'Bicycle', type: 'Transportation', rarity: 'Common', value: 100, weight: 60 },
    { name: 'Bus', type: 'Transportation', rarity: 'Common', value: 200, weight: 40 },
    { name: 'Train', type: 'Transportation', rarity: 'Rare', value: 1000, weight: 10 },
    { name: 'Plane', type: 'Transportation', rarity: 'Legendary', value: 5000, weight: 2 },
    { name: 'Boat', type: 'Transportation', rarity: 'Rare', value: 800, weight: 15 },
    { name: 'Truck', type: 'Transportation', rarity: 'Rare', value: 600, weight: 18 },
    { name: 'Tractor', type: 'Transportation', rarity: 'Rare', value: 400, weight: 20 },
    { name: 'Rocket', type: 'Transportation', rarity: 'Legendary', value: 10000, weight: 1 },
    { name: 'Helicopter', type: 'Transportation', rarity: 'Legendary', value: 8000, weight: 1 },
    { name: 'Scooter', type: 'Transportation', rarity: 'Common', value: 50, weight: 80 },
    { name: 'Skateboard', type: 'Transportation', rarity: 'Common', value: 40, weight: 90 },
    { name: 'Unicycle', type: 'Transportation', rarity: 'Rare', value: 300, weight: 10 },
    { name: 'Submarine', type: 'Transportation', rarity: 'Legendary', value: 9000, weight: 1 },
    { name: 'Jetpack', type: 'Transportation', rarity: 'Legendary', value: 9500, weight: 1 },
  ],
  special: [
    { name: 'Golden Statuette', type: 'Special', rarity: 'Legendary', value: 5000, weight: 5 },
    { name: 'Trophy', type: 'Special', rarity: 'Rare', value: 1000, weight: 20 },
    { name: 'Star', type: 'Special', rarity: 'Rare', value: 500, weight: 30 },
    { name: 'Crown', type: 'Special', rarity: 'Legendary', value: 7500, weight: 3 },
    { name: 'Diamond', type: 'Special', rarity: 'Legendary', value: 6000, weight: 4 },
    { name: 'Zap', type: 'Special', rarity: 'Rare', value: 300, weight: 40 },
    { name: 'Shield', type: 'Special', rarity: 'Rare', value: 400, weight: 35 },
    { name: 'Heart', type: 'Special', rarity: 'Rare', value: 200, weight: 50 },
    { name: 'Medal', type: 'Special', rarity: 'Rare', value: 600, weight: 25 },
    { name: 'Sword', type: 'Special', rarity: 'Rare', value: 800, weight: 15 },
    { name: 'Scroll', type: 'Special', rarity: 'Common', value: 50, weight: 100 },
    { name: 'Key', type: 'Special', rarity: 'Common', value: 30, weight: 120 },
    { name: 'Ring', type: 'Special', rarity: 'Rare', value: 900, weight: 10 },
    { name: 'Coin', type: 'Special', rarity: 'Common', value: 10, weight: 200 },
    { name: 'Badge', type: 'Special', rarity: 'Common', value: 20, weight: 150 },
  ]
};

const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const allItems: Item[] = Object.values(itemsData).flat();

export const iconMap: Record<string, LucideIcon> = {
  // Fruits
  'Apple': Apple,
  'Banana': Banana,
  'Cherry': Cherry,
  'Grape': Grape,
  
  // Animals
  'Dog': Dog,
  'Cat': Cat,
  'Bird': Bird,
  'Fish': Fish,
  'Rabbit': Rabbit,
  'Turtle': Turtle,
  'Mouse': Mouse,
  'Hamster': Rat,
  'Parrot': Bird,
  'Goldfish': Fish,

  // Transportation
  'Car': Car,
  'Bicycle': Bike,
  'Bus': Bus,
  'Train': Train,
  'Plane': Plane,
  'Truck': Truck,
  'Tractor': Tractor,
  'Rocket': Rocket,
  'Helicopter': Helicopter,
  'Scooter': Bike,
  'Jetpack': Rocket,

  // Special
  'Golden Statuette': Gem,
  'Trophy': Trophy,
  'Star': Star,
  'Crown': Crown,
  'Diamond': Diamond,
  'Zap': Zap,
  'Shield': Shield,
  'Heart': Heart,
  'default': Sparkles,
};

export const getRandomItemWeighted = (items: Item[]): Item => {
  
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;

  const suffledItems = shuffleArray(items);
  for (const item of suffledItems) {
    if (random < item.weight) {
      return item;
    }
    random -= item.weight;
  }

  return items[0];
};