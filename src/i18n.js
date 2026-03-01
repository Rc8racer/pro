import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ta from "./locales/ta.json";
import ja from "./locales/ja.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ta: { translation: ta },
      ja: { translation: ja }
    },
    // lng: "en", 
    fallbackLng: "en",
    lng: localStorage.getItem("app_language") || "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
