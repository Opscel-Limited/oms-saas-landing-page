import React from 'react';

/** Plain comparison table that scrolls sideways on phones. */
const DataTable: React.FC<{ head: string[]; rows: string[][] }> = ({ head, rows }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[30rem] text-left">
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
