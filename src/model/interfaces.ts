import Mage from "./Mage";

export interface Expedition {
  battle: number;
  mages: Mage[];
  supplyCards: string[];
  banishedSupplyCards: string[];
}

export interface Nameable {
  name: string;
}
