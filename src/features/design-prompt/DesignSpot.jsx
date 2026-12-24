import { useRef, useState } from 'react';
import { useTranslation } from '../../shared/translation.js';
import design from './design.md?raw';

const MAX_GAP_MS = 600;
const RESULT_VISIBLE_MS = 3000;

/** Unmarked shortcut of the site owner: two quick presses on the footer icon copy the design prompt. */
export function DesignSpot() {
  const { t } = useTranslation();
  const previousPressAt = useRef(-Infinity);
  const hideTimer = useRef();
  const [result, setResult] = useState(null);

  const press = async ({ timeStamp }) => {
    const isSecond = timeStamp - previousPressAt.current < MAX_GAP_MS;
    previousPressAt.current = isSecond ? -Infinity : timeStamp;
    if (!isSecond) return;
    let key = 'designCopied';
    try {
      await navigator.clipboard.writeText(design);
    } catch (error) {
      console.error(error);
      key = 'designFailed';
    }
    setResult(key);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setResult(null), RESULT_VISIBLE_MS);
  };

  return (
    <div className="design-spot">
      <img src="/img/icon.svg" width="32" height="32" alt="" draggable="false" onClick={press} />
      <p role="status">{result && t(result)}</p>
    </div>
  );
}
