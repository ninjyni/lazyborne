//TODO rename this file to something more descriptive

import gemOptions from "@/assets/gems.json";
import mageOptions from "@/assets/mages.json";
import nemesisOptions from "@/assets/nemeses.json";
import relicOptions from "@/assets/relics.json";
import spellOptions from "@/assets/spells.json";
import Card from "@/model/Card";
import Mage from "@/model/Mage";
import Nemesis from "@/model/Nemesis";

export function getMages(): Mage[] {
  return mageOptions.data.map((data: any) => new Mage(data));
}

export function getNemeses(): Nemesis[] {
  return nemesisOptions.data.map((data: any) => new Nemesis(data));
}

export function getGems(): Card[] {
  return gemOptions.data.map((data: any) => new Card(data));
}

export function getRelics(): Card[] {
  return relicOptions.data.map((data: any) => new Card(data));
}

export function getSpells(): Card[] {
  return spellOptions.data.map((data: any) => new Card(data));
}
