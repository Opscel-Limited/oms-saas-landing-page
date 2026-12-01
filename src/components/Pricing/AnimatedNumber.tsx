'use client';

import { useEffect, useRef, useState } from 'react';

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

/** Tweens a price to its new value (~350ms); jumps straight there under reduced motion. */
const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
    const [shown, setShown] = useState(value);
    const from = useRef(value);

    useEffect(() => {
        const start = from.current;
        if (start === value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            from.current = value;
            setShown(value);
            return;
        }
        const t0 = performance.now();
        let raf = 0;
        const step = (t: number) => {
            const p = Math.min(1, (t - t0) / 350);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = start + (value - start) * eased;
            setShown(p < 1 ? Math.round(v * 2) / 2 : value);
            if (p < 1) raf = requestAnimationFrame(step);
            else from.current = value;
        };
        raf = requestAnimationFrame(step);
        return () => { cancelAnimationFrame(raf); from.current = value; };
    }, [value]);

    return <>{fmt(shown)}</>;
};

export default AnimatedNumber;
