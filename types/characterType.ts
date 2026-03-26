import type { ElementKey } from "./element";

export interface CharacterType {
  id: string;
  name: string;
  strongElement: ElementKey;
  weakElement: ElementKey;
  oneLiner: string;
  description: string;
  advice: string;
  shareText: string;
}
