import { ExpansionSet } from "@/enums/enums";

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
 * @param items Array of items to select from
 * @param count Number of items to select, 1 by default
 * @returns Randomly selected items, sorted with default sort
 */
export function selectRandomItem<T>(items: T[], count = 1): T[] {
  return shuffle([...items])
    .slice(0, count)
    .sort();
}

/**
 * Selects items from given item map based on expansion set
 *
 * @param expansions Which expansion to use when filtering
 * @param itemMap Which item map to use
 * @returns Items selected by expansion, sorted with default sort
 */
export function selectByExpansionSet<T>(expansions: ExpansionSet[], itemMap: Map<ExpansionSet, T[]>): T[] {
  return expansions
    .reduce((selectableItems, mapKey) => {
      return selectableItems.concat(itemMap.get(mapKey) || []);
    }, [] as T[])
    .sort();
}
