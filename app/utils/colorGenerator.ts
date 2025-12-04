/**
 * Генератор палитры цветов для Tailwind CSS
 * Создает оттенки от 50 до 900 на основе базового цвета
 */

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 0, g: 0, b: 0 }
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map((x) => {
    const hex = x.toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }).join('')
}

function lighten(color: string, amount: number): string {
  const rgb = hexToRgb(color)
  const r = Math.min(255, Math.round(rgb.r + (255 - rgb.r) * amount))
  const g = Math.min(255, Math.round(rgb.g + (255 - rgb.g) * amount))
  const b = Math.min(255, Math.round(rgb.b + (255 - rgb.b) * amount))
  return rgbToHex(r, g, b)
}

function darken(color: string, amount: number): string {
  const rgb = hexToRgb(color)
  const r = Math.max(0, Math.round(rgb.r * (1 - amount)))
  const g = Math.max(0, Math.round(rgb.g * (1 - amount)))
  const b = Math.max(0, Math.round(rgb.b * (1 - amount)))
  return rgbToHex(r, g, b)
}

export function generateColorPalette(baseColor: string) {
  return {
    50: lighten(baseColor, 0.95),
    100: lighten(baseColor, 0.85),
    200: lighten(baseColor, 0.7),
    300: lighten(baseColor, 0.5),
    400: lighten(baseColor, 0.3),
    500: baseColor, // Основной цвет
    600: darken(baseColor, 0.1),
    700: darken(baseColor, 0.2),
    800: darken(baseColor, 0.3),
    900: darken(baseColor, 0.4),
  }
}

// Пример использования:
// const redPalette = generateColorPalette('#CD2628')
// const bluePalette = generateColorPalette('#0961A0')




