export interface ParsedRapport {
  readability: number | null;
  strength: number | null;
  db_over_s9: string | null;
}

/** Parses "5/9" or "5/9+30". Empty input means "present, no report"; anything else throws. */
export function parseRapport(raw: string): ParsedRapport {
  const text = raw.trim();
  if (!text) return { readability: null, strength: null, db_over_s9: null };
  const match = text.match(/^([1-5])\/([1-9])(.*)$/);
  if (!match) throw new Error(`Rapport „${text}“ nicht erkannt. Bitte als 5/9 oder 5/9+10 eingeben.`);
  return {
    readability: parseInt(match[1]),
    strength: parseInt(match[2]),
    db_over_s9: match[3].trim() || null,
  };
}

export function saveErrorMessage(err: any): string {
  if (err?.name === 'TimeoutError' || err?.name === 'AbortError') {
    return 'Keine Antwort vom Server. Bitte zuerst in der Liste prüfen, ob der Eintrag schon da ist.';
  }
  // fetch() rejects with a TypeError when the server cannot be reached
  if (err instanceof TypeError) return 'Keine Verbindung zum Server.';
  return err?.message || 'Unbekannter Fehler';
}
