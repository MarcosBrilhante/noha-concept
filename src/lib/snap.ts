// Arrastar para a esquerda (dragPx negativo) avança; cada stepPx é uma versão; limita em [0, count-1].
export function snapIndex(dragPx: number, startIndex: number, stepPx: number, count: number): number {
  return Math.min(count - 1, Math.max(0, Math.round(startIndex - dragPx / stepPx)));
}
