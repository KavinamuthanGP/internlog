import type { Internship, Skill } from '../types';

type RecordObject = Record<string, unknown>;
const object = (value: unknown): value is RecordObject => value !== null && typeof value === 'object' && !Array.isArray(value);
const strings = (value: RecordObject, keys: string[]) => keys.every(key => typeof value[key] === 'string');
// Keep historical string values and fractional hours; enforce types and known enums,
// not new required-content, URL, date-format or range restrictions.
export function isInternship(value: unknown): value is Internship {
  return object(value) && strings(value, ['id', 'company', 'role', 'location', 'applicationDate', 'status', 'notes'])
    && ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'].includes(value.status as string)
    && (value.companyWebsite === undefined || typeof value.companyWebsite === 'string');
}
export function isSkill(value: unknown): value is Skill {
  return object(value) && strings(value, ['id', 'name', 'category', 'date', 'notes'])
    && ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Design', 'Other'].includes(value.category as string)
    && typeof value.proficiency === 'number' && Number.isFinite(value.proficiency)
    && typeof value.timeSpent === 'number' && Number.isFinite(value.timeSpent);
}
export interface StoredList<T> {
  records: T[];
  missing: boolean;
  writable: boolean;
  baseline: string | null;
  issue: string;
}
export function readStoredList<T extends { id: string }>(key: string, legacyKey: string, valid: (value: unknown) => value is T): StoredList<T> {
  let raw: string | null;
  let legacy = false;
  try {
    raw = localStorage.getItem(key);
    if (raw === null) { raw = localStorage.getItem(legacyKey); legacy = raw !== null; }
  } catch {
    return { records: [], missing: false, writable: false, baseline: null, issue: 'Storage cannot be read. Existing records may be unavailable; no saved records have been replaced.' };
  }
  if (raw === null) return { records: [], missing: true, writable: true, baseline: null, issue: '' };
  let records: T[] = [];
  let damaged = false;
  let duplicateIds = false;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) damaged = true;
    else {
      const candidates = parsed.filter(valid);
      const seen = new Set<string>();
      const ambiguous = new Set<string>();
      for (const record of candidates) {
        if (seen.has(record.id)) ambiguous.add(record.id);
        seen.add(record.id);
      }
      duplicateIds = ambiguous.size > 0;
      records = candidates.filter(record => !ambiguous.has(record.id));
      damaged = records.length !== parsed.length;
    }
  } catch { damaged = true; }
  if (damaged) return {
    records, missing: false, writable: false, baseline: legacy ? null : raw,
    issue: `Some stored data is invalid. ${duplicateIds ? 'Records sharing an ID are excluded from this session and export. ' : ''}${records.length} valid records loaded. The original ${legacy ? legacyKey : key} data is unchanged; automatic saving is paused to protect it.`
  };
  if (legacy) {
    try {
      localStorage.setItem(key, raw);
      // Only remove the legacy copy after the destination write succeeds.
      localStorage.removeItem(legacyKey);
    } catch {
      return { records, missing: false, writable: false, baseline: null, issue: 'Migration could not finish. Loaded records remain available in memory; saved copies have not been cleared by this recovery path.' };
    }
  }
  return { records, missing: false, writable: true, baseline: raw, issue: '' };
}
export function persistStoredList<T>(key: string, records: T[], state: StoredList<T>): string | null {
  if (!state.writable) return null;
  try {
    const current = localStorage.getItem(key);
    const serialized = JSON.stringify(records);
    if (current !== state.baseline && current !== serialized) {
      state.writable = false;
      return 'Stored data changed outside this view. Automatic saving is paused to avoid overwriting it.';
    }
    if (current !== serialized) localStorage.setItem(key, serialized);
    state.baseline = serialized;
    return null;
  } catch {
    state.writable = false;
    return 'Changes could not be saved on this device. Existing stored data has not been replaced; current changes remain in memory only.';
  }
}
