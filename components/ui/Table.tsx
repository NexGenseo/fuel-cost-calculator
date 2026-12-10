import * as React from "react";

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: "start" | "end";
  render: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  columns: ReadonlyArray<TableColumn<T>>;
  rows: ReadonlyArray<T>;
  getRowKey: (row: T, index: number) => string;
  caption?: string;
}

export function Table<T>({ columns, rows, getRowKey, caption }: TableProps<T>) {
  return (
    <div className="w-full max-w-full overflow-x-auto border-y border-[var(--line)] bg-[var(--surface)] touch-pan-x">
      <table className="w-full border-collapse text-start text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-[var(--line)]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`font-mono whitespace-nowrap px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)] ${
                  col.align === "end" ? "text-end" : "text-start"
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {rows.map((row, idx) => (
            <tr
              key={getRowKey(row, idx)}
              className="transition-colors duration-150 hover:bg-[var(--surface-2)]/45"
            >
              {columns.map((col, colIdx) => (
                <td
                  key={col.key}
                  className={`tabular-nums px-3 py-2.5 ${
                    colIdx === 0 ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-2)]"
                  } ${col.align === "end" ? "text-end" : "text-start"}`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
