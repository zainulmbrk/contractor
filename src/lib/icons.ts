import type { ElementType } from "react";
import {
  FaHome,
  FaTools,
  FaDraftingCompass,
  FaCouch,
  FaHardHat,
  FaPaintRoller,
  FaRulerCombined,
  FaBuilding,
  FaWrench,
} from "react-icons/fa";

const icons: Record<string, ElementType> = {
  home: FaHome,
  tools: FaTools,
  draft: FaDraftingCompass,
  couch: FaCouch,
  hardhat: FaHardHat,
  paint: FaPaintRoller,
  ruler: FaRulerCombined,
  building: FaBuilding,
  wrench: FaWrench,
};

export function getServiceIcon(key: string): ElementType {
  return icons[key] ?? FaHome;
}
