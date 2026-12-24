import React from 'react';

/**
 * Us against one competitor. From `sm` up it is a normal table; on phones each
 * feature becomes a heading with the two answers side by side, so nothing scrolls sideways.
 * The explicit roles keep it a table for screen readers when CSS changes the display.
 */
const CompareTable: React.FC<{ caption: string; them: string; rows: [string, string, string][] }> = ({ caption, them, rows }) => (
    <table role="table" className="mt-6 block w-full overflow-hidden rounded-2xl border border-border bg-card text-left sm:table sm:border-separate sm:border-spacing-0">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
            <tr role="row" className="sm:table-row">
                <th role="columnheader" scope="col" className="w-[30%] px-5 py-4"><span className="sr-only">Compared</span></th>
                <th role="columnheader" scope="col" className="w-[35%] bg-secondary px-5 py-4 font-heading text-lg font-bold text-white">Opscel</th>
                <th role="columnheader" scope="col" className="w-[35%] px-5 py-4 font-heading text-lg font-bold text-foreground">{them}</th>
            </tr>
        </thead>
        <tbody role="rowgroup" className="block sm:table-row-group">
            {rows.map(([label, opscel, other]) => (
                <tr key={label} role="row" className="grid grid-cols-2 border-t border-border first:border-t-0 sm:table-row">
                    <th role="rowheader" scope="row" className="col-span-2 px-4 pb-1 pt-4 font-heading font-bold text-foreground sm:border-t sm:border-border sm:px-5 sm:py-4 sm:align-top">{label}</th>
                    <td role="cell" className="px-4 pb-4 pt-1 text-foreground sm:border-t sm:border-border sm:bg-secondary/5 sm:px-5 sm:py-4 sm:align-top">
                        <span aria-hidden="true" className="block text-sm font-semibold text-secondary sm:hidden">Opscel</span>
                        {opscel}
                    </td>
                    <td role="cell" className="px-4 pb-4 pt-1 text-foreground/80 sm:border-t sm:border-border sm:px-5 sm:py-4 sm:align-top">
                        <span aria-hidden="true" className="block text-sm font-semibold text-foreground/70 sm:hidden">{them}</span>
                        {other}
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

export default CompareTable;
