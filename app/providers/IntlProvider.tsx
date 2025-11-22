"use client";

import i18n from "@/i18n/i18n";
import { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";

export const IntlProvider = ({
  children,
  locale = "en",
}: {
  children: ReactNode;
  locale: string;
}) => {
  useEffect(() => {
    const languageToUse = localStorage.getItem("i18nextLng") || locale;
    if (i18n.language !== languageToUse) {
      i18n.changeLanguage(languageToUse);
    }
    document.documentElement.lang = languageToUse;
  }, [locale]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};
