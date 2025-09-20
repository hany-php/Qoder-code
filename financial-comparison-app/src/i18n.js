import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Financial Comparison": "Financial Comparison",
      "Enter Financial Details": "Enter Financial Details",
      "Amount to Invest or Borrow": "Amount to Invest or Borrow",
      "Calculate": "Calculate",
      "Comparison Results": "Comparison Results",
      "AAIB CD Investment": "AAIB CD Investment",
      "Total Return": "Total Return",
      "Arab Bank Loan": "Arab Bank Loan",
      "Total Cost": "Total Cost",
      "Net Financial Impact": "Net Financial Impact",
      "Gain": "Gain",
      "Loss": "Loss",
      "Financial Growth/Debt Over Time": "Financial Growth/Debt Over Time",
      "investment": "Investment",
      "loan": "Loan",
      "year": "Year",
      "Recommendations": "Recommendations",
      "CD Type": "CD Type",
      "Fixed Rate (3 Years)": "Fixed Rate (3 Years)",
      "Fixed Rate (5 Years)": "Fixed Rate (5 Years)",
      "Variable Rate (1 Year)": "Variable Rate (1 Year)",
      "Loan Type": "Loan Type",
      "Personal Loan": "Personal Loan",
      "Auto Loan": "Auto Loan",
      "Mortgage": "Mortgage",
      "Loan Term (Years)": "Loan Term (Years)",
    }
  },
  ar: {
    translation: {
      "Financial Comparison": "مقارنة مالية",
      "Enter Financial Details": "أدخل التفاصيل المالية",
      "Amount to Invest or Borrow": "المبلغ المراد استثماره أو اقتراضه",
      "Calculate": "احسب",
      "Comparison Results": "نتائج المقارنة",
      "AAIB CD Investment": "استثمار شهادات البنك العربي الأفريقي الدولي",
      "Total Return": "إجمالي العائد",
      "Arab Bank Loan": "قرض البنك العربي",
      "Total Cost": "التكلفة الإجمالية",
      "Net Financial Impact": "صافي الأثر المالي",
      "Gain": "ربح",
      "Loss": "خسارة",
      "Financial Growth/Debt Over Time": "النمو المالي / الدين مع مرور الوقت",
      "investment": "استثمار",
      "loan": "قرض",
      "year": "سنة",
      "Recommendations": "توصيات",
      "CD Type": "نوع شهادة الإيداع",
      "Fixed Rate (3 Years)": "سعر ثابت (3 سنوات)",
      "Fixed Rate (5 Years)": "سعر ثابت (5 سنوات)",
      "Variable Rate (1 Year)": "سعر متغير (1 سنة)",
      "Loan Type": "نوع القرض",
      "Personal Loan": "قرض شخصي",
      "Auto Loan": "قرض سيارة",
      "Mortgage": "رهن عقاري",
      "Loan Term (Years)": "مدة القرض (سنوات)",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    keySeparator: false, // we do not use keys in form messages.welcome
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

  export default i18n;
