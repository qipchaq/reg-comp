"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  handleLogout: () => void;
  navItems: { href: string; label: string }[];
};

export const MobileHeader: FC<Props> = ({ handleLogout, navItems }) => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 absolute left-0 right-0">
      <div className="pt-2 pb-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                isActive
                  ? "bg-blue-50 border-blue-500 text-blue-700 dark:bg-gray-700 dark:text-white"
                  : "border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className="pt-4 pb-3 border-t border-gray-200 dark:border-gray-700">
        {!isAuthenticated ? (
          <div className="px-4">
            <Link
              href="/login"
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              {t("nav.login")}
            </Link>
          </div>
        ) : (
          <div className="px-4 space-y-3">
            <div className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200">
              <span className="truncate">{user?.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
            >
              {t("nav.logout")}
            </button>
          </div>
        )}
        <div className="px-4 py-3">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
};
