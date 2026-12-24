import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../shared/translation.js';
import { useWindow } from '../../shared/use-window.js';
import { Building } from './Building.jsx';
import { EDGE, SLOT } from './building.js';
import './street.css';

const INTRO_MS = 2200;

/** The companies table drawn as houses. It is a second view for the mouse and touch; the table itself serves the keyboard. */
export function Street({ companies, selected, openId, lastAddedId, onOpen }) {
  const { t } = useTranslation();
  const road = useRef(null);
  const [isIntro, setIntro] = useState(true);
  const { start, end } = useWindow(road, companies.ids.length, SLOT, true);
  const { ids } = companies;

  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!openId) return;
    const box = road.current;
    const left = EDGE + ids.indexOf(openId) * SLOT;
    const isVisible = left >= box.scrollLeft && left + SLOT <= box.scrollLeft + box.clientWidth;
    if (!isVisible) box.scrollTo({ left: left - (box.clientWidth - SLOT) / 2 });
    // The street moves only when another company is opened, not on every edit.
  }, [openId]);

  const walk = (direction) => road.current.scrollBy({ left: direction * Math.max(SLOT, road.current.clientWidth - SLOT) });

  return (
    <div className="street">
      <div className="street__road" ref={road} aria-hidden="true">
        <div className="street__line" style={{ width: ids.length * SLOT + EDGE * 2 }}>
          {ids.slice(start, end).map((id, offset) => {
            const { name, count } = companies.byId[id];
            const isRising = isIntro || id === lastAddedId;
            return (
              <button
                key={id}
                type="button"
                tabIndex={-1}
                className={`house${selected[id] ? ' house--selected' : ''}${isRising ? ' house--rising' : ''}`}
                style={{ left: EDGE + (start + offset) * SLOT, width: SLOT, '--turn': isIntro ? offset : 0 }}
                onClick={() => onOpen(id)}
              >
                <Building id={id} count={count} isOpen={id === openId} />
                <span className="house__name">{name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <button type="button" className="street__walk street__walk--back" onClick={() => walk(-1)} aria-label={t('walkBack')}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="street__walk street__walk--on" onClick={() => walk(1)} aria-label={t('walkOn')}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}
