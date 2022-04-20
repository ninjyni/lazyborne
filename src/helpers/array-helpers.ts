import { ExpansionSet } from "@/enums/enums";
import type { Nameable } from "@/model/interfaces";

/**
 * Shuffles the given array
 *
 * @param items Array of items to be shuffled
 * @returns Copy of array with items in randomized order
 */
export function shuffle<T>(items: T[]): T[] {
  const array = [...items];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/**
 * Selects n random items from given array.
 *
 * @param items Array<Nameable> of items to select from
 * @param count Number of items to select, 1 by default
 * @returns Randomly selected items, sorted with by name attribute
 */
export function selectRandomItem<T extends Nameable>(items: T[], count = 1): T[] {
  return shuffle([...items])
    .slice(0, count)
    .sort((a, b) => a.name?.localeCompare(b.name));
}
