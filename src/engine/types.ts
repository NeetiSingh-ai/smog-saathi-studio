export type Language = 'en' | 'hi';

export type AqiBand =
  | 'good'
  | 'moderate'
  | 'usg'
  | 'unhealthy'
  | 'very_unhealthy'
  | 'hazardous';

export type HouseholdMember =
  | 'children'
  | 'elderly'
  | 'respiratory_heart'
  | 'pregnant';

export type CommuteMode =
  | 'walk'
  | 'cycle'
  | 'two_wheeler'
  | 'car'
  | 'public_transport'
  | 'wfh';

export type CookingFuel = 'lpg' | 'png' | 'induction' | 'biomass';

export type WinterHeating = 'none' | 'electric' | 'gas' | 'wood_coal';

export type ActionGroupKey = 'routine' | 'indoor' | 'sustainable';

export interface UserProfileInput {
  aqi: number;
  cityName?: string;
  aqiSource: 'live' | 'manual';
  household: HouseholdMember[];
  commute: CommuteMode;
  cookingFuel: CookingFuel;
  winterHeating: WinterHeating;
  hasPurifier: boolean;
  outdoorWork: boolean;
  language: Language;
}

export interface ActionItem {
  id: string;
  group: ActionGroupKey;
  priority: number;
  title: string;
  why: string;
  directImpact: string;
}

export interface AqiBandMeta {
  band: AqiBand;
  rangeLabel: string;
  label: string;
  shortGuidance: string;
  severityIndex: number;
}

export interface ActionPlan {
  input: UserProfileInput;
  rawBand: AqiBand;
  effectiveBand: AqiBand;
  isSensitiveHousehold: boolean;
  escalatedForSensitivity: boolean;
  rawBandMeta: AqiBandMeta;
  effectiveBandMeta: AqiBandMeta;
  topThree: ActionItem[];
  groups: {
    routine: ActionItem[];
    indoor: ActionItem[];
    sustainable: ActionItem[];
  };
}

export interface CityOption {
  id: string;
  name: string;
  nameHi: string;
  state: string;
  lat: number;
  lon: number;
}

export interface LiveAqiReading {
  usAqi: number;
  pm25: number | null;
  pm10: number | null;
  time: string | null;
  cityName: string;
  lat: number;
  lon: number;
}
