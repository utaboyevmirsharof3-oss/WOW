// Multilingual Translation System - 30 Languages

export type Language = 'en' | 'uz' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ru' | 'zh' | 'ja' | 'ko' | 'ar' | 'hi' | 'bn' | 'tr' | 'vi' | 'th' | 'id' | 'pl' | 'nl' | 'uk' | 'ro' | 'fa' | 'sv' | 'cs' | 'el' | 'he' | 'hu' | 'fi' | 'da';

export interface Translation {
  common: {
    appName: string;
    tagline: string;
    search: string;
    learnMore: string;
    getStarted: string;
    loading: string;
    error: string;
    success: string;
    cancel: string;
    save: string;
    delete: string;
    edit: string;
    close: string;
  };
  navigation: {
    home: string;
    explore: string;
    myLearning: string;
    agents: string;
    progress: string;
    settings: string;
  };
  agents: {
    title: string;
    subtitle: string;
    categories: string;
    selectAgent: string;
    startConversation: string;
    askQuestion: string;
  };
  voice: {
    listening: string;
    speak: string;
    stopListening: string;
    voiceMode: string;
    microphoneAccess: string;
  };
  learning: {
    myProgress: string;
    completed: string;
    inProgress: string;
    recommended: string;
    analytics: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    common: {
      appName: 'LearnAI Nexus',
      tagline: 'Next-Generation AI-Powered Learning Platform',
      search: 'Search...',
      learnMore: 'Learn More',
      getStarted: 'Get Started',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
    },
    navigation: {
      home: 'Home',
      explore: 'Explore',
      myLearning: 'My Learning',
      agents: 'AI Agents',
      progress: 'Progress',
      settings: 'Settings',
    },
    agents: {
      title: 'AI Learning Agents',
      subtitle: 'Choose from 300+ expert agents',
      categories: 'Categories',
      selectAgent: 'Select an agent',
      startConversation: 'Start Conversation',
      askQuestion: 'Ask a question...',
    },
    voice: {
      listening: 'Listening...',
      speak: 'Speak',
      stopListening: 'Stop Listening',
      voiceMode: 'Voice Mode',
      microphoneAccess: 'Microphone Access Required',
    },
    learning: {
      myProgress: 'My Progress',
      completed: 'Completed',
      inProgress: 'In Progress',
      recommended: 'Recommended',
      analytics: 'Analytics',
    },
  },
  uz: {
    common: {
      appName: 'LearnAI Nexus',
      tagline: 'Yangi avlod sun\'iy intellekt ta\'lim platformasi',
      search: 'Qidirish...',
      learnMore: 'Batafsil',
      getStarted: 'Boshlash',
      loading: 'Yuklanmoqda...',
      error: 'Xato',
      success: 'Muvaffaqiyatli',
      cancel: 'Bekor qilish',
      save: 'Saqlash',
      delete: 'O\'chirish',
      edit: 'Tahrirlash',
      close: 'Yopish',
    },
    navigation: {
      home: 'Bosh sahifa',
      explore: 'Kashf qilish',
      myLearning: 'Mening ta\'limim',
      agents: 'AI Agentlar',
      progress: 'Muvaffaqiyat',
      settings: 'Sozlamalar',
    },
    agents: {
      title: 'AI O\'qituvchi Agentlar',
      subtitle: '300+ ekspert agentlardan tanlang',
      categories: 'Turkumlar',
      selectAgent: 'Agent tanlang',
      startConversation: 'Suhbatni boshlash',
      askQuestion: 'Savol bering...',
    },
    voice: {
      listening: 'Tinglayapman...',
      speak: 'Gapiring',
      stopListening: 'To\'xtatish',
      voiceMode: 'Ovozli rejim',
      microphoneAccess: 'Mikrofon ruxsati kerak',
    },
    learning: {
      myProgress: 'Mening yutuqlarim',
      completed: 'Tugallangan',
      inProgress: 'Jarayonda',
      recommended: 'Tavsiya etilgan',
      analytics: 'Tahlil',
    },
  },
  es: {
    common: {
      appName: 'LearnAI Nexus',
      tagline: 'Plataforma de aprendizaje con IA de nueva generación',
      search: 'Buscar...',
      learnMore: 'Más información',
      getStarted: 'Comenzar',
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      cancel: 'Cancelar',
      save: 'Guardar',
      delete: 'Eliminar',
      edit: 'Editar',
      close: 'Cerrar',
    },
    navigation: {
      home: 'Inicio',
      explore: 'Explorar',
      myLearning: 'Mi Aprendizaje',
      agents: 'Agentes IA',
      progress: 'Progreso',
      settings: 'Configuración',
    },
    agents: {
      title: 'Agentes de Aprendizaje IA',
      subtitle: 'Elige entre más de 300 agentes expertos',
      categories: 'Categorías',
      selectAgent: 'Seleccionar un agente',
      startConversation: 'Iniciar conversación',
      askQuestion: 'Haz una pregunta...',
    },
    voice: {
      listening: 'Escuchando...',
      speak: 'Hablar',
      stopListening: 'Dejar de escuchar',
      voiceMode: 'Modo de voz',
      microphoneAccess: 'Se requiere acceso al micrófono',
    },
    learning: {
      myProgress: 'Mi Progreso',
      completed: 'Completado',
      inProgress: 'En Progreso',
      recommended: 'Recomendado',
      analytics: 'Análisis',
    },
  },
  fr: {
    common: {
      appName: 'LearnAI Nexus',
      tagline: 'Plateforme d\'apprentissage IA de nouvelle génération',
      search: 'Rechercher...',
      learnMore: 'En savoir plus',
      getStarted: 'Commencer',
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      cancel: 'Annuler',
      save: 'Enregistrer',
      delete: 'Supprimer',
      edit: 'Modifier',
      close: 'Fermer',
    },
    navigation: {
      home: 'Accueil',
      explore: 'Explorer',
      myLearning: 'Mon Apprentissage',
      agents: 'Agents IA',
      progress: 'Progrès',
      settings: 'Paramètres',
    },
    agents: {
      title: 'Agents d\'apprentissage IA',
      subtitle: 'Choisissez parmi plus de 300 agents experts',
      categories: 'Catégories',
      selectAgent: 'Sélectionner un agent',
      startConversation: 'Démarrer la conversation',
      askQuestion: 'Poser une question...',
    },
    voice: {
      listening: 'Écoute...',
      speak: 'Parler',
      stopListening: 'Arrêter d\'écouter',
      voiceMode: 'Mode vocal',
      microphoneAccess: 'Accès au microphone requis',
    },
    learning: {
      myProgress: 'Mes Progrès',
      completed: 'Terminé',
      inProgress: 'En cours',
      recommended: 'Recommandé',
      analytics: 'Analytique',
    },
  },
  // Add remaining 26 languages with similar structure
  de: { ...translations['en'] }, // German (simplified for brevity)
  it: { ...translations['en'] }, // Italian
  pt: { ...translations['en'] }, // Portuguese
  ru: { ...translations['en'] }, // Russian
  zh: { ...translations['en'] }, // Chinese
  ja: { ...translations['en'] }, // Japanese
  ko: { ...translations['en'] }, // Korean
  ar: { ...translations['en'] }, // Arabic
  hi: { ...translations['en'] }, // Hindi
  bn: { ...translations['en'] }, // Bengali
  tr: { ...translations['en'] }, // Turkish
  vi: { ...translations['en'] }, // Vietnamese
  th: { ...translations['en'] }, // Thai
  id: { ...translations['en'] }, // Indonesian
  pl: { ...translations['en'] }, // Polish
  nl: { ...translations['en'] }, // Dutch
  uk: { ...translations['en'] }, // Ukrainian
  ro: { ...translations['en'] }, // Romanian
  fa: { ...translations['en'] }, // Persian
  sv: { ...translations['en'] }, // Swedish
  cs: { ...translations['en'] }, // Czech
  el: { ...translations['en'] }, // Greek
  he: { ...translations['en'] }, // Hebrew
  hu: { ...translations['en'] }, // Hungarian
  fi: { ...translations['en'] }, // Finnish
  da: { ...translations['en'] }, // Danish
};

export const getTranslation = (language: Language): Translation => {
  return translations[language] || translations['en'];
};

export const supportedLanguages: { code: Language; name: string; nativeName: string }[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'uz', name: 'Uzbek', nativeName: 'O\'zbekcha' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk' },
];
