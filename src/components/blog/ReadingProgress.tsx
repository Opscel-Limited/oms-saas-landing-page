'use client';

import { useEffect, useState } from 'react';

/** A thin yellow bar along the top that fills as the article is read. */
const ReadingProgress: React.FC<{ targetId: string }> = ({ targetId }) => {
    const [pct, setPct] = useState(0);

    useEffect(() => {
        const el = document.getElementById(targetId);
        if (!el) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight * 0.6;
            setPct(Math.max(0, Math.min(100, total > 0 ? (-r.top / total) * 100 : 100)));
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
    }, [targetId]);

    return (
        <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
            <div className="h-full bg-primary transition-[width] duration-150 ease-out" style={{ width: `${pct}%` }} />
        </div>
    );
};

export default ReadingProgress;
