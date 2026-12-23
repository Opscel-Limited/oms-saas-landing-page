import React from 'react';
import clsx from 'clsx';

/** Plain comparison table. Three or more columns scroll sideways on phones; two fit. */
const DataTable: React.FC<{ head: string[]; rows: string[][] }> = ({ head, rows }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-border">
        <table className={clsx('w-full text-left', head.length > 2 && 'min-w-[30rem]')}>
            <thead className="bg-hero-background">
                <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-heading font-bold text-foreground">{h}</th>)}</tr>
            </thead>
            <tbody>
                {rows.map((r) => (
                    <tr key={r[0]} className="border-t border-border align-top">
                        {r.map((cell, i) => <td key={i} className="px-4 py-3 text-foreground/80">{cell}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default DataTable;
