import type { SupportedLanguage } from '@/types';

export interface TranslationDictionary {
  appTagline: string;
  nav: {
    dashboard: string;
    planner: string;
    assistant: string;
    indoor: string;
    routes: string;
    alerts: string;
    sustainable: string;
    simulator: string;
    progress: string;
    community: string;
    learn: string;
    profile: string;
  };
  groups: {
    intelligence: string;
    protection: string;
    action: string;
    settings: string;
  };
  common: {
    liveMode: string;
    demoMode: string;
    refresh: string;
    save: string;
    cancel: string;
    loading: string;
    unavailable: string;
    simulatedBadge: string;
    officialBadge: string;
    modelledBadge: string;
  };
  dashboard: {
    currentAqi: string;
    dominantPollutant: string;
    familyProtection: string;
    todaysAction: string;
    searchPlaceholder: string;
    useMyLocation: string;
    savedLocations: string;
    nearbyStations: string;
    historyTitle: string;
    hotspotMapTitle: string;
  };
  errors: {
    geolocationDenied: string;
    networkFallback: string;
    missingConsent: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    appTagline: "Your Family's Intelligent Clean-Air Companion",
    nav: {
      dashboard: 'Air Intelligence',
      planner: 'Daily Air Plan',
      assistant: 'BreatheWise AI',
      indoor: 'Indoor Air Audit',
      routes: 'Low-Pollution Routes',
      alerts: 'Smart Alerts',
      sustainable: 'Sustainable Choices',
      simulator: 'Impact Simulator',
      progress: 'Impact & Progress',
      community: 'Community Hub',
      learn: 'Learning Centre',
      profile: 'Family Profile',
    },
    groups: {
      intelligence: 'Air & Route Intelligence',
      protection: 'Family & Home Protection',
      action: 'Impact & Community',
      settings: 'Profile & Education',
    },
    common: {
      liveMode: 'Live Data',
      demoMode: 'Demo Mode',
      refresh: 'Refresh',
      save: 'Save',
      cancel: 'Cancel',
      loading: 'Loading...',
      unavailable: 'Data Unavailable',
      simulatedBadge: 'Simulated Demonstration',
      officialBadge: 'Official Station',
      modelledBadge: 'Indicative Model',
    },
    dashboard: {
      currentAqi: 'Current AQI',
      dominantPollutant: 'Dominant Pollutant',
      familyProtection: 'Family Protection Status',
      todaysAction: "Today's Personalized Action",
      searchPlaceholder: 'Search city or locality (e.g. Pune, Indiranagar)...',
      useMyLocation: 'Use My Location',
      savedLocations: 'Saved Locations',
      nearbyStations: 'Nearby Monitoring Stations',
      historyTitle: 'Historical Air Quality Trends',
      hotspotMapTitle: 'Monitoring Station & Hotspot Comparison',
    },
    errors: {
      geolocationDenied: 'Location permission denied. Please search or select a city manually.',
      networkFallback: 'Live provider unavailable. Showing safe fallback state.',
      missingConsent: 'Explicit user consent is required before sharing household context with external AI.',
    },
  },
  hi: {
    appTagline: 'आपके परिवार का बुद्धिमान स्वच्छ-वायु साथी',
    nav: {
      dashboard: 'वायु बुद्धिमत्ता',
      planner: 'दैनिक वायु योजना',
      assistant: 'ब्रीथवाइज़ AI',
      indoor: 'इनडोर वायु ऑडिट',
      routes: 'कम-प्रदूषण मार्ग',
      alerts: 'स्मार्ट अलर्ट',
      sustainable: 'टिकाऊ विकल्प',
      simulator: 'प्रभाव सिम्युलेटर',
      progress: 'प्रगति और प्रभाव',
      community: 'कम्युनिटी हब',
      learn: 'शिक्षण केंद्र',
      profile: 'परिवार प्रोफ़ाइल',
    },
    groups: {
      intelligence: 'वायु और मार्ग बुद्धिमत्ता',
      protection: 'परिवार और घर सुरक्षा',
      action: 'प्रभाव और समुदाय',
      settings: 'प्रोफ़ाइल और शिक्षा',
    },
    common: {
      liveMode: 'लाइव डेटा',
      demoMode: 'डेमो मोड',
      refresh: 'रिफ्रेश',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      loading: 'लोड हो रहा है...',
      unavailable: 'डेटा उपलब्ध नहीं',
      simulatedBadge: 'सिम्युलेटेड डेमो',
      officialBadge: 'आधिकारिक स्टेशन',
      modelledBadge: 'मॉडल अनुमान',
    },
    dashboard: {
      currentAqi: 'वर्तमान AQI',
      dominantPollutant: 'प्रमुख प्रदूषक',
      familyProtection: 'परिवार सुरक्षा स्थिति',
      todaysAction: 'आज की व्यक्तिगत सलाह',
      searchPlaceholder: 'शहर या क्षेत्र खोजें (जैसे पुणे, दिल्ली)...',
      useMyLocation: 'मेरा स्थान उपयोग करें',
      savedLocations: 'सहेजे गए स्थान',
      nearbyStations: 'निकटतम निगरानी स्टेशन',
      historyTitle: 'ऐतिहासिक वायु गुणवत्ता रुझान',
      hotspotMapTitle: 'निगरानी स्टेशन और हॉटस्पॉट तुलना',
    },
    errors: {
      geolocationDenied: 'स्थान अनुमति अस्वीकृत। कृपया शहर मैन्युअल रूप से चुनें।',
      networkFallback: 'लाइव डेटा अनुपलब्ध। सुरक्षित फ़ॉलबैक दिखाया जा रहा है।',
      missingConsent: 'बाहरी AI के साथ पारिवारिक विवरण साझा करने से पहले स्पष्ट सहमति आवश्यक है।',
    },
  },
  te: {
    appTagline: 'మీ కుటుంబం కోసం తెలివైన స్వచ్ఛమైన గాలి సహచరుడు',
    nav: {
      dashboard: 'గాలి నాణ్యత డ్యాష్‌బోర్డ్',
      planner: 'రోజువారీ గాలి ప్రణాళిక',
      assistant: 'BreatheWise AI',
      indoor: 'ఇండోర్ గాలి తనిఖీ',
      routes: 'తక్కువ కాలుష్య మార్గాలు',
      alerts: 'స్మార్ట్ అలర్ట్‌లు',
      sustainable: 'స్థిరమైన ఎంపికలు',
      simulator: 'ప్రభావ సిమ్యులేటర్',
      progress: 'పురోగతి & ప్రభావం',
      community: 'కమ్యూనిటీ హబ్',
      learn: 'అభ్యాస కేంద్రం',
      profile: 'కుటుంబ ప్రొఫైల్',
    },
    groups: {
      intelligence: 'గాలి & మార్గ సమాచారం',
      protection: 'కుటుంబం & ఇంటి రక్షణ',
      action: 'ప్రభావం & సమాజం',
      settings: 'ప్రొఫైల్ & అవగాహన',
    },
    common: {
      liveMode: 'లైవ్ డేటా',
      demoMode: 'డెమో మోడ్',
      refresh: 'రిఫ్రెష్',
      save: 'సేవ్ చేయండి',
      cancel: 'రద్దు చేయండి',
      loading: 'లోడ్ అవుతోంది...',
      unavailable: 'డేటా అందుబాటులో లేదు',
      simulatedBadge: 'డెమో ప్రదర్శన',
      officialBadge: 'అధికారిక స్టేషన్',
      modelledBadge: 'మోడల్ అంచనా',
    },
    dashboard: {
      currentAqi: 'ప్రస్తుత AQI',
      dominantPollutant: 'ప్రధాన కాలుష్య కారకం',
      familyProtection: 'కుటుంబ రక్షణ స్థితి',
      todaysAction: 'ఈ రోజు వ్యక్తిగత సూచన',
      searchPlaceholder: 'నగరం లేదా ప్రాంతాన్ని శోధించండి (ఉదా. హైదరాబాద్)...',
      useMyLocation: 'నా స్థానాన్ని ఉపయోగించండి',
      savedLocations: 'సేవ్ చేసిన స్థానాలు',
      nearbyStations: 'సమీప పర్యవేక్షణ కేంద్రాలు',
      historyTitle: 'గత గాలి నాణ్యత పోకడలు',
      hotspotMapTitle: 'స్టేషన్ & హాట్‌స్పాట్ పోలిక',
    },
    errors: {
      geolocationDenied: 'లొకేషన్ అనుమతి నిరాకరించబడింది. దయచేసి నగరాన్ని ఎంచుకోండి.',
      networkFallback: 'లైవ్ డేటా అందుబాటులో లేదు. సురక్షిత ఫాల్‌బ్యాక్ చూపబడుతోంది.',
      missingConsent: 'బాహ్య AI తో కుటుంబ సమాచారాన్ని పంచుకోవడానికి ముందు మీ అనుమతి అవసరం.',
    },
  },
  kn: {
    appTagline: 'ನಿಮ್ಮ ಕುಟುಂಬದ ಬುದ್ಧಿವಂತ ಶುದ್ಧ ಗಾಳಿ ಸಂಗಾತಿ',
    nav: {
      dashboard: 'ವಾಯು ಗುಣಮಟ್ಟ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      planner: 'ದೈನಂದಿನ ವಾಯು ಯೋಜನೆ',
      assistant: 'BreatheWise AI',
      indoor: 'ಒಳಾಂಗಣ ಗಾಳಿ ತಪಾಸಣೆ',
      routes: 'ಕಡಿಮೆ ಮಾಲಿನ್ಯ ಮಾರ್ಗಗಳು',
      alerts: 'ಸ್ಮಾರ್ಟ್ ಎಚ್ಚರಿಕೆಗಳು',
      sustainable: 'ಸುಸ್ಥಿರ ಆಯ್ಕೆಗಳು',
      simulator: 'ಪರಿಣಾಮ ಸಿಮ್ಯುಲೇಟರ್',
      progress: 'ಪ್ರಗತಿ ಮತ್ತು ಪರಿಣಾಮ',
      community: 'ಸಮುದಾಯ ಕೇಂದ್ರ',
      learn: 'ಕಲಿಕಾ ಕೇಂದ್ರ',
      profile: 'ಕುಟುಂಬ ಪ್ರೊಫೈಲ್',
    },
    groups: {
      intelligence: 'ವಾಯು ಮತ್ತು ಮಾರ್ಗ ಮಾಹಿತಿ',
      protection: 'ಕುಟುಂಬ ಮತ್ತು ಮನೆ ರಕ್ಷಣೆ',
      action: 'ಪರಿಣಾಮ ಮತ್ತು ಸಮುದಾಯ',
      settings: 'ಪ್ರೊಫೈಲ್ ಮತ್ತು ಶಿಕ್ಷಣ',
    },
    common: {
      liveMode: 'ಲೈವ್ ಡೇಟಾ',
      demoMode: 'ಡೆಮೊ ಮೋಡ್',
      refresh: 'ರಿಫ್ರೆಶ್',
      save: 'ಉಳಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
      unavailable: 'ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ',
      simulatedBadge: 'ಡೆಮೊ ಪ್ರದರ್ಶನ',
      officialBadge: 'ಅಧಿಕೃತ ಕೇಂದ್ರ',
      modelledBadge: 'ಮಾದರಿ ಅಂದಾಜು',
    },
    dashboard: {
      currentAqi: 'ಪ್ರಸ್ತುತ AQI',
      dominantPollutant: 'ಪ್ರಮುಖ ಮಾಲಿನ್ಯಕಾರಕ',
      familyProtection: 'ಕುಟುಂಬ ರಕ್ಷಣಾ ಸ್ಥಿತಿ',
      todaysAction: 'ಇಂದಿನ ವೈಯಕ್ತಿಕ ಸಲಹೆ',
      searchPlaceholder: 'ನಗರ ಅಥವಾ ಪ್ರದೇಶವನ್ನು ಹುಡುಕಿ (ಉದಾ. ಬೆಂಗಳೂರು)...',
      useMyLocation: 'ನನ್ನ ಸ್ಥಳವನ್ನು ಬಳಸಿ',
      savedLocations: 'ಉಳಿಸಿದ ಸ್ಥಳಗಳು',
      nearbyStations: 'ಹತ್ತಿರದ ಮಾನಿಟರಿಂಗ್ ಕೇಂದ್ರಗಳು',
      historyTitle: 'ಹಿಂದಿನ ವಾಯು ಗುಣಮಟ್ಟದ ಪ್ರವೃತ್ತಿಗಳು',
      hotspotMapTitle: 'ಕೇಂದ್ರ ಮತ್ತು ಹಾಟ್‌ಸ್ಪಾಟ್ ಹೋಲಿಕೆ',
    },
    errors: {
      geolocationDenied: 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      networkFallback: 'ಲೈವ್ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ. ಸುರಕ್ಷಿತ ಫಾಲ್‌ಬ್ಯಾಕ್ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      missingConsent: 'ಬಾಹ್ಯ AI ನೊಂದಿಗೆ ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ಒಪ್ಪಿಗೆ ಅಗತ್ಯವಿದೆ.',
    },
  },
};

export function getTranslations(lang: SupportedLanguage = 'en'): TranslationDictionary {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
