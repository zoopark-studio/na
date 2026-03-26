import { BALANCED_CHARACTER_TYPE, CHARACTER_TYPE_GRID } from "@/data/characterTypes";
import type { ElementScores } from "@/types/analysis";
import { ELEMENT_KEYS, type ElementKey } from "@/types/element";
import type { CharacterType } from "@/types/characterType";

const BALANCED_THRESHOLD = 2;

export function determineCharacterType(scores: ElementScores): CharacterType {
  let strongest: ElementKey = "mok";
  let weakest: ElementKey = "mok";

  for (const key of ELEMENT_KEYS) {
    if (scores[key] > scores[strongest]) {
      strongest = key;
    }
    if (scores[key] < scores[weakest]) {
      weakest = key;
    }
  }

  if (scores[strongest] - scores[weakest] < BALANCED_THRESHOLD) {
    return BALANCED_CHARACTER_TYPE;
  }

  const matchedType = CHARACTER_TYPE_GRID[strongest][weakest];
  if (!matchedType) {
    return BALANCED_CHARACTER_TYPE;
  }

  return matchedType;
}
