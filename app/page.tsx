"use client";

import {
  BoltIcon,
  LockClosedIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

const FEATURES = [
  {
    id: 1,
    icon: BoltIcon,
    iconColor: "text-blue-600 dark:text-blue-300",
    bgColor: "bg-blue-100 dark:bg-blue-900",
    title: "translation:home.features.fast.title",
    description: "translation:home.features.fast.description",
  },
  {
    id: 2,
    icon: LockClosedIcon,
    iconColor: "text-green-600 dark:text-green-300",
    bgColor: "bg-green-100 dark:bg-green-900",
    title: "translation:home.features.secure.title",
    description: "translation:home.features.secure.description",
  },
  {
    id: 3,
    icon: PencilSquareIcon,
    iconColor: "text-purple-600 dark:text-purple-300",
    bgColor: "bg-purple-100 dark:bg-purple-900",
    title: "translation:home.features.customizable.title",
    description: "translation:home.features.customizable.description",
  },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">{t("home.title")}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((feature) => (
          <div
            key={feature.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div
              className={`w-12 h-12 ${feature.bgColor} rounded-full flex items-center justify-center mb-4`}
            >
              <feature.icon
                className={`h-6 w-6 ${feature.iconColor}`}
                width={24}
                height={24}
              />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
              {t(feature.title)}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {t(feature.description)}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
