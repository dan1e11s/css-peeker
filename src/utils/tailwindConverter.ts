
export const cssToTailwind = (styles: any): string => {
    const classes: string[] = [];

    // Layout
    if (styles.display === 'flex') classes.push('flex');
    if (styles.display === 'grid') classes.push('grid');
    if (styles.display === 'block') classes.push('block');
    if (styles.display === 'inline-block') classes.push('inline-block');
    if (styles.display === 'none') classes.push('hidden');

    if (styles.position === 'absolute') classes.push('absolute');
    if (styles.position === 'relative') classes.push('relative');
    if (styles.position === 'fixed') classes.push('fixed');

    // Spacing (using arbitrary values for precision)


    // Simplified: just use the shorthand if possible, or individual arbitrary values
    // For MVP/Pro tool, arbitrary values are safer for exact matches
    if (styles.padding && styles.padding !== '0px') classes.push(`p-[${styles.padding}]`);
    if (styles.margin && styles.margin !== '0px') classes.push(`m-[${styles.margin}]`);

    // Sizing
    if (styles.width && styles.width !== 'auto') classes.push(`w-[${styles.width}]`);
    if (styles.height && styles.height !== 'auto') classes.push(`h-[${styles.height}]`);

    // Typography
    if (styles.fontSize) classes.push(`text-[${styles.fontSize}]`);

    const weightMap: Record<string, string> = {
        '100': 'font-thin',
        '200': 'font-extralight',
        '300': 'font-light',
        '400': 'font-normal',
        '500': 'font-medium',
        '600': 'font-semibold',
        '700': 'font-bold',
        '800': 'font-extrabold',
        '900': 'font-black',
    };
    if (styles.fontWeight && weightMap[styles.fontWeight]) {
        classes.push(weightMap[styles.fontWeight]);
    }

    if (styles.textAlign) classes.push(`text-${styles.textAlign}`);
    if (styles.fontStyle === 'italic') classes.push('italic');
    if (styles.textDecoration.includes('underline')) classes.push('underline');

    // Colors
    // Helper to format color to hex or rgba for arbitrary value
    // Assuming styles.color is already computed (often rgb/rgba)
    if (styles.color) classes.push(`text-[${styles.color.replace(/\s/g, '')}]`);
    if (styles.backgroundColor && styles.backgroundColor !== 'rgba(0, 0, 0, 0)') {
        classes.push(`bg-[${styles.backgroundColor.replace(/\s/g, '')}]`);
    }

    // Borders & Radius
    if (styles.borderRadius && styles.borderRadius !== '0px') {
        classes.push(`rounded-[${styles.borderRadius}]`);
    }

    // Flex specific
    if (styles.display === 'flex') {
        if (styles.flexDirection === 'column') classes.push('flex-col');
        if (styles.justifyContent) {
            const justifyMap: Record<string, string> = {
                'flex-start': 'justify-start',
                'flex-end': 'justify-end',
                'center': 'justify-center',
                'space-between': 'justify-between',
                'space-around': 'justify-around',
                'space-evenly': 'justify-evenly',
            };
            if (justifyMap[styles.justifyContent]) classes.push(justifyMap[styles.justifyContent]);
        }
        if (styles.alignItems) {
            const alignMap: Record<string, string> = {
                'flex-start': 'items-start',
                'flex-end': 'items-end',
                'center': 'items-center',
                'baseline': 'items-baseline',
                'stretch': 'items-stretch',
            };
            if (alignMap[styles.alignItems]) classes.push(alignMap[styles.alignItems]);
        }
    }

    return classes.join(' ');
};
