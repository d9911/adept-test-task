import { useEffect, useRef } from 'react';
import { useTranslation } from '../../../shared/translation.js';
import { useWindow } from '../../../shared/use-window.js';

const ROW = 48;

function Cell({ row, column, onEdit }) {
  const { t, number } = useTranslation();
  const before = useRef(row[column.field]);
  if (!column.isEditable) return <td className="cell-count">{number(row[column.field])}</td>;
  const save = (value) => onEdit({ id: row.id, field: column.field, value });
  return (
    <td>
      <input
        className="cell-input"
        value={row[column.field]}
        aria-label={t(column.label)}
        onFocus={() => {
          before.current = row[column.field];
        }}
        onChange={(event) => save(event.target.value)}
        onBlur={(event) => {
          if (!event.target.value.trim()) save(before.current);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.blur();
          if (event.key === 'Escape') save(before.current);
        }}
      />
    </td>
  );
}

function Checkbox({ isChecked, isPartial = false, label, onChange }) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={isChecked}
        aria-label={label}
        onChange={onChange}
        ref={(input) => {
          if (input) input.indeterminate = isPartial;
        }}
      />
    </label>
  );
}

/** A table for any number of rows: only the visible ones are in the page. */
export function DataTable({ className, label, columns, table, selected, focusId, onToggle, onToggleAll, onEdit }) {
  const { t } = useTranslation();
  const box = useRef(null);
  const { ids, byId } = table;
  const { start, end } = useWindow(box, ids.length, ROW);
  const chosen = Object.keys(selected).length;

  useEffect(() => {
    if (!focusId) return;
    const top = ids.indexOf(focusId) * ROW;
    const isVisible = top >= box.current.scrollTop && top + ROW * 2 <= box.current.scrollTop + box.current.clientHeight;
    if (!isVisible) box.current.scrollTo({ top: top - ROW * 2 });
    // The table moves only when another company is opened, not on every edit.
  }, [focusId]);

  return (
    <div className={`table-box ${className}`} ref={box}>
      <table aria-label={label} aria-rowcount={ids.length + 1}>
        <thead>
          <tr>
            <th scope="col" className="cell-check">
              <Checkbox label={t('selectAll')} isChecked={ids.length > 0 && chosen === ids.length} isPartial={chosen > 0 && chosen < ids.length} onChange={onToggleAll} />
            </th>
            {columns.map((column) => (
              <th key={column.field} scope="col" className={column.isEditable ? undefined : 'cell-count'}>{t(column.label)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {start > 0 && <tr aria-hidden="true" style={{ height: start * ROW }} />}
          {ids.slice(start, end).map((id, offset) => (
            <tr key={id} aria-rowindex={start + offset + 2} className={selected[id] ? 'is-selected' : undefined}>
              <td className="cell-check">
                <Checkbox label={`${t('selectRow')}: ${byId[id][columns[0].field]}`} isChecked={Boolean(selected[id])} onChange={() => onToggle(id)} />
              </td>
              {columns.map((column) => <Cell key={column.field} row={byId[id]} column={column} onEdit={onEdit} />)}
            </tr>
          ))}
          {end < ids.length && <tr aria-hidden="true" style={{ height: (ids.length - end) * ROW }} />}
        </tbody>
      </table>
    </div>
  );
}
