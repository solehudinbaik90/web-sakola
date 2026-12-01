import { useCallback, useRef, useState } from 'react';

/**
 * Logika formulir bertahap (PPDB).
 * - `formRef` dipasang pada elemen <form>
 * - `next()` memvalidasi input wajib pada langkah aktif (checkValidity)
 */
export default function useMultiStepForm(totalSteps) {
  const [current, setCurrent] = useState(0);
  const stepRefs = useRef([]);

  const registerStep = useCallback(
    (index) => (el) => {
      stepRefs.current[index] = el;
    },
    []
  );

  const validateCurrent = useCallback(() => {
    const el = stepRefs.current[current];
    if (!el) return true;
    const fields = el.querySelectorAll('input[required], select[required], textarea[required]');
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return false;
      }
    }
    return true;
  }, [current]);

  const next = useCallback(() => {
    if (!validateCurrent()) return false;
    setCurrent((c) => Math.min(c + 1, totalSteps - 1));
    return true;
  }, [validateCurrent, totalSteps]);

  const prev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  return {
    current,
    isFirst: current === 0,
    isLast: current === totalSteps - 1,
    progress: ((current + 1) / totalSteps) * 100,
    next,
    prev,
    registerStep,
    reset: () => setCurrent(0),
  };
}
