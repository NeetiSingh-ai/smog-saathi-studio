import type {
  ActionGroupKey,
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  WinterHeating,
} from '../engine/types.ts';

export interface UiStrings {
  skipToMain: string;
  brand: string;
  navPlanner: string;
  navPlan: string;
  navAsk: string;
  navDisclaimer: string;
  switchLangLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageAlt: string;
  formHeading: string;
  formSubtitle: string;
  aqiModeLegend: string;
  aqiModeLive: string;
  aqiModeManual: string;
  citySelectLabel: string;
  citySearchLabel: string;
  citySearchPlaceholder: string;
  citySearchButton: string;
  citySearching: string;
  cityNoResults: string;
  refreshAqi: string;
  fetchingAqi: string;
  manualAqiLabel: string;
  manualAqiHint: string;
  householdLegend: string;
  householdHint: string;
  householdOptions: Record<HouseholdMember, { label: string; note: string }>;
  commuteLegend: string;
  commuteOptions: Record<CommuteMode, string>;
  cookingLegend: string;
  cookingOptions: Record<CookingFuel, string>;
  heatingLegend: string;
  heatingOptions: Record<WinterHeating, string>;
  purifierLegend: string;
  outdoorWorkLegend: string;
  yes: string;
  no: string;
  updatePlanCta: string;
  aqiStatusHeading: string;
  usAqiLabel: string;
  sourceLive: string;
  sourceManual: string;
  rawBandLabel: string;
  effectiveBandLabel: string;
  escalatedBannerTitle: string;
  escalatedBannerBody: string;
  maxCautionNote: string;
  pm25Label: string;
  pm10Label: string;
  summaryHeading: string;
  summarySubtitle: string;
  summaryRefresh: string;
  summaryLoading: string;
  summaryRetry: string;
  planSectionHeading: string;
  allGroupsTab: string;
  groupTitles: Record<ActionGroupKey, string>;
  groupDescriptions: Record<ActionGroupKey, string>;
  whyLabel: string;
  directImpactLabel: string;
  topStepLabel: string;
  askHeading: string;
  askSubtitle: string;
  askInputLabel: string;
  askPlaceholder: string;
  askSubmit: string;
  askSending: string;
  askEmptyPrompt: string;
  askSuggestedLabel: string;
  askSuggestions: string[];
  askClear: string;
  disclaimerHeading: string;
  disclaimerBody: string;
  disclaimerEmergency: string;
  footerSourceNote: string;
  mobileNavSetup: string;
  mobileNavPlan: string;
  mobileNavAsk: string;
}

export const STRINGS: Record<Language, UiStrings> = {
  en: {
    skipToMain: 'Skip to main content',
    brand: 'Smog Saathi',
    navPlanner: 'Household',
    navPlan: 'Action Plan',
    navAsk: 'Ask Plan',
    navDisclaimer: 'Disclaimer',
    switchLangLabel: 'हिन्दी',
    heroTitle: 'Practical daily air-quality plans for Indian families.',
    heroSubtitle:
      'Enter your city for live Open-Meteo US AQI or type any AQI from 0 to 500 to get a tailored routine, indoor air hacks, and cleaner everyday alternatives.',
    heroImageAlt:
      'Sunlit Indian apartment living room with closed glass windows looking over a hazy city morning, indoor plants, and a quiet air purifier.',
    formHeading: 'Your household & air details',
    formSubtitle: 'All guidance updates deterministically from US AQI bands and your home setup.',
    aqiModeLegend: 'Air quality input method',
    aqiModeLive: 'Live City AQI',
    aqiModeManual: 'Type AQI (0–500)',
    citySelectLabel: 'Choose a major Indian city',
    citySearchLabel: 'Or search any Indian city',
    citySearchPlaceholder: 'e.g., Dehradun, Meerut, Surat',
    citySearchButton: 'Find',
    citySearching: 'Searching...',
    cityNoResults: 'No matching Indian cities found. Try another spelling or type AQI manually.',
    refreshAqi: 'Refresh live AQI',
    fetchingAqi: 'Fetching live AQI...',
    manualAqiLabel: 'Enter US AQI (0 to 500)',
    manualAqiHint: 'US AQI scale: 0–50 Good, 51–100 Moderate, 101–150 Sensitive, 151–200 Unhealthy, 201–300 Very Unhealthy, 301–500 Hazardous.',
    householdLegend: 'Household sensitivity (optional, select all that apply)',
    householdHint:
      'Selecting any sensitive group automatically steps precautions up one band whenever air is not Good.',
    householdOptions: {
      children: { label: 'Children', note: 'Developing lungs & higher breathing rate' },
      elderly: { label: 'Elderly', note: 'Older adults (60+)' },
      respiratory_heart: {
        label: 'Respiratory or heart condition',
        note: 'Asthma, COPD, bronchitis, or heart care',
      },
      pregnant: { label: 'Pregnant', note: 'Extra precaution for maternal & fetal health' },
    },
    commuteLegend: 'Primary daily commute',
    commuteOptions: {
      walk: 'Walk',
      cycle: 'Cycle',
      two_wheeler: 'Two-wheeler',
      car: 'Car',
      public_transport: 'Public transport',
      wfh: 'Work from home',
    },
    cookingLegend: 'Cooking fuel at home',
    cookingOptions: {
      lpg: 'LPG cylinder',
      png: 'PNG (piped gas)',
      induction: 'Induction',
      biomass: 'Biomass (wood / dung)',
    },
    heatingLegend: 'Winter heating at home',
    heatingOptions: {
      none: 'None',
      electric: 'Electric heater',
      gas: 'Gas heater',
      wood_coal: 'Wood or coal',
    },
    purifierLegend: 'Do you have an air purifier?',
    outdoorWorkLegend: 'Does anyone in the home work outdoors?',
    yes: 'Yes',
    no: 'No',
    updatePlanCta: 'Generate Summary & Update Plan',
    aqiStatusHeading: 'Current air assessment',
    usAqiLabel: 'US AQI',
    sourceLive: 'Live via Open-Meteo',
    sourceManual: 'Manual AQI entry',
    rawBandLabel: 'Measured band',
    effectiveBandLabel: 'Guidance band applied',
    escalatedBannerTitle: 'Sensitive-household caution active',
    escalatedBannerBody:
      'Because your household includes sensitive members and outdoor air is above Good, Smog Saathi stepped your guidance up by one US AQI band.',
    maxCautionNote:
      'Outdoor air is already at the highest Hazardous band; maximum precautions are active for your sensitive household.',
    pm25Label: 'PM2.5',
    pm10Label: 'PM10',
    summaryHeading: 'Top 3 steps summary',
    summarySubtitle: 'Written strictly from your current deterministic plan facts.',
    summaryRefresh: 'Refresh summary',
    summaryLoading: 'Writing a concise summary of your top three steps...',
    summaryRetry: 'Retry summary',
    planSectionHeading: 'Your personalized action plan',
    allGroupsTab: 'All 3 groups',
    groupTitles: {
      routine: 'Low-exposure daily routine',
      indoor: 'Indoor air hacks',
      sustainable: 'Sustainable alternatives',
    },
    groupDescriptions: {
      routine: 'Timing, commute protection, and outdoor work habits for today’s air level.',
      indoor: 'Practical steps to keep bedroom and kitchen air cleaner inside your home.',
      sustainable: 'Lower-emission shifts that cut both household and neighborhood smog.',
    },
    whyLabel: 'Why',
    directImpactLabel: 'Direct impact',
    topStepLabel: 'Priority step',
    askHeading: 'Ask a follow-up question about your plan',
    askSubtitle:
      'Answers stay strictly grounded in your current Smog Saathi plan. Medical questions or symptoms are always redirected to a doctor.',
    askInputLabel: 'Your question about this plan',
    askPlaceholder: 'e.g., How should I manage cooking fumes if I do not have a purifier?',
    askSubmit: 'Ask',
    askSending: 'Checking plan...',
    askEmptyPrompt: 'Ask anything about your daily routine, indoor setup, or alternatives above.',
    askSuggestedLabel: 'Try asking:',
    askSuggestions: [
      'Why was my guidance level raised for my family?',
      'How do these indoor steps protect our sleeping room?',
      'What should I prioritize first during my commute?',
    ],
    askClear: 'Clear thread',
    disclaimerHeading: 'Medical & environmental disclaimer',
    disclaimerBody:
      'Smog Saathi provides general environmental exposure guidance based on US AQI bands and your household inputs. It is not medical advice, a diagnosis, or a treatment plan.',
    disclaimerEmergency:
      'If anyone in your household experiences wheezing, persistent coughing, chest tightness, shortness of breath, dizziness, or pregnancy concerns, consult a qualified doctor or seek urgent medical care immediately.',
    footerSourceNote: 'Live air quality data powered by Open-Meteo Air Quality API.',
    mobileNavSetup: 'Setup',
    mobileNavPlan: 'Plan',
    mobileNavAsk: 'Ask',
  },
  hi: {
    skipToMain: 'मुख्य सामग्री पर जाएं',
    brand: 'स्मॉग साथी',
    navPlanner: 'परिवार विवरण',
    navPlan: 'कार्य योजना',
    navAsk: 'प्रश्न पूछें',
    navDisclaimer: 'अस्वीकरण',
    switchLangLabel: 'English',
    heroTitle: 'भारतीय परिवारों के लिए व्यावहारिक दैनिक वायु-गुणवत्ता योजना।',
    heroSubtitle:
      'लाइव Open-Meteo US AQI के लिए अपना शहर चुनें या 0 से 500 के बीच AQI दर्ज करें और कम-संपर्क दिनचर्या, घर के भीतर हवा के उपाय और स्वच्छ विकल्प पाएं।',
    heroImageAlt:
      'धुंध भरी शहर की सुबह की ओर देखती बंद खिड़कियों वाला शांत भारतीय अपार्टमेंट कमरा, अंदर पौधे और एयर प्यूरीफायर।',
    formHeading: 'आपके परिवार और हवा का विवरण',
    formSubtitle: 'सभी सुझाव US AQI स्तरों और आपके घर के विकल्पों के अनुसार नियम-आधारित रूप से बनते हैं।',
    aqiModeLegend: 'वायु गुणवत्ता दर्ज करने का तरीका',
    aqiModeLive: 'शहर का लाइव AQI',
    aqiModeManual: 'AQI लिखें (0–500)',
    citySelectLabel: 'प्रमुख भारतीय शहर चुनें',
    citySearchLabel: 'या कोई भी भारतीय शहर खोजें',
    citySearchPlaceholder: 'जैसे: देहरादून, मेरठ, सूरत',
    citySearchButton: 'खोजें',
    citySearching: 'खोज रहे हैं...',
    cityNoResults: 'कोई भारतीय शहर नहीं मिला। कृपया दूसरी वर्तनी आजमाएं या AQI स्वयं दर्ज करें।',
    refreshAqi: 'लाइव AQI ताज़ा करें',
    fetchingAqi: 'लाइव AQI लाया जा रहा है...',
    manualAqiLabel: 'US AQI दर्ज करें (0 से 500)',
    manualAqiHint: 'US AQI पैमाना: 0–50 अच्छा, 51–100 मध्यम, 101–150 संवेदनशील, 151–200 अस्वस्थ, 201–300 बहुत अस्वस्थ, 301–500 खतरनाक।',
    householdLegend: 'परिवार की संवेदनशीलता (वैकल्पिक, लागू विकल्प चुनें)',
    householdHint:
      'किसी भी संवेदनशील श्रेणी को चुनने पर हवा "अच्छा" न रहने पर सावधानी अपने आप एक स्तर बढ़ जाती है।',
    householdOptions: {
      children: { label: 'बच्चे', note: 'विकसित होते फेफड़े और तेज श्वास दर' },
      elderly: { label: 'बुजुर्ग', note: 'वरिष्ठ नागरिक (60+)' },
      respiratory_heart: {
        label: 'श्वसन या हृदय रोग',
        note: 'अस्थमा, सीओपीडी, ब्रोंकाइटिस या हृदय देखभाल',
      },
      pregnant: { label: 'गर्भवती सदस्य', note: 'माता और शिशु के लिए अतिरिक्त सुरक्षा' },
    },
    commuteLegend: 'दैनिक आवागमन का मुख्य तरीका',
    commuteOptions: {
      walk: 'पैदल चलना',
      cycle: 'साइकिल',
      two_wheeler: 'दोपहिया वाहन',
      car: 'कार',
      public_transport: 'सार्वजनिक परिवहन',
      wfh: 'घर से काम (WFH)',
    },
    cookingLegend: 'घर में खाना पकाने का ईंधन',
    cookingOptions: {
      lpg: 'एलपीजी सिलेंडर',
      png: 'पीएनजी (पाइप गैस)',
      induction: 'इंडक्शन',
      biomass: 'बायोमास (लकड़ी / उपले)',
    },
    heatingLegend: 'सर्दियों में कमरे की हीटिंग',
    heatingOptions: {
      none: 'कोई नहीं',
      electric: 'इलेक्ट्रिक हीटर',
      gas: 'गैस हीटर',
      wood_coal: 'लकड़ी या कोयला',
    },
    purifierLegend: 'क्या घर में एयर प्यूरीफायर है?',
    outdoorWorkLegend: 'क्या परिवार में कोई बाहर काम करता है?',
    yes: 'हाँ',
    no: 'नहीं',
    updatePlanCta: 'सारांश तैयार करें और योजना अपडेट करें',
    aqiStatusHeading: 'वर्तमान वायु आकलन',
    usAqiLabel: 'US AQI',
    sourceLive: 'Open-Meteo से लाइव',
    sourceManual: 'स्वयं दर्ज AQI',
    rawBandLabel: 'मापा गया स्तर',
    effectiveBandLabel: 'लागू सावधानी स्तर',
    escalatedBannerTitle: 'संवेदनशील परिवार के लिए अतिरिक्त सावधानी लागू',
    escalatedBannerBody:
      'आपके परिवार में संवेदनशील सदस्य होने और हवा "अच्छा" स्तर से ऊपर होने के कारण स्मॉग साथी ने सावधानी एक US AQI स्तर बढ़ा दी है।',
    maxCautionNote:
      'हवा पहले से ही उच्चतम खतरनाक स्तर पर है; आपके संवेदनशील परिवार के लिए अधिकतम सावधानी सक्रिय है।',
    pm25Label: 'PM2.5',
    pm10Label: 'PM10',
    summaryHeading: 'शीर्ष 3 कदमों का सारांश',
    summarySubtitle: 'केवल आपकी वर्तमान नियम-आधारित योजना के तथ्यों से तैयार।',
    summaryRefresh: 'सारांश ताज़ा करें',
    summaryLoading: 'आपके शीर्ष तीन कदमों का संक्षिप्त सारांश लिखा जा रहा है...',
    summaryRetry: 'पुनः प्रयास करें',
    planSectionHeading: 'आपकी व्यक्तिगत कार्य योजना',
    allGroupsTab: 'सभी 3 समूह',
    groupTitles: {
      routine: 'कम-संपर्क दैनिक दिनचर्या',
      indoor: 'घर के भीतर हवा के उपाय',
      sustainable: 'टिकाऊ और स्वच्छ विकल्प',
    },
    groupDescriptions: {
      routine: 'आज के वायु स्तर के अनुसार बाहर जाने का समय, यात्रा सुरक्षा और बाहरी काम के नियम।',
      indoor: 'बेडरूम और रसोई की हवा को भीतर से साफ रखने के व्यावहारिक तरीके।',
      sustainable: 'कम उत्सर्जन वाले विकल्प जो घर और मोहल्ले दोनों की धुंध घटाते हैं।',
    },
    whyLabel: 'क्यों',
    directImpactLabel: 'सीधा प्रभाव',
    topStepLabel: 'प्रमुख कदम',
    askHeading: 'अपनी योजना के बारे में प्रश्न पूछें',
    askSubtitle:
      'उत्तर केवल आपकी वर्तमान स्मॉग साथी योजना पर आधारित रहते हैं। चिकित्सकीय या लक्षण संबंधी प्रश्न हमेशा डॉक्टर के पास भेजे जाते हैं।',
    askInputLabel: 'इस योजना से जुड़ा आपका प्रश्न',
    askPlaceholder: 'जैसे: बिना प्यूरीफायर के रसोई के धुएं को कैसे नियंत्रित करें?',
    askSubmit: 'पूछें',
    askSending: 'योजना जांच रहे हैं...',
    askEmptyPrompt: 'अपनी दिनचर्या, घर के उपाय या स्वच्छ विकल्पों के बारे में कोई भी प्रश्न पूछें।',
    askSuggestedLabel: 'यह पूछकर देखें:',
    askSuggestions: [
      'मेरे परिवार के लिए सावधानी स्तर क्यों बढ़ाया गया?',
      'ये घरेलू उपाय हमारे सोने के कमरे को कैसे सुरक्षित रखते हैं?',
      'मेरे आवागमन के दौरान सबसे पहले क्या करना चाहिए?',
    ],
    askClear: 'बातचीत साफ़ करें',
    disclaimerHeading: 'चिकित्सकीय एवं पर्यावरणीय अस्वीकरण',
    disclaimerBody:
      'स्मॉग साथी US AQI स्तरों और आपके परिवार के विवरण के आधार पर सामान्य पर्यावरणीय सावधानी सुझाव देता है। यह चिकित्सकीय सलाह, निदान या उपचार नहीं है।',
    disclaimerEmergency:
      'यदि परिवार के किसी भी सदस्य को घरघराहट, लगातार खांसी, सीने में जकड़न, सांस फूलना, चक्कर या गर्भावस्था से जुड़ी कोई परेशानी हो, तो तुरंत योग्य डॉक्टर से मिलें या आपातकालीन चिकित्सा सहायता लें।',
    footerSourceNote: 'लाइव वायु गुणवत्ता डेटा Open-Meteo Air Quality API द्वारा उपलब्ध।',
    mobileNavSetup: 'विवरण',
    mobileNavPlan: 'योजना',
    mobileNavAsk: 'पूछें',
  },
};
