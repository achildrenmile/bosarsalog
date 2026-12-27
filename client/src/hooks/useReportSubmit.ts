import { useRef, useState } from 'react';
import { saveErrorMessage } from '../services/reportEntry';

/** Runs a save once at a time. onSaved is only called after the server has confirmed. */
export function useReportSubmit() {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false);

  const submit = async (save: () => Promise<void>, onSaved: () => void) => {
    if (busy.current) return;
    busy.current = true;
    setSaving(true);
    setError(null);
    try {
      await save();
      onSaved();
    } catch (err) {
      setError(`Nicht gespeichert: ${saveErrorMessage(err)}`);
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  return { saving, error, submit };
}
