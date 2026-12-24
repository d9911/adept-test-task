import { useEffect, useId, useRef } from 'react';
import { useTranslation } from '../../../shared/translation.js';

export function AddDialog({ title, fields, onAdd, onClose }) {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  const submit = (event) => {
    event.preventDefault();
    onAdd(Object.fromEntries([...new FormData(event.currentTarget)].map(([field, value]) => [field, value.trim()])));
    dialog.current.close();
  };

  return (
    <dialog className="dialog" ref={dialog} aria-labelledby={id} onClose={onClose}>
      <form onSubmit={submit}>
        <h2 id={id}>{title}</h2>
        {fields.map(({ field, label }) => (
          <label key={field} className="field">
            <span>{t(label)}</span>
            <input name={field} required pattern=".*\S.*" maxLength={120} autoComplete="off" />
          </label>
        ))}
        <div className="dialog__buttons">
          <button type="button" className="button" onClick={() => dialog.current.close()}>{t('cancel')}</button>
          <button type="submit" className="button button--main">{t('add')}</button>
        </div>
      </form>
    </dialog>
  );
}
