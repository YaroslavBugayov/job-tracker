export const getCSSVariableValue = (variable: string) => {
    return getComputedStyle(document.documentElement).getPropertyValue(variable);
};

export const hexToRgb = (hex: string): { r: number, g: number, b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
        }
        : null;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
    return '#' + [r, g, b].map(x => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

export const interpolateColor = (
    startColor: string,
    endColor: string,
    percentage: number
): string | null => {
    const start = hexToRgb(startColor);
    const end = hexToRgb(endColor);

    if (!start || !end) return null;

    const r = Math.round(start.r + (end.r - start.r) * percentage);
    const g = Math.round(start.g + (end.g - start.g) * percentage);
    const b = Math.round(start.b + (end.b - start.b) * percentage);

    return rgbToHex(r, g, b);
};

export const getGradientColor = (
    steps: number,
    index: number
): {
    backgroundColor: string | null,
    isDarkText: boolean,
} => {

    const sunsetColors = [
        getCSSVariableValue('--color-sunset-1'),
        getCSSVariableValue('--color-sunset-2'),
        getCSSVariableValue('--color-sunset-3'),
        getCSSVariableValue('--color-sunset-4'),
        getCSSVariableValue('--color-sunset-5'),
        getCSSVariableValue('--color-sunset-6'),
    ];

    if (steps <= 6) {
        return {
            backgroundColor: sunsetColors[index - 1],
            isDarkText: index === 5 || index === 6,
        };
    }

    const percentage = index / steps;

    return {
        backgroundColor: interpolateColor(sunsetColors[0], sunsetColors[5], percentage),
        isDarkText: percentage > 0.6,
    };
};
