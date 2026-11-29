import type {
  ActionGroupKey,
  ActionItem,
  ActionPlan,
  AqiBand,
  AqiBandMeta,
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  UserProfileInput,
  WinterHeating,
} from './types.ts';

export const AQI_BAND_ORDER: readonly AqiBand[] = [
  'good',
  'moderate',
  'usg',
  'unhealthy',
  'very_unhealthy',
  'hazardous',
] as const;

interface LocalizedText {
  en: string;
  hi: string;
}

const BAND_META: Record<
  AqiBand,
  {
    rangeLabel: string;
    label: LocalizedText;
    shortGuidance: LocalizedText;
    severityIndex: number;
  }
> = {
  good: {
    rangeLabel: '0–50',
    label: { en: 'Good', hi: 'अच्छा (Good)' },
    shortGuidance: {
      en: 'Air quality is satisfactory with minimal pollution risk.',
      hi: 'हवा की गुणवत्ता संतोषजनक है और प्रदूषण का जोखिम न्यूनतम है।',
    },
    severityIndex: 0,
  },
  moderate: {
    rangeLabel: '51–100',
    label: { en: 'Moderate', hi: 'मध्यम (Moderate)' },
    shortGuidance: {
      en: 'Acceptable for most people; unusually sensitive individuals should pace intense outdoor exertion.',
      hi: 'अधिकांश लोगों के लिए स्वीकार्य; संवेदनशील लोगों को बाहर भारी मेहनत सीमित रखनी चाहिए।',
    },
    severityIndex: 1,
  },
  usg: {
    rangeLabel: '101–150',
    label: {
      en: 'Unhealthy for Sensitive Groups',
      hi: 'संवेदनशील समूहों के लिए अस्वस्थ',
    },
    shortGuidance: {
      en: 'Sensitive household members face elevated airway strain during prolonged outdoor exposure.',
      hi: 'संवेदनशील सदस्यों को लंबे समय तक बाहर रहने पर श्वसन दबाव का खतरा बढ़ जाता है।',
    },
    severityIndex: 2,
  },
  unhealthy: {
    rangeLabel: '151–200',
    label: { en: 'Unhealthy', hi: 'अस्वस्थ (Unhealthy)' },
    shortGuidance: {
      en: 'Everyone can experience irritation; active outdoor routines and indoor smoke sources need curbing.',
      hi: 'सभी को जलन या थकान हो सकती है; बाहरी गतिविधियों और घर के भीतर धुएं के स्रोतों को नियंत्रित करें।',
    },
    severityIndex: 3,
  },
  very_unhealthy: {
    rangeLabel: '201–300',
    label: { en: 'Very Unhealthy', hi: 'बहुत अस्वस्थ (Very Unhealthy)' },
    shortGuidance: {
      en: 'Health alert: shift daily routines indoors, seal indoor rooms, and use tight-fitting respirators outside.',
      hi: 'स्वास्थ्य चेतावनी: दैनिक गतिविधियां घर के भीतर रखें, कमरे सील करें और बाहर सही फिट वाला मास्क पहनें।',
    },
    severityIndex: 4,
  },
  hazardous: {
    rangeLabel: '301–500',
    label: { en: 'Hazardous', hi: 'खतरनाक (Hazardous)' },
    shortGuidance: {
      en: 'Emergency conditions: avoid non-essential outdoor exposure and maintain a sealed clean-air room indoors.',
      hi: 'आपातकालीन स्थिति: अनावश्यक बाहर जाना टालें और घर के अंदर एक सील किया हुआ स्वच्छ-हवा कमरा बनाए रखें।',
    },
    severityIndex: 5,
  },
};

const HOUSEHOLD_LABELS: Record<HouseholdMember, LocalizedText> = {
  children: { en: 'children', hi: 'बच्चे' },
  elderly: { en: 'elderly family members', hi: 'बुजुर्ग सदस्य' },
  respiratory_heart: {
    en: 'family members with respiratory or heart conditions',
    hi: 'श्वसन या हृदय रोग से प्रभावित सदस्य',
  },
  pregnant: { en: 'pregnant household members', hi: 'गर्भवती सदस्य' },
};

const COMMUTE_LABELS: Record<CommuteMode, LocalizedText> = {
  walk: { en: 'walking', hi: 'पैदल चलना' },
  cycle: { en: 'cycling', hi: 'साइकिल चलाना' },
  two_wheeler: { en: 'two-wheeler riding', hi: 'दोपहिया वाहन' },
  car: { en: 'car travel', hi: 'कार यात्रा' },
  public_transport: { en: 'public transport', hi: 'सार्वजनिक परिवहन' },
  wfh: { en: 'working from home', hi: 'घर से काम (WFH)' },
};

const COOKING_LABELS: Record<CookingFuel, LocalizedText> = {
  lpg: { en: 'LPG cylinder', hi: 'एलपीजी सिलेंडर' },
  png: { en: 'piped natural gas (PNG)', hi: 'पाइप्ड नेचुरल गैस (PNG)' },
  induction: { en: 'induction stove', hi: 'इंडक्शन चूल्हा' },
  biomass: { en: 'biomass (wood, dung, or crop residue)', hi: 'बायोमास (लकड़ी, उपले या फसल अवशेष)' },
};

const HEATING_LABELS: Record<WinterHeating, LocalizedText> = {
  none: { en: 'no dedicated winter heater', hi: 'कोई हीटर नहीं' },
  electric: { en: 'electric heater', hi: 'इलेक्ट्रिक हीटर' },
  gas: { en: 'gas heater', hi: 'गैस हीटर' },
  wood_coal: { en: 'wood or coal heating', hi: 'लकड़ी या कोयला हीटिंग' },
};

function pick(text: LocalizedText, lang: Language): string {
  return text[lang];
}

function joinList(items: string[], lang: Language): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  const sep = lang === 'hi' ? ' और ' : ' and ';
  return `${items.slice(0, -1).join(', ')}${sep}${items[items.length - 1]}`;
}

export function getRawAqiBand(aqi: number): AqiBand {
  if (!Number.isFinite(aqi) || aqi < 0 || aqi > 500) {
    throw new RangeError('US AQI must be a finite number between 0 and 500.');
  }
  const rounded = Math.round(aqi);
  if (rounded <= 50) return 'good';
  if (rounded <= 100) return 'moderate';
  if (rounded <= 150) return 'usg';
  if (rounded <= 200) return 'unhealthy';
  if (rounded <= 300) return 'very_unhealthy';
  return 'hazardous';
}

export function getEffectiveAqiBand(
  rawBand: AqiBand,
  household: readonly HouseholdMember[],
): {
  effectiveBand: AqiBand;
  isSensitiveHousehold: boolean;
  escalatedForSensitivity: boolean;
} {
  const isSensitiveHousehold = household.length > 0;
  if (!isSensitiveHousehold || rawBand === 'good') {
    return {
      effectiveBand: rawBand,
      isSensitiveHousehold,
      escalatedForSensitivity: false,
    };
  }

  const rawIdx = AQI_BAND_ORDER.indexOf(rawBand);
  const nextIdx = Math.min(rawIdx + 1, AQI_BAND_ORDER.length - 1);
  const effectiveBand = AQI_BAND_ORDER[nextIdx];

  return {
    effectiveBand,
    isSensitiveHousehold,
    escalatedForSensitivity: effectiveBand !== rawBand,
  };
}

export function getBandMeta(band: AqiBand, lang: Language): AqiBandMeta {
  const entry = BAND_META[band];
  return {
    band,
    rangeLabel: entry.rangeLabel,
    label: pick(entry.label, lang),
    shortGuidance: pick(entry.shortGuidance, lang),
    severityIndex: entry.severityIndex,
  };
}

function buildSensitivityContext(
  household: readonly HouseholdMember[],
  rawBand: AqiBand,
  effectiveBand: AqiBand,
  lang: Language,
): string {
  if (household.length === 0) {
    return lang === 'hi'
      ? `वर्तमान स्तर ${pick(BAND_META[effectiveBand].label, lang)} है।`
      : `Current guidance is set for the ${pick(BAND_META[effectiveBand].label, lang)} level.`;
  }

  const names = joinList(
    household.map((m) => pick(HOUSEHOLD_LABELS[m], lang)),
    lang,
  );

  if (effectiveBand !== rawBand) {
    return lang === 'hi'
      ? `आपके परिवार में ${names} होने के कारण हवा 'अच्छा' न रहने पर सावधानी एक स्तर बढ़ाकर ${pick(BAND_META[effectiveBand].label, lang)} कर दी गई है।`
      : `Because your household includes ${names}, precautions are stepped up one band to ${pick(BAND_META[effectiveBand].label, lang)}.`;
  }

  if (rawBand === 'hazardous') {
    return lang === 'hi'
      ? `आपके परिवार में ${names} हैं और हवा पहले से ही उच्चतम खतरनाक स्तर पर है।`
      : `Your household includes ${names} and outdoor air is already at the highest Hazardous level.`;
  }

  return lang === 'hi'
    ? `आपके परिवार में ${names} हैं, और आज हवा की गुणवत्ता अच्छी है।`
    : `Your household includes ${names}, and outdoor air is currently Good.`;
}

function buildRoutineItems(
  input: UserProfileInput,
  rawBand: AqiBand,
  effectiveBand: AqiBand,
): ActionItem[] {
  const lang = input.language;
  const severity = BAND_META[effectiveBand].severityIndex;
  const sensitivityNote = buildSensitivityContext(
    input.household,
    rawBand,
    effectiveBand,
    lang,
  );

  const items: ActionItem[] = [];

  // 1. Outdoor activity & timing rule by effective US AQI band
  if (effectiveBand === 'good') {
    items.push({
      id: 'routine-activity-good',
      group: 'routine',
      priority: 45,
      title: pick(
        {
          en: 'Schedule outdoor play, walks, and airing out during clean air',
          hi: 'स्वच्छ हवा में बाहर टहलने, खेलने और वेंटिलेशन का लाभ उठाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} आज बाहर की हवा हल्की और सांस लेने के लिए सुरक्षित है।`
          : `${sensitivityNote} Outdoor pollutant concentrations are currently low across the city.`,
      directImpact: pick(
        {
          en: 'Clear atmospheric mixing dilutes fine particulates so lungs take in fresh air with minimal airway irritation.',
          hi: 'हवा का बेहतर फैलाव सूक्ष्म कणों को कम रखता है, जिससे फेफड़ों में स्वच्छ हवा पहुंचती है और श्वसन नलियों में जलन नहीं होती।',
        },
        lang,
      ),
    });
  } else if (effectiveBand === 'moderate') {
    items.push({
      id: 'routine-activity-moderate',
      group: 'routine',
      priority: 55,
      title: pick(
        {
          en: 'Shift brisk walks and outdoor play to brighter midday hours',
          hi: 'तेज टहलना और बाहर खेलना दोपहर की धूप वाले समय में करें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} सुबह और देर शाम की ठंडक में शहर का धुआं जमीन के पास जमा रहता है।`
          : `${sensitivityNote} Cooler early mornings and late evenings trap urban emissions near ground level.`,
      directImpact: pick(
        {
          en: 'Daytime solar warming lifts the atmospheric inversion layer and disperses trapped smog before deep breathing during exercise.',
          hi: 'दिन की धूप तापमान उलटाव परत को ऊपर उठाती है और जमा धुंध को फैलाती है, जिससे व्यायाम के दौरान गहरी सांस में कम प्रदूषक अंदर जाते हैं।',
        },
        lang,
      ),
    });
  } else if (effectiveBand === 'usg') {
    items.push({
      id: 'routine-activity-usg',
      group: 'routine',
      priority: 72,
      title: pick(
        {
          en: 'Shorten strenuous outdoor exertion and move intense play indoors',
          hi: 'बाहर भारी मेहनत कम करें और तेज खेलकूद घर के भीतर करें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} तेज दौड़ने या भारी व्यायाम से सांस की गति बढ़ती है और अधिक प्रदूषित हवा अंदर जाती है।`
          : `${sensitivityNote} Vigorous outdoor activity speeds up breathing and pulls more airborne particles past the nose.`,
      directImpact: pick(
        {
          en: 'Lower breathing volume reduces mouth-breathing bypass so the nasal passages filter more coarse dust and fine particles reach fewer deep lung alveoli.',
          hi: 'धीमी और सामान्य श्वास से नाक के प्राकृतिक फिल्टर बेहतर काम करते हैं और सूक्ष्म कण फेफड़ों की गहराई तक कम पहुंचते हैं।',
        },
        lang,
      ),
    });
  } else if (effectiveBand === 'unhealthy') {
    items.push({
      id: 'routine-activity-unhealthy',
      group: 'routine',
      priority: 84,
      title: pick(
        {
          en: 'Keep exercise indoors and limit non-essential outdoor errands',
          hi: 'व्यायाम घर के भीतर करें और अनावश्यक बाहर जाना सीमित रखें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} इस स्तर पर बाहर लंबे समय तक रहने से पूरे परिवार की श्वसन नलियों पर दबाव पड़ता है।`
          : `${sensitivityNote} Prolonged outdoor time at this level stresses airways even for healthy adults.`,
      directImpact: pick(
        {
          en: 'Reducing time spent in polluted ambient air directly lowers cumulative inhaled particulate load and prevents airway inflammation.',
          hi: 'प्रदूषित बाहरी हवा में बिताया समय कम करने से शरीर में जाने वाले कुल सूक्ष्म कणों की मात्रा घटती है और श्वसन सूजन से बचाव होता है।',
        },
        lang,
      ),
    });
  } else if (effectiveBand === 'very_unhealthy') {
    items.push({
      id: 'routine-activity-very-unhealthy',
      group: 'routine',
      priority: 92,
      title: pick(
        {
          en: 'Cancel outdoor exercise and wear a snug particulate respirator outside',
          hi: 'बाहरी व्यायाम बंद करें और बाहर निकलने पर सही फिट वाला पार्टिकुलेट मास्क पहनें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} बहुत अस्वस्थ हवा में थोड़े समय का खुला संपर्क भी आंखों, गले और फेफड़ों को प्रभावित करता है।`
          : `${sensitivityNote} Even brief unprotected exposure in Very Unhealthy air irritates eyes, throat, and airways.`,
      directImpact: pick(
        {
          en: 'A well-sealed particulate respirator forces inhaled air through fine electrostatic fibers instead of around facial gaps, blocking smog particles before inhalation.',
          hi: 'चेहरे पर कसकर फिट होने वाला पार्टिकुलेट मास्क हवा को किनारों से रिसाव के बजाय महीन फिल्टर परतों से गुजारता है, जिससे धुंध के कण सांस में जाने से रुकते हैं।',
        },
        lang,
      ),
    });
  } else {
    items.push({
      id: 'routine-activity-hazardous',
      group: 'routine',
      priority: 97,
      title: pick(
        {
          en: 'Stay indoors except for urgent travel and protect every unavoidable step outside',
          hi: 'आवश्यक यात्रा छोड़कर घर के भीतर रहें और हर जरूरी बाहरी कदम पर सुरक्षा रखें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} खतरनाक स्तर पर बाहरी हवा में सूक्ष्म कणों और गैसों की सघनता अत्यधिक होती है।`
          : `${sensitivityNote} Hazardous air contains dense particulate smog that poses immediate strain to everyone.`,
      directImpact: pick(
        {
          en: 'Remaining inside a closed indoor shelter breaks direct contact with dense outdoor smog plumes and keeps inhaled particulate burden as low as possible.',
          hi: 'बंद घर के भीतर रहने से घनी बाहरी धुंध से सीधा संपर्क टूटता है और फेफड़ों में पहुंचने वाले हानिकारक कणों का भार न्यूनतम रहता है।',
        },
        lang,
      ),
    });
  }

  // 2. Commute-specific routine rule
  const commuteLabel = pick(COMMUTE_LABELS[input.commute], lang);
  if (input.commute === 'walk' || input.commute === 'cycle') {
    const isHigh = severity >= 2;
    items.push({
      id: `routine-commute-${input.commute}`,
      group: 'routine',
      priority: isHigh ? 86 + severity : 50,
      title: pick(
        isHigh
          ? {
              en: 'Avoid arterial roads and use a sealed particulate mask while walking or cycling',
              hi: 'मुख्य ट्रैफिक सड़कों से बचें और पैदल या साइकिल चलते समय फिटेड मास्क पहनें',
            }
          : {
              en: 'Pick inner shaded lanes away from idling traffic junctions',
              hi: 'ट्रैफिक जाम वाले चौराहों से दूर शांत और छायादार गलियां चुनें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आपका दैनिक आवागमन ${commuteLabel} से है; सड़क किनारे ताजा वाहन धुआं और धूल सबसे अधिक होती है और शारीरिक मेहनत सांस की गहराई बढ़ाती है।`
          : `Your daily commute relies on ${commuteLabel}, which increases breathing rate right beside tailpipe exhaust and road dust.`,
      directImpact: pick(
        {
          en: 'Moving off busy road corridors distances your breathing zone from fresh vehicle exhaust plumes, while a snug mask captures fine road particulates before they enter active lungs.',
          hi: 'व्यस्त मुख्य सड़कों से हटने पर वाहन धुएं के सीधे झोंके से दूरी बनती है और फिटेड मास्क सक्रिय फेफड़ों में जाने वाले सूक्ष्म कणों को रोकता है।',
        },
        lang,
      ),
    });
  } else if (input.commute === 'two_wheeler') {
    const isHigh = severity >= 2;
    items.push({
      id: 'routine-commute-two-wheeler',
      group: 'routine',
      priority: isHigh ? 88 + severity : 58,
      title: pick(
        isHigh
          ? {
              en: 'Wear a sealed particulate mask under a full-face helmet visor',
              hi: 'फुल-फेस हेलमेट वाइज़र के नीचे सही फिट वाला पार्टिकुलेट मास्क पहनें',
            }
          : {
              en: 'Keep helmet visor down and leave extra gap behind heavy diesel vehicles',
              hi: 'हेलमेट का वाइज़र बंद रखें और भारी डीजल वाहनों से दूरी बनाकर चलें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आप ${commuteLabel} से यात्रा करते हैं, जहाँ सवार सीधे ट्रैफिक की ऊंचाई पर वाहन धुएं और सड़क की धूल के संपर्क में आता है।`
          : `Riding a ${commuteLabel} places you directly inside traffic-height exhaust plumes without a cabin barrier.`,
      directImpact: pick(
        {
          en: 'A closed visor shields eyes from coarse dust and wind-driven grit, while a tight-fitting respirator filters fine exhaust soot that passes easily through cloth scarves.',
          hi: 'बंद वाइज़र आंखों को मोटी धूल और कणों से बचाता है, जबकि सही फिट वाला मास्क उन सूक्ष्म धुएं के कणों को रोकता है जो साधारण कपड़े या रुमाल से आर-पार हो जाते हैं।',
        },
        lang,
      ),
    });
  } else if (input.commute === 'car') {
    items.push({
      id: 'routine-commute-car',
      group: 'routine',
      priority: severity >= 3 ? 76 : 48,
      title: pick(
        severity >= 2
          ? {
              en: 'Keep car windows closed with cabin air on recirculation through traffic',
              hi: 'ट्रैफिक में कार के शीशे बंद रखें और एयर रीसर्कुलेशन मोड चालू रखें',
            }
          : {
              en: 'Use cabin recirculation in slow traffic and keep the cabin filter clean',
              hi: 'धीमे ट्रैफिक में रीसर्कुलेशन मोड चलाएं और केबिन एयर फिल्टर साफ रखें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आपकी यात्रा ${commuteLabel} से होती है; धीमे ट्रैफिक में बाहरी हवा खींचने वाला वेंट सामने वाले वाहनों का धुआं सीधे केबिन में भर देता है।`
          : `During ${commuteLabel}, fresh-air intake vents pull concentrated tailpipe exhaust from surrounding vehicles straight into the cabin.`,
      directImpact: pick(
        {
          en: 'Recirculation closes the exterior intake flap so cabin air cycles through the interior filter instead of drawing in fresh roadside smoke; brief fresh-air pulses on open stretches prevent stale carbon dioxide buildup.',
          hi: 'रीसर्कुलेशन बाहरी हवा का वेंट बंद कर केबिन की हवा को फिल्टर से घुमाता है, जिससे सड़क का धुआं अंदर नहीं आता; खुली सड़क पर थोड़ी देर ताजी हवा लेने से केबिन में कार्बन डाइऑक्साइड जमा नहीं होती।',
        },
        lang,
      ),
    });
  } else if (input.commute === 'public_transport') {
    items.push({
      id: 'routine-commute-public-transport',
      group: 'routine',
      priority: severity >= 2 ? 78 : 52,
      title: pick(
        severity >= 2
          ? {
              en: 'Wear a fitted particulate mask at stops, platforms, and last-mile walks',
              hi: 'बस स्टॉप, प्लेटफॉर्म और अंतिम पैदल हिस्से में फिटेड पार्टिकुलेट मास्क पहनें',
            }
          : {
              en: 'Stand away from bus exhaust bays and prefer enclosed AC transit when available',
              hi: 'बस के धुएं वाले हिस्से से दूर खड़े हों और उपलब्ध होने पर बंद एसी परिवहन चुनें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${commuteLabel} के दौरान सबसे अधिक धुंध का सामना खुले बस स्टॉप, ऑटो प्रतीक्षा और आखिरी पैदल रास्ते पर होता है।`
          : `With ${commuteLabel}, peak exposure happens while waiting beside idling buses, autos, and during open last-mile walks.`,
      directImpact: pick(
        {
          en: 'Stepping back from curb-side exhaust lanes and wearing a sealed mask during open-air segments blocks concentrated roadside particles before boarding cleaner enclosed carriages.',
          hi: 'सड़क किनारे खड़ी गाड़ियों के धुएं से दूर रहने और खुले हिस्से में फिटेड मास्क पहनने से बंद कोच में चढ़ने से पहले ही सघन कणों का प्रवेश रुकता है।',
        },
        lang,
      ),
    });
  } else {
    // Work from home
    items.push({
      id: 'routine-commute-wfh',
      group: 'routine',
      priority: severity >= 3 ? 74 : 44,
      title: pick(
        severity >= 2
          ? {
              en: 'Keep your work desk away from leaky balconies and batch brief outdoor errands',
              hi: 'काम की मेज खुली बालकनी से दूर रखें और बाहरी काम एक ही बार में निपटाएं',
            }
          : {
              en: 'Use work-from-home flexibility to avoid peak rush-hour street exposure',
              hi: 'घर से काम की सुविधा का लाभ लेकर पीक ट्रैफिक समय में बाहर निकलने से बचें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${commuteLabel} के कारण आप रोजाना ट्रैफिक धुंध से बच सकते हैं, लेकिन घर के भीतर लंबे समय तक बैठने पर कमरे की हवा की गुणवत्ता मुख्य भूमिका निभाती है।`
          : `Because you are ${commuteLabel}, you avoid daily rush-hour exhaust, making your indoor workspace air quality your primary exposure factor.`,
      directImpact: pick(
        {
          en: 'Positioning your workspace in an interior room away from road-facing gaps and combining outdoor errands reduces repeated infiltration of outdoor smog into both lungs and living spaces.',
          hi: 'सड़क की ओर खुलने वाले दरवाजों-खिड़कियों से दूर बैठने और बाहरी काम एक साथ करने से घर और फेफड़ों दोनों में बार-बार धुंध का प्रवेश कम होता है।',
        },
        lang,
      ),
    });
  }

  // 3. Outdoor work OR post-return hygiene / sensitive member protection
  if (input.outdoorWork) {
    items.push({
      id: 'routine-outdoor-work',
      group: 'routine',
      priority: severity >= 2 ? 91 + severity : 64,
      title: pick(
        severity >= 2
          ? {
              en: 'Use a snug particulate respirator on shift, take indoor shade breaks, and wash up on return',
              hi: 'बाहरी काम में फिटेड मास्क पहनें, बीच-बीच में बंद जगह में विश्राम करें और लौटकर हाथ-मुंह धोएं',
            }
          : {
              en: 'Protect airways near dusty work zones and rinse face and hands after shifts',
              hi: 'धूल भरे कार्यस्थल पर सांस की सुरक्षा रखें और शिफ्ट के बाद चेहरा व हाथ धोएं',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'आपका काम बाहर होता है, जिससे दैनिक संपर्क अवधि लंबी होती है और कपड़ों व त्वचा पर धूल-धुंध के कण चिपक जाते हैं।'
          : 'Your profile includes outdoor work, which extends daily time in ambient smog and carries settled dust back home on clothing.',
      directImpact: pick(
        {
          en: 'A well-fitted respirator filters airborne particles during long shifts, periodic indoor breaks allow airway mucus clearance to recover, and changing outer clothes prevents tracking settled soot onto family bedding.',
          hi: 'सही फिट वाला मास्क लंबी शिफ्ट में सूक्ष्म कणों को छानता है, बंद स्थान पर विश्राम से श्वसन नलियों को राहत मिलती है, और बाहरी कपड़े बदलने से धुंध के कण घर के बिस्तर तक नहीं पहुंचते।',
        },
        lang,
      ),
    });
  } else if (input.household.length > 0 && severity >= 1) {
    items.push({
      id: 'routine-sensitive-shield',
      group: 'routine',
      priority: 82 + severity,
      title: pick(
        {
          en: 'Wash face, rinse eyes with clean water, and change outdoor clothes on returning home',
          hi: 'घर लौटकर साफ पानी से चेहरा-आंखें धोएं और बाहर के कपड़े तुरंत बदलें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${sensitivityNote} बाहर से लौटने वाले सदस्यों के कपड़ों और बालों पर जमे धूल-धुंध के कण घर के संवेदनशील सदस्यों के पास हवा में फिर से मिल सकते हैं।`
          : `${sensitivityNote} Fine dust and smog particles cling to hair and outer garments and can re-suspend indoors near vulnerable family members.`,
      directImpact: pick(
        {
          en: 'Removing settled dust from skin, eyes, and outer clothing stops secondary resuspension of fine particulates inside bedrooms and relieves surface eye and nasal irritation.',
          hi: 'त्वचा, आंखों और कपड़ों से जमी धूल हटाने से बेडरूम की हवा में कण दोबारा नहीं फैलते और आंखों व नाक की ऊपरी जलन तुरंत कम होती है।',
        },
        lang,
      ),
    });
  }

  return items;
}

function buildIndoorItems(
  input: UserProfileInput,
  effectiveBand: AqiBand,
): ActionItem[] {
  const lang = input.language;
  const severity = BAND_META[effectiveBand].severityIndex;
  const items: ActionItem[] = [];

  // 1. Purifier vs No-Purifier clean-air strategy
  if (input.hasPurifier) {
    items.push({
      id: 'indoor-purifier-strategy',
      group: 'indoor',
      priority: severity >= 3 ? 91 : severity >= 2 ? 79 : 56,
      title: pick(
        severity >= 2
          ? {
              en: 'Run your HEPA air purifier continuously in a closed bedroom and clean the pre-filter',
              hi: 'बंद बेडरूम में HEPA एयर प्यूरीफायर लगातार चलाएं और प्री-फिल्टर साफ रखें',
            }
          : {
              en: 'Keep the purifier pre-filter dust-free and avoid ozone or ionizer modes',
              hi: 'प्यूरीफायर का प्री-फिल्टर साफ रखें और ओज़ोन या आयोनाइज़र मोड बंद रखें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'आपके घर में एयर प्यूरीफायर उपलब्ध है; खुले दरवाजे-खिड़की या धूल से भरे प्री-फिल्टर इसकी सफाई क्षमता को बाधित करते हैं।'
          : 'You have an air purifier; open doors or clogged pre-filters overwhelm its clean-air delivery while ionizer modes can create ozone.',
      directImpact: pick(
        {
          en: 'Closed doors stop outdoor smog from refilling the room faster than the fan can cycle it, allowing dense HEPA pleats to capture fine particles mechanically while disabling ionizers prevents airway-irritating ozone.',
          hi: 'बंद कमरा बाहर की धुंध को दोबारा भरने से रोकता है, जिससे HEPA फिल्टर की बारीक परतें सूक्ष्म कणों को लगातार फंसाती हैं और आयोनाइज़र बंद रखने से जलन पैदा करने वाली ओज़ोन गैस नहीं बनती।',
        },
        lang,
      ),
    });
  } else {
    items.push({
      id: 'indoor-no-purifier-clean-room',
      group: 'indoor',
      priority: severity >= 3 ? 90 : severity >= 2 ? 77 : 54,
      title: pick(
        severity >= 2
          ? {
              en: 'Create one sealed clean-air room with draft stoppers and switch to wet mopping',
              hi: 'दरवाजों की दरारें बंद कर एक सुरक्षित कमरा बनाएं और सूखे झाड़ू के बजाय गीला पोछा लगाएं',
            }
          : {
              en: 'Wet-mop floors instead of dry sweeping and time window airing to clearer afternoons',
              hi: 'सूखे झाड़ू के बजाय गीला पोछा लगाएं और खिड़कियां साफ दोपहर में ही खोलें',
            },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'घर में एयर प्यूरीफायर न होने पर दरवाजों के नीचे की दरारें और सूखी झाड़ू घर के भीतर धूल-धुंध के स्तर को तेजी से बढ़ा देती हैं।'
          : 'Without an air purifier, under-door gaps and dry brooming are the main ways outdoor smog and settled dust spike indoor air pollution.',
      directImpact: pick(
        {
          en: 'Damp rolled towels or rubber sweeps block pressure-driven smog leaks under doors, while wet mopping binds settled particles in water instead of kicking them back into breathing height.',
          hi: 'दरवाजों के नीचे गीले तौलिए या रबर स्ट्रिप लगाने से बाहर की धुंध का रिसाव रुकता है, और गीला पोछा जमी धूल को पानी में बांध लेता है जिससे कण हवा में दोबारा नहीं उड़ते।',
        },
        lang,
      ),
    });
  }

  // 2. Cooking fuel indoor air hack
  const cookingLabel = pick(COOKING_LABELS[input.cookingFuel], lang);
  if (input.cookingFuel === 'biomass') {
    items.push({
      id: 'indoor-cooking-biomass',
      group: 'indoor',
      priority: 99,
      title: pick(
        {
          en: 'Vent biomass smoke directly outdoors and keep children and elders out of the cooking area',
          hi: 'बायोमास धुएं की सीधी निकासी बाहर करें और बच्चों व बुजुर्गों को चूल्हे से दूर रखें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आप खाना बनाने के लिए ${cookingLabel} का उपयोग करते हैं, जिससे रसोई में घना धुआं, कालिख और कार्बन मोनोऑक्साइड बनता है।`
          : `Cooking with ${cookingLabel} releases dense indoor smoke, soot particles, and carbon monoxide right inside living spaces.`,
      directImpact: pick(
        {
          en: 'Using dry split fuel, covering pots with lids, and positioning a vented hood or cross-breeze away from sleeping rooms directs incomplete-combustion smoke outside before it accumulates indoors.',
          hi: 'सूखी लकड़ी का उपयोग, बर्तन ढककर पकाने और सोने के कमरों से बाहर की ओर सीधी निकासी रखने से अधूरे दहन का घना धुआं घर के भीतर जमा होने से पहले बाहर निकल जाता है।',
        },
        lang,
      ),
    });
  } else if (input.cookingFuel === 'lpg' || input.cookingFuel === 'png') {
    items.push({
      id: 'indoor-cooking-gas',
      group: 'indoor',
      priority: severity >= 3 ? 81 : 62,
      title: pick(
        {
          en: 'Run the kitchen exhaust during tadka and frying, and cook with lids on',
          hi: 'तड़का और तलने के समय किचन एग्जॉस्ट चलाएं और बर्तन ढककर पकाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${cookingLabel} साफ ईंधन है, फिर भी खुली लौ से नाइट्रोजन डाइऑक्साइड और तेज आंच पर तड़के से सूक्ष्म तेल-धुंध बनती है जो बंद घर में फंस जाती है।`
          : `Even with ${cookingLabel}, open gas flames release nitrogen dioxide and high-heat tadka or frying creates fine oil aerosols inside closed rooms.`,
      directImpact: pick(
        {
          en: 'Exhaust fans create gentle negative pressure that pulls combustion gases and cooking aerosols outdoors at the stove, while lids trap steam and oil mist before they spread into bedrooms.',
          hi: 'एग्जॉस्ट फैन चूल्हे के पास हल्का सक्शन बनाकर दहन गैसों और तेल के सूक्ष्म कणों को सीधे बाहर खींच लेता है, जबकि ढक्कन भाप और धुएं को दूसरे कमरों में फैलने से रोकता है।',
        },
        lang,
      ),
    });
  } else {
    // induction
    items.push({
      id: 'indoor-cooking-induction',
      group: 'indoor',
      priority: severity >= 3 ? 70 : 46,
      title: pick(
        {
          en: 'Pair induction cooking with pan lids and brief exhaust during high-heat tadka',
          hi: 'इंडक्शन पर तेज तड़के के समय ढक्कन और हल्के एग्जॉस्ट का उपयोग करें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${cookingLabel} से दहन गैसें नहीं बनतीं, लेकिन तेज गर्म तेल और मसालों का धुआं बंद रसोई में कण बढ़ा सकता है।`
          : `Your ${cookingLabel} produces no flame combustion gases, so the remaining indoor kitchen source is high-heat oil smoke and spice aerosols.`,
      directImpact: pick(
        {
          en: 'Moderating pan temperatures below oil smoke points and venting brief bursts of steam keeps fine lipid aerosols from coating indoor air while preserving your clean sealed room.',
          hi: 'तेल को धुआं उठने के बिंदु से नीचे गर्म रखने और भाप बाहर निकालने से रसोई के चिकने सूक्ष्म कण बंद कमरे की हवा में नहीं घुलते।',
        },
        lang,
      ),
    });
  }

  // 3. Winter heating indoor air hack
  const heatingLabel = pick(HEATING_LABELS[input.winterHeating], lang);
  if (input.winterHeating === 'wood_coal') {
    items.push({
      id: 'indoor-heating-wood-coal',
      group: 'indoor',
      priority: 100,
      title: pick(
        {
          en: 'Never burn wood, coal, or an angithi inside closed rooms',
          hi: 'बंद कमरे में लकड़ी, कोयला या अंगीठी बिल्कुल न जलाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `सर्दियों में ${heatingLabel} का उपयोग बंद कमरे में अदृश्य और जानलेवा कार्बन मोनोऑक्साइड व घना धुआं तेजी से जमा कर देता है।`
          : `Using ${heatingLabel} indoors traps dense particulate smoke and odorless, life-threatening carbon monoxide inside poorly ventilated winter rooms.`,
      directImpact: pick(
        {
          en: 'Eliminating indoor solid-fuel combustion stops oxygen depletion and prevents carbon monoxide from binding to red blood cells, while keeping dense soot out of sleeping air.',
          hi: 'कमरे के भीतर ठोस ईंधन जलाना बंद करने से ऑक्सीजन की कमी और रक्त में कार्बन मोनोऑक्साइड के घुलने का गंभीर खतरा टलता है और सोने की हवा कालिख से मुक्त रहती है।',
        },
        lang,
      ),
    });
  } else if (input.winterHeating === 'gas') {
    items.push({
      id: 'indoor-heating-gas',
      group: 'indoor',
      priority: 87,
      title: pick(
        {
          en: 'Avoid unvented gas heaters in sealed bedrooms and keep airflow slightly vented',
          hi: 'पूरी तरह बंद बेडरूम में गैस हीटर न चलाएं और पर्याप्त वेंटिलेशन बनाए रखें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${heatingLabel} कमरे की हवा में सीधे नाइट्रोजन डाइऑक्साइड, नमी और अधूरे दहन की गैसें छोड़ता है।`
          : `An unvented ${heatingLabel} discharges nitrogen dioxide, water vapor, and combustion byproducts directly into indoor breathing air.`,
      directImpact: pick(
        {
          en: 'Limiting gas heater use to ventilated daytime spaces and switching it off before sleep stops indoor nitrogen dioxide and carbon monoxide accumulation overnight.',
          hi: 'गैस हीटर को केवल हवादार समय में सीमित रखने और सोने से पहले बंद करने से रात भर बंद कमरे में नाइट्रोजन डाइऑक्साइड और कार्बन मोनोऑक्साइड जमा नहीं होती।',
        },
        lang,
      ),
    });
  } else if (input.winterHeating === 'electric') {
    items.push({
      id: 'indoor-heating-electric',
      group: 'indoor',
      priority: severity >= 3 ? 66 : 49,
      title: pick(
        {
          en: 'Dust electric heater elements before use and keep indoor air from getting overly dry',
          hi: 'इलेक्ट्रिक हीटर चलाने से पहले धूल साफ करें और कमरे की हवा को बहुत सूखा न होने दें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${heatingLabel} धुआं नहीं बनाता, लेकिन जमी धूल जलने से गंध आती है और अत्यधिक सूखी हवा नाक-गले की झिल्ली को संवेदनशील बनाती है।`
          : `An ${heatingLabel} avoids indoor combustion smoke, yet scorched dust on coils and overly dry air can irritate already strained nasal linings.`,
      directImpact: pick(
        {
          en: 'Wiping dust off heater grills prevents thermal scorching particles, and keeping a simple bowl of clean water nearby prevents mucosal dryness so airway cilia clear trapped smog effectively.',
          hi: 'हीटर की जाली से धूल पोंछने से जलने वाले कण नहीं उठते, और कमरे में साफ पानी का कटोरा रखने से नाक-गले की नमी बनी रहती है जिससे श्वसन नलियां धूल को बेहतर बाहर निकालती हैं।',
        },
        lang,
      ),
    });
  } else {
    // none
    items.push({
      id: 'indoor-heating-none',
      group: 'indoor',
      priority: severity >= 3 ? 68 : 47,
      title: pick(
        {
          en: 'Use heavy curtains, rugs, and door seals to trap warmth and block smog drafts',
          hi: 'भारी पर्दे, दरी और दरवाजे की सील से गर्माहट रोकें और धुंध के झोंके बाहर रखें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आपके घर में ${heatingLabel} है; सर्दियों में ठंडी हवा की दरारें ही बाहर की धुंध को भी कमरे में लाती हैं।`
          : `With ${heatingLabel}, sealing winter drafts serves a double purpose: keeping cold air out and stopping smog seepage.`,
      directImpact: pick(
        {
          en: 'Insulating curtains and draft stoppers reduce cold convective airflow across window frames, slowing the rate at which polluted outdoor air replaces cleaner indoor air.',
          hi: 'मोटे पर्दे और दरार-रोधक खिड़कियों से आने वाले ठंडे हवा के बहाव को धीमा करते हैं, जिससे बाहर की प्रदूषित हवा धीरे-धीरे भी अंदर नहीं भर पाती।',
        },
        lang,
      ),
    });
  }

  return items;
}

function buildSustainableItems(
  input: UserProfileInput,
  effectiveBand: AqiBand,
): ActionItem[] {
  const lang = input.language;
  const severity = BAND_META[effectiveBand].severityIndex;
  const items: ActionItem[] = [];

  // 1. Sustainable commute alternative
  if (input.commute === 'car' || input.commute === 'two_wheeler') {
    items.push({
      id: 'sustainable-commute-transit',
      group: 'sustainable',
      priority: severity >= 3 ? 67 : 53,
      title: pick(
        {
          en: 'Shift routine office trips to metro, electric bus, or shared carpools',
          hi: 'नियमित ऑफिस यात्रा के लिए मेट्रो, इलेक्ट्रिक बस या कारपूल अपनाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `व्यक्तिगत ${pick(COMMUTE_LABELS[input.commute], lang)} यात्रा भीड़भाड़ वाली सड़कों पर स्थानीय वाहन धुएं और सड़क की धूल में सीधा योगदान देती है।`
          : `Daily private ${pick(COMMUTE_LABELS[input.commute], lang)} trips add tailpipe emissions and tire-brake dust directly to neighborhood streets.`,
      directImpact: pick(
        {
          en: 'Replacing individual internal-combustion trips with electric rail, e-buses, or shared rides removes tailpipe exhaust sources from congested corridors and lowers neighborhood nitrogen oxide formation.',
          hi: 'व्यक्तिगत पेट्रोल-डीजल यात्रा की जगह इलेक्ट्रिक मेट्रो, ई-बस या साझा सवारी अपनाने से भीड़भाड़ वाली सड़कों पर धुएं के स्रोत घटते हैं और स्थानीय प्रदूषक गैसों का बनना कम होता है।',
        },
        lang,
      ),
    });
  } else if (input.commute === 'walk' || input.commute === 'cycle') {
    items.push({
      id: 'sustainable-commute-active',
      group: 'sustainable',
      priority: 42,
      title: pick(
        {
          en: 'Keep your zero-emission commute and pair it with enclosed transit on severe smog days',
          hi: 'शून्य-उत्सर्जन आवागमन जारी रखें और गंभीर धुंध वाले दिनों में बंद इलेक्ट्रिक परिवहन चुनें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${pick(COMMUTE_LABELS[input.commute], lang)} पहले से ही शहर की हवा के लिए सबसे स्वच्छ विकल्प है; बस गंभीर धुंध के दिनों में आपकी अपनी सुरक्षा जरूरी है।`
          : `Your ${pick(COMMUTE_LABELS[input.commute], lang)} routine already creates zero tailpipe emissions, needing only temporary clean-transit backup during severe smog spikes.`,
      directImpact: pick(
        {
          en: 'Sustaining human-powered travel on cleaner days and switching to electric metro or AC buses during smog episodes avoids adding new fuel combustion while protecting your lungs.',
          hi: 'स्वच्छ दिनों में पैदल या साइकिल यात्रा और गंभीर धुंध में इलेक्ट्रिक मेट्रो या एसी बस चुनने से नया ईंधन धुआं नहीं जुड़ता और आपके फेफड़े भी सुरक्षित रहते हैं।',
        },
        lang,
      ),
    });
  } else {
    items.push({
      id: 'sustainable-commute-batch',
      group: 'sustainable',
      priority: 43,
      title: pick(
        {
          en: 'Combine neighborhood errands and deliveries to cut redundant local vehicle trips',
          hi: 'आसपास के काम और डिलीवरी को एक साथ जोड़ें ताकि अनावश्यक स्थानीय वाहन फेरे कम हों',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `आप ${pick(COMMUTE_LABELS[input.commute], lang)} का उपयोग करते हैं; बार-बार छोटी डिलीवरी और टुकड़ों में यात्रा मोहल्ले की सड़कों पर दोपहिया धुआं बढ़ाती है।`
          : `Even with ${pick(COMMUTE_LABELS[input.commute], lang)}, frequent single-item deliveries and fragmented local errands add idling two-wheeler exhaust on residential lanes.`,
      directImpact: pick(
        {
          en: 'Consolidating household errands into fewer planned trips eliminates repeated cold-start vehicle emissions and road-dust agitation in residential neighborhoods.',
          hi: 'घर के काम और ऑर्डर एक साथ समेटने से मोहल्ले की गलियों में वाहनों के बार-बार स्टार्ट होने का धुआं और उड़ती सड़क धूल दोनों घटते हैं।',
        },
        lang,
      ),
    });
  }

  // 2. Sustainable cooking transition
  if (input.cookingFuel === 'biomass') {
    items.push({
      id: 'sustainable-cooking-biomass-shift',
      group: 'sustainable',
      priority: 89,
      title: pick(
        {
          en: 'Plan a transition from biomass to LPG, PNG, induction, or an improved chimney stove',
          hi: 'बायोमास से एलपीजी, पीएनजी, इंडक्शन या चिमनी वाले उन्नत चूल्हे की ओर बढ़ें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'ठोस बायोमास जलाना घरेलू और मोहल्ले दोनों के सूक्ष्म कणों के सबसे बड़े स्रोतों में से एक है।'
          : 'Solid biomass combustion is one of the highest-impact sources of both indoor smoke and neighborhood particulate smog.',
      directImpact: pick(
        {
          en: 'Shifting to clean gas or electric cooking eliminates incomplete solid-fuel combustion, halting continuous black-carbon soot production inside the home and across the locality.',
          hi: 'स्वच्छ गैस या इलेक्ट्रिक चूल्हे पर जाने से ठोस ईंधन का अधूरा दहन समाप्त होता है, जिससे घर और मोहल्ले दोनों में काली कालिख का बनना रुकता है।',
        },
        lang,
      ),
    });
  } else if (input.cookingFuel === 'lpg' || input.cookingFuel === 'png') {
    items.push({
      id: 'sustainable-cooking-electric-assist',
      group: 'sustainable',
      priority: 51,
      title: pick(
        {
          en: 'Shift water boiling, tea, and reheating to an electric kettle or induction plate',
          hi: 'पानी उबालने, चाय और खाना गर्म करने के लिए इलेक्ट्रिक केतली या इंडक्शन का उपयोग करें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `${pick(COOKING_LABELS[input.cookingFuel], lang)} के साथ छोटे कामों के लिए बिजली के उपकरण जोड़ने से रसोई की खुली लौ का समय घटता है।`
          : `Supplementing ${pick(COOKING_LABELS[input.cookingFuel], lang)} with electric appliances for quick tasks cuts total open-flame burn time inside closed winter kitchens.`,
      directImpact: pick(
        {
          en: 'Replacing routine flame-based boiling with direct electric heating avoids indoor nitrogen dioxide formation and lowers fossil gas consumption.',
          hi: 'सामान्य उबालने और गर्म करने में खुली लौ के बजाय सीधी इलेक्ट्रिक हीटिंग से रसोई में नाइट्रोजन डाइऑक्साइड नहीं बनती और गैस की खपत घटती है।',
        },
        lang,
      ),
    });
  } else {
    items.push({
      id: 'sustainable-cooking-efficiency',
      group: 'sustainable',
      priority: 41,
      title: pick(
        {
          en: 'Use pressure cookers and flat-bottom pans to keep induction energy use lean',
          hi: 'इंडक्शन की बिजली खपत कम रखने के लिए प्रेशर कुकर और सपाट तले के बर्तन चुनें',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'इंडक्शन घर के भीतर शून्य धुआं देता है; कम बिजली खपत क्षेत्रीय बिजली संयंत्रों के उत्सर्जन को भी कम रखती है।'
          : 'Induction already keeps your kitchen combustion-free; efficient cookware also trims upstream electricity demand on regional thermal grids.',
      directImpact: pick(
        {
          en: 'Sealed pressure cooking and full magnetic pan contact transfer heat directly into food with minimal waste, reducing upstream power-generation emissions.',
          hi: 'प्रेशर कुकर और सपाट तले का पूरा चुंबकीय संपर्क कम ऊर्जा में खाना पकाता है, जिससे बिजली उत्पादन से जुड़े बाहरी उत्सर्जन पर दबाव कम होता है।',
        },
        lang,
      ),
    });
  }

  // 3. Sustainable winter warmth & zero open-burning habit
  if (input.winterHeating === 'wood_coal' || input.winterHeating === 'gas') {
    items.push({
      id: 'sustainable-heating-shift',
      group: 'sustainable',
      priority: input.winterHeating === 'wood_coal' ? 94 : 69,
      title: pick(
        {
          en: 'Replace fuel-burning heat with layered woolens, hot-water bottles, or an oil-filled electric radiator',
          hi: 'ईंधन जलाने वाली हीटिंग के बजाय ऊनी परतें, गर्म पानी की बोतल या इलेक्ट्रिक रेडिएटर अपनाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? `सर्दियों में ${pick(HEATING_LABELS[input.winterHeating], lang)} घर के भीतर और बाहर दोनों जगह सर्दी की धुंध बढ़ाता है।`
          : `Cold-weather ${pick(HEATING_LABELS[input.winterHeating], lang)} adds local combustion emissions right when winter atmospheric inversions trap smog.`,
      directImpact: pick(
        {
          en: 'Passive thermal layering and non-combustion electric warmth retain body and room heat without releasing soot, smoke, or combustion gases into stagnant winter air.',
          hi: 'गर्म कपड़ों की परतें और बिना दहन वाली इलेक्ट्रिक गर्माहट स्थिर सर्द हवा में धुआं, कालिख या जहरीली गैस छोड़े बिना शरीर व कमरे को गर्म रखती हैं।',
        },
        lang,
      ),
    });
  } else {
    items.push({
      id: 'sustainable-no-burning',
      group: 'sustainable',
      priority: severity >= 2 ? 65 : 45,
      title: pick(
        {
          en: 'Skip indoor incense or dhoop on smoggy days and compost dry leaves instead of burning',
          hi: 'धुंध वाले दिनों में घर में अगरबत्ती-धूप से बचें और सूखे पत्ते जलाने के बजाय खाद बनाएं',
        },
        lang,
      ),
      why:
        lang === 'hi'
          ? 'घर में अगरबत्ती-धूप और मोहल्ले में सूखे पत्ते या कचरा जलाने से बंद हवा में सूक्ष्म कणों की तीव्र परत बन जाती है।'
          : 'Indoor incense, dhoop, mosquito coils, and neighborhood leaf or waste fires release dense fine particles into stagnant winter air.',
      directImpact: pick(
        {
          en: 'Halting smoldering indoor sticks and open waste burning eliminates low-temperature incomplete combustion, preventing toxic aromatic smoke from accumulating inside homes and courtyards.',
          hi: 'धीमे सुलगने वाले धूप-अगरबत्ती और खुले कचरे को जलाना रोकने से अधूरे दहन का गाढ़ा धुआं घरों और आंगन की स्थिर हवा में जमा नहीं होता।',
        },
        lang,
      ),
    });
  }

  return items;
}

export function generateActionPlan(input: UserProfileInput): ActionPlan {
  const rawBand = getRawAqiBand(input.aqi);
  const { effectiveBand, isSensitiveHousehold, escalatedForSensitivity } =
    getEffectiveAqiBand(rawBand, input.household);

  const routine = buildRoutineItems(input, rawBand, effectiveBand).sort(
    (a, b) => b.priority - a.priority,
  );
  const indoor = buildIndoorItems(input, effectiveBand).sort(
    (a, b) => b.priority - a.priority,
  );
  const sustainable = buildSustainableItems(input, effectiveBand).sort(
    (a, b) => b.priority - a.priority,
  );

  const allItems: ActionItem[] = [...routine, ...indoor, ...sustainable].sort(
    (a, b) => b.priority - a.priority,
  );

  const topThree = allItems.slice(0, 3);

  return {
    input,
    rawBand,
    effectiveBand,
    isSensitiveHousehold,
    escalatedForSensitivity,
    rawBandMeta: getBandMeta(rawBand, input.language),
    effectiveBandMeta: getBandMeta(effectiveBand, input.language),
    topThree,
    groups: {
      routine,
      indoor,
      sustainable,
    },
  };
}

export function serializePlanFacts(plan: ActionPlan): string {
  const lang = plan.input.language;
  const householdList =
    plan.input.household.length > 0
      ? plan.input.household.map((h) => pick(HOUSEHOLD_LABELS[h], lang)).join(', ')
      : lang === 'hi'
        ? 'कोई विशिष्ट संवेदनशील श्रेणी नहीं'
        : 'General household (no sensitive groups selected)';

  const lines: string[] = [
    `Language: ${lang === 'hi' ? 'Hindi (Devanagari)' : 'English'}`,
    `Location / Source: ${plan.input.cityName ? `${plan.input.cityName} (${plan.input.aqiSource})` : 'Manual US AQI input'}`,
    `US AQI: ${plan.input.aqi}`,
    `Raw US AQI Band: ${plan.rawBandMeta.label} (${plan.rawBandMeta.rangeLabel})`,
    `Effective Guidance Band: ${plan.effectiveBandMeta.label} (${plan.effectiveBandMeta.rangeLabel})`,
    `Sensitive Household Escalation Applied: ${plan.escalatedForSensitivity ? 'Yes (shifted one level more cautiously because air is not Good)' : plan.isSensitiveHousehold && plan.rawBand === 'hazardous' ? 'Household is sensitive; already at highest Hazardous band' : 'No'}`,
    `Household Members: ${householdList}`,
    `Commute Mode: ${pick(COMMUTE_LABELS[plan.input.commute], lang)}`,
    `Cooking Fuel: ${pick(COOKING_LABELS[plan.input.cookingFuel], lang)}`,
    `Winter Heating: ${pick(HEATING_LABELS[plan.input.winterHeating], lang)}`,
    `Air Purifier Available: ${plan.input.hasPurifier ? 'Yes' : 'No'}`,
    `Outdoor Work: ${plan.input.outdoorWork ? 'Yes' : 'No'}`,
    '',
    'TOP THREE PRIORITY STEPS:',
  ];

  plan.topThree.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. [${item.group}] ${item.title}`,
      `   Why: ${item.why}`,
      `   Direct impact: ${item.directImpact}`,
    );
  });

  const groupLabels: Record<ActionGroupKey, string> = {
    routine: 'GROUP 1 - LOW-EXPOSURE DAILY ROUTINE',
    indoor: 'GROUP 2 - INDOOR AIR HACKS',
    sustainable: 'GROUP 3 - SUSTAINABLE ALTERNATIVES',
  };

  (['routine', 'indoor', 'sustainable'] as const).forEach((groupKey) => {
    lines.push('', `${groupLabels[groupKey]}:`);
    plan.groups[groupKey].forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.title}`,
        `   Why: ${item.why}`,
        `   Direct impact: ${item.directImpact}`,
      );
    });
  });

  return lines.join('\n');
}
