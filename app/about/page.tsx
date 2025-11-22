"use client";

import {
  UsersIcon,
  LightBulbIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

const VALUES = [
  {
    icon: LightBulbIcon,
    iconColor: "text-green-600 dark:text-green-300",
    bgColor: "bg-green-100 dark:bg-green-900",
    title: "about.values.innovation.title",
    description: "about.values.innovation.description",
  },
  {
    icon: UsersIcon,
    iconColor: "text-purple-600 dark:text-purple-300",
    bgColor: "bg-purple-100 dark:bg-purple-900",
    title: "about.values.userCentric.title",
    description: "about.values.userCentric.description",
  },
];

type TeamMember = {
  name: string;
  nameShort: string;
  role: string;
  bio: string;
};

export default function AboutPage() {
  const { t } = useTranslation();

  const teamMembers = t("about.team.members", {
    returnObjects: true,
  }) as TeamMember[];

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">{t("about.title")}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          {t("about.subtitle")}
        </p>
      </div>

      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mr-4">
              <CodeBracketIcon className="h-8 w-8 text-blue-600 dark:text-blue-300" />
            </div>
            <h2 className="text-2xl font-semibold">
              {t("about.mission.title")}
            </h2>
          </div>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p>{t("about.mission.content1")}</p>
            <p>{t("about.mission.content2")}</p>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8 mb-12">
        {VALUES.map((value, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8"
          >
            <div className="flex items-center mb-4">
              <div className={`p-2 ${value.bgColor} rounded-lg mr-4`}>
                <value.icon className={`h-6 w-6 ${value.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold">{t(value.title)}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              {t(value.description)}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-8 text-center">
          {t("about.team.title")}
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold text-gray-500 dark:text-gray-400">
                {member.nameShort}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {member.name}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">
                {member.role}
              </p>
              <p className="text-gray-600 dark:text-gray-300">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
