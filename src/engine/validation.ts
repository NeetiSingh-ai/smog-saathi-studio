import type {
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  UserProfileInput,
  WinterHeating,
} from './types.ts';

const VALID_HOUSEHOLD: ReadonlySet<string> = new Set<HouseholdMember>([
  'children',
  'elderly',
  'respiratory_heart',
  'pregnant',
]);

const VALID_COMMUTE: ReadonlySet<string> = new Set<CommuteMode>([
  'walk',
  'cycle',
  'two_wheeler',
  'car',
  'public_transport',
  'wfh',
]);

const VALID_COOKING: ReadonlySet<string> = new Set<CookingFuel>([
  'lpg',
  'png',
  'induction',
  'biomass',
]);

const VALID_HEATING: ReadonlySet<string> = new Set<WinterHeating>([
  'none',
  'electric',
  'gas',
  'wood_coal',
]);

const VALID_LANGUAGES: ReadonlySet<string> = new Set<Language>(['en', 'hi']);

export interface ValidationResult<T> {
  ok: boolean;
  value?: T;
  error?: string;
}

export function validateAqiInput(
  raw: string | number,
  lang: Language = 'en',
): ValidationResult<number> {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (trimmed === '') {
      return {
        ok: false,
        error:
          lang === 'hi'
            ? 'कृपया 0 से 500 के बीच AQI मान दर्ज करें।'
            : 'Please enter a US AQI value between 0 and 500.',
      };
    }
    if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
      return {
        ok: false,
        error:
          lang === 'hi'
            ? 'AQI केवल एक संख्या होनी चाहिए (0 से 500)।'
            : 'AQI must be a valid number between 0 and 500.',
      };
    }
    const parsed = Number(trimmed);
    return validateAqiNumber(parsed, lang);
  }

  return validateAqiNumber(raw, lang);
}

function validateAqiNumber(num: number, lang: Language): ValidationResult<number> {
  if (!Number.isFinite(num)) {
    return {
      ok: false,
      error:
        lang === 'hi'
          ? 'कृपया 0 से 500 के बीच मान्य संख्या दर्ज करें।'
          : 'Please enter a valid number between 0 and 500.',
    };
  }
  if (num < 0 || num > 500) {
    return {
      ok: false,
      error:
        lang === 'hi'
          ? 'US AQI मान 0 से 500 के बीच होना चाहिए।'
          : 'US AQI must be between 0 and 500.',
    };
  }
  return { ok: true, value: Math.round(num) };
}

export function validateProfileInput(raw: unknown): ValidationResult<UserProfileInput> {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Profile input must be an object.' };
  }

  const obj = raw as Record<string, unknown>;
  const language: Language =
    typeof obj.language === 'string' && VALID_LANGUAGES.has(obj.language)
      ? (obj.language as Language)
      : 'en';

  const aqiCheck =
    typeof obj.aqi === 'number' || typeof obj.aqi === 'string'
      ? validateAqiInput(obj.aqi, language)
      : { ok: false, error: 'US AQI must be a number between 0 and 500.' };

  if (!aqiCheck.ok || aqiCheck.value === undefined) {
    return { ok: false, error: aqiCheck.error ?? 'Invalid AQI value.' };
  }

  if (!Array.isArray(obj.household)) {
    return { ok: false, error: 'Household selection must be an array.' };
  }

  const householdSet = new Set<HouseholdMember>();
  for (const item of obj.household) {
    if (typeof item !== 'string' || !VALID_HOUSEHOLD.has(item)) {
      return { ok: false, error: 'Invalid household member category.' };
    }
    householdSet.add(item as HouseholdMember);
  }

  if (typeof obj.commute !== 'string' || !VALID_COMMUTE.has(obj.commute)) {
    return { ok: false, error: 'Invalid commute mode.' };
  }

  if (typeof obj.cookingFuel !== 'string' || !VALID_COOKING.has(obj.cookingFuel)) {
    return { ok: false, error: 'Invalid cooking fuel.' };
  }

  if (typeof obj.winterHeating !== 'string' || !VALID_HEATING.has(obj.winterHeating)) {
    return { ok: false, error: 'Invalid winter heating choice.' };
  }

  if (typeof obj.hasPurifier !== 'boolean') {
    return { ok: false, error: 'Purifier field must be yes or no.' };
  }

  if (typeof obj.outdoorWork !== 'boolean') {
    return { ok: false, error: 'Outdoor work field must be yes or no.' };
  }

  const aqiSource = obj.aqiSource === 'live' ? 'live' : 'manual';
  let cityName: string | undefined;
  if (typeof obj.cityName === 'string') {
    const cleaned = obj.cityName.replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, 80);
    if (cleaned.length > 0) {
      cityName = cleaned;
    }
  }

  return {
    ok: true,
    value: {
      aqi: aqiCheck.value,
      cityName,
      aqiSource,
      household: Array.from(householdSet),
      commute: obj.commute as CommuteMode,
      cookingFuel: obj.cookingFuel as CookingFuel,
      winterHeating: obj.winterHeating as WinterHeating,
      hasPurifier: obj.hasPurifier,
      outdoorWork: obj.outdoorWork,
      language,
    },
  };
}

export const MAX_FOLLOWUP_LENGTH = 400;

export function validateFollowUpQuestion(
  raw: unknown,
  lang: Language = 'en',
): ValidationResult<string> {
  if (typeof raw !== 'string') {
    return {
      ok: false,
      error:
        lang === 'hi'
          ? 'कृपया अपना प्रश्न लिखें।'
          : 'Please enter a follow-up question.',
    };
  }

  const sanitized = raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

  if (sanitized.length === 0) {
    return {
      ok: false,
      error:
        lang === 'hi'
          ? 'प्रश्न खाली नहीं हो सकता।'
          : 'Question cannot be empty.',
    };
  }

  if (sanitized.length > MAX_FOLLOWUP_LENGTH) {
    return {
      ok: false,
      error:
        lang === 'hi'
          ? `कृपया प्रश्न को ${MAX_FOLLOWUP_LENGTH} अक्षरों से कम रखें।`
          : `Please keep your question under ${MAX_FOLLOWUP_LENGTH} characters.`,
    };
  }

  return { ok: true, value: sanitized };
}
