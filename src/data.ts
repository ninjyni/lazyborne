//TODO rename this file to something more descriptive

import expansionOptions from "@/assets/expansions.json";
import gemOptions from "@/assets/gems.json";
import mageOptions from "@/assets/mages.json";
import nemesisOptions from "@/assets/nemeses.json";
import relicOptions from "@/assets/relics.json";
import spellOptions from "@/assets/spells.json";
import Card from "@/model/Card";
import Expansion from "@/model/Expansion";
import Mage from "@/model/Mage";
import Nemesis from "@/model/Nemesis";
import type { CardData, ExpansionData } from "@/model/interfaces";

export function getMages(): Mage[] {
  return mageOptions.data.map((data: CardData) => new Mage(mapExpansion(data)));
}

export function getNemeses(): Nemesis[] {
  return nemesisOptions.data.map((data: CardData) => new Nemesis(mapExpansion(data)));
}

export function getGems(): Card[] {
  return gemOptions.data.map((data: CardData) => new Card(mapExpansion(data)));
}

export function getRelics(): Card[] {
  return relicOptions.data.map((data: CardData) => new Card(mapExpansion(data)));
}

export function getSpells(): Card[] {
  return spellOptions.data.map((data: CardData) => new Card(mapExpansion(data)));
}

export function getExpansions(): Expansion[] {
  return expansionOptions.data.map((data: ExpansionData) => new Expansion(data));
}

const mapExpansion = (data: any | Expansion): any => {
  // TODO Dirty fix so that expansion data isn't overridden with undefined if it's already an object
  if (data.expansion.name) return data;
  data.expansion = getExpansions().find(expansion => expansion.name === data.expansion);
  return data;
}