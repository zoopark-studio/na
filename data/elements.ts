import { ELEMENTS, type ElementKey } from "@/types/element";

export { ELEMENTS, ELEMENT_KEYS } from "@/types/element";

export const ELEMENT_BG_CLASSES: Record<ElementKey, string> = {
  mok: "bg-el-mok/15",
  hwa: "bg-el-hwa/15",
  to: "bg-el-to/15",
  geum: "bg-el-geum/15",
  su: "bg-el-su/15",
};

export const ELEMENT_TEXT_CLASSES: Record<ElementKey, string> = {
  mok: "text-el-mok",
  hwa: "text-el-hwa",
  to: "text-el-to",
  geum: "text-el-geum",
  su: "text-el-su",
};

export const ELEMENT_BORDER_CLASSES: Record<ElementKey, string> = {
  mok: "border-el-mok/30",
  hwa: "border-el-hwa/30",
  to: "border-el-to/30",
  geum: "border-el-geum/30",
  su: "border-el-su/30",
};

export function getElementLabel(key: ElementKey): string {
  const el = ELEMENTS[key];
  return `${el.nameKo}(${el.hanja})`;
}
