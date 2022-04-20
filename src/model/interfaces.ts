import type Mage from "./Mage";

export interface Expedition {
  battle: number;
  mages: Mage[];
  supplyCards: string[];
  banishedSupplyCards: string[];
}

export interface Nameable {
  name: string;
}

export interface CardData {
  name: string;
  expansion?: string;
}

export interface ExpansionData {
  name: string;
  abbreviation: string;
}
