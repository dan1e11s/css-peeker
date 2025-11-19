export const rgbToHex = (rgb: string): string => {
    // Handle rgb(r, g, b) and rgba(r, g, b, a)
    const values = rgb.match(/\d+/g);
    if (!values) return rgb;

    const r = parseInt(values[0]);
    const g = parseInt(values[1]);
    const b = parseInt(values[2]);

    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

export const getComputedStyles = (element: HTMLElement) => {
    const styles = window.getComputedStyle(element);

    return {
        fontFamily: styles.fontFamily.split(',')[0].replace(/['"]/g, ''),
        fontSize: styles.fontSize,
        fontWeight: styles.fontWeight,
        lineHeight: styles.lineHeight,
        color: rgbToHex(styles.color),
        backgroundColor: rgbToHex(styles.backgroundColor),
        width: styles.width,
        height: styles.height,
        padding: styles.padding,
        margin: styles.margin,
        display: styles.display,
        position: styles.position,
        zIndex: styles.zIndex,
        borderRadius: styles.borderRadius,
        border: styles.border,
        boxShadow: styles.boxShadow,
        flexDirection: styles.flexDirection,
        justifyContent: styles.justifyContent,
        alignItems: styles.alignItems,
        textAlign: styles.textAlign,
        fontStyle: styles.fontStyle,
        textDecoration: styles.textDecoration,
    };
};

export const getAssetUrl = (element: HTMLElement): string | null => {
    if (element instanceof HTMLImageElement) {
        return element.src;
    }
    const bgImage = window.getComputedStyle(element).backgroundImage;
    if (bgImage && bgImage !== 'none') {
        const match = bgImage.match(/url\(['"]?(.*?)['"]?\)/);
        if (match) return match[1];
    }
    return null;
};

export const getElementPalette = (element: HTMLElement, maxDepth: number = 5): string[] => {
    const colors = new Set<string>();
    const neutralColors = new Set<string>(); // For black/white

    const isTransparent = (rgbString: string): boolean => {
        // Check if alpha channel is 0 or if it's 'transparent'
        if (rgbString === 'transparent') return true;
        const alphaMatch = rgbString.match(/rgba?\([^)]+,\s*([\d.]+)\)/);
        if (alphaMatch && parseFloat(alphaMatch[1]) === 0) return true;
        return false;
    };

    const traverse = (el: HTMLElement, currentDepth: number) => {
        if (currentDepth > maxDepth) return;

        const style = window.getComputedStyle(el);

        // Process text color
        if (!isTransparent(style.color)) {
            const colorHex = rgbToHex(style.color);
            if (colorHex === '#000000' || colorHex === '#FFFFFF') {
                neutralColors.add(colorHex);
            } else {
                colors.add(colorHex);
            }
        }

        // Process background color
        if (!isTransparent(style.backgroundColor)) {
            const bgHex = rgbToHex(style.backgroundColor);
            if (bgHex === '#000000' || bgHex === '#FFFFFF') {
                neutralColors.add(bgHex);
            } else {
                colors.add(bgHex);
            }
        }

        // Traverse children
        Array.from(el.children).forEach(child => {
            if (child instanceof HTMLElement) {
                traverse(child, currentDepth + 1);
            }
        });
    };

    traverse(element, 0);

    // Combine colors: prioritize non-neutral colors, add neutrals only if we have space
    const result = Array.from(colors);

    // Add black/white only if we have other colors and space available
    if (result.length > 0 && result.length < 12) {
        neutralColors.forEach(neutral => {
            if (result.length < 12) {
                result.push(neutral);
            }
        });
    }

    return result.slice(0, 12); // Limit to 12 colors
};
