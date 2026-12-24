import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: 'hamroRentals',
      nav: {
        home: 'Home', vehicles: 'Vehicles', howItWorks: 'How it works',
        login: 'Login', register: 'Sign up', dashboard: 'Dashboard',
        becomeOwner: 'Become an owner', logout: 'Logout',
      },
      hero: {
        eyebrow: "Nepal's modern rental platform",
        title: 'Your Ride. Your Route. Your Nepal.',
        subtitle: 'Rent motorcycles, scooters and bicycles near you — transparent NPR pricing, verified owners, easy pickup.',
        browse: 'Browse vehicles', becomeOwner: 'List your vehicle',
      },
      search: {
        location: 'Location', pickLocation: 'Pick a city or area',
        from: 'From', to: 'To', category: 'Category', search: 'Search',
        allCategories: 'All categories',
      },
      sections: {
        featured: 'Featured vehicles', featuredSub: 'Hand-picked rides near you',
        locations: 'Popular pickup locations',
        how: 'How it works', why: 'Why hamroRentals', testimonials: 'Riders love us', faq: 'FAQ',
      },
      cta: { title: 'Ready to ride?', subtitle: 'Find a ride in minutes.', button: 'Find vehicles' },
      footer: {
        tagline: 'Nepal-built rental marketplace.',
        rights: 'All rights reserved.',
        explore: 'Explore', company: 'Company', support: 'Support',
      },
      common: { loading: 'Loading…', npr: 'NPR', perDay: '/day', viewAll: 'View all', from: 'from' },
    },
  },
  ne: {
    translation: {
      brand: 'हाम्रोRentals',
      nav: {
        home: 'गृहपृष्ठ', vehicles: 'सवारी', howItWorks: 'कसरी काम गर्छ',
        login: 'लगइन', register: 'दर्ता', dashboard: 'ड्यासबोर्ड',
        becomeOwner: 'साहु बन्नुहोस्', logout: 'लगआउट',
      },
      hero: {
        eyebrow: 'नेपालको आधुनिक भाडा प्लेटफर्म',
        title: 'तपाईंको सवारी। तपाईंको मार्ग। तपाईंको नेपाल।',
        subtitle: 'नजिकैबाट मोटरसाइकल, स्कुटर र साइकल भाडामा लिनुहोस् — पारदर्शी मूल्य, प्रमाणित साहु, सजिलो पिकअप।',
        browse: 'सवारी हेर्नुहोस्', becomeOwner: 'सवारी सूचीबद्ध गर्नुहोस्',
      },
      search: {
        location: 'स्थान', pickLocation: 'शहर वा क्षेत्र छान्नुहोस्',
        from: 'देखि', to: 'सम्म', category: 'वर्ग', search: 'खोज्नुहोस्',
        allCategories: 'सबै वर्ग',
      },
      sections: {
        featured: 'विशेष सवारीहरू', featuredSub: 'तपाईं नजिकका छानिएका सवारी',
        locations: 'लोकप्रिय पिकअप स्थानहरू',
        how: 'कसरी काम गर्छ', why: 'किन हाम्रोRentals', testimonials: 'ग्राहकहरूको अनुभव', faq: 'प्रश्नोत्तर',
      },
      cta: { title: 'यात्राको लागि तयार?', subtitle: 'मिनेटमा सवारी भेट्टाउनुहोस्।', button: 'सवारी खोज्नुहोस्' },
      footer: {
        tagline: 'नेपालमा बनेको भाडा मार्केटप्लेस।',
        rights: 'सर्वाधिकार सुरक्षित।',
        explore: 'अन्वेषण', company: 'कम्पनी', support: 'सहयोग',
      },
      common: { loading: 'लोड हुँदै…', npr: 'रु.', perDay: '/दिन', viewAll: 'सबै हेर्नुहोस्', from: 'देखि' },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('hr_lang') || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLanguage(lang) {
  localStorage.setItem('hr_lang', lang);
  i18n.changeLanguage(lang);
  document.documentElement.lang = lang;
}

export default i18n;