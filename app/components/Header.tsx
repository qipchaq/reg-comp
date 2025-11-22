"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileHeader } from "./MobileHeader";
import { useAuth } from "../hooks/useAuth";
import { Loader } from "./Loader";

export const Header = () => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { isAuthenticated, logout, user, isLoading } = useAuth();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("nav.home") },
    ...(isAuthenticated ? [{ href: "/about", label: t("nav.about") }] : []),
  ];

  const handleLogout = () => {
    logout();
    router.push("/");
    window.location.reload();
  };

  return (
    <header className="relative bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="shrink-0 flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white focus:outline-none cursor-pointer"
              >
                {isMenuOpen ? (
                  <XMarkIcon
                    className={`${isMenuOpen ? "block" : "hidden"} h-6 w-6`}
                  />
                ) : (
                  <Bars3Icon
                    className={`${isMenuOpen ? "hidden" : "block"} h-6 w-6`}
                  />
                )}
              </button>
            </div>
            <div className="shrink-0 flex items-center ml-4 md:ml-0">
              <Link
                href="/"
                className="text-xl font-bold text-gray-900 dark:text-white hover:opacity-80 transition-opacity"
              >
                {t("app.name")}
              </Link>
            </div>
            <nav className="hidden md:ml-6 md:flex md:space-x-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      isActive
                        ? "border-blue-500 text-gray-900 dark:text-white"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isLoading ? (
              <Loader />
            ) : !isAuthenticated ? (
              <Link
                href="/login"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white text-sm font-medium"
              >
                {t("nav.login")}
              </Link>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {user?.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white text-sm font-medium"
                >
                  {t("nav.logout")}
                </button>
              </div>
            )}
            <LanguageSwitcher />
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <MobileHeader handleLogout={handleLogout} navItems={navItems} />
      )}
    </header>
  );
};
