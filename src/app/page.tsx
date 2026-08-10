"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import ErrorBoundary from "src/components/error-boundary"
import Squiggle from "src/components/squiggle"
import { siteData } from "src/lib/content"

const LazyVisual = dynamic(() => import("src/components/heat-distortion"))

type Locale = "en" | "fa"

type Role = {
  name: string
  nameFa: string
  period: string
  periodFa: string
}

const roles: Role[] = [
  {
    name: "Iranicard",
    nameFa: "ایرانیکارت",
    period: "2026 – Present",
    periodFa: "۱۴۰۵ – اکنون",
  },
  {
    name: "ZarinPal",
    nameFa: "زرین پال",
    period: "2024 – 2026",
    periodFa: "۱۴۰۳ – ۱۴۰۵",
  },
  {
    name: "Mohaymen ICT",
    nameFa: "مهیمن",
    period: "2022 – 2024",
    periodFa: "۱۴۰۱ – ۱۴۰۳",
  },
]

const translations = {
  en: {
    description:
      "DevOps and SRE Engineer with 4+ years of experience designing, automating, and operating Kubernetes-based production environments, CI/CD platforms, and cloud infrastructure.",
    cv: "CV",
    projects: "Recent projects",
    interests: "Recent interests",
    interestsText:
      "Secret management, observability, cloud-native technologies, distributed systems, and developer experience.",
    download: "Download",
    fullCv: "My full CV",
    fullCvUrl: "https://flowcv.com/resume/bnt1j7n98emo",
    and: "and",
    social: { Email: "Email", GitHub: "GitHub", LinkedIn: "LinkedIn" },
    switchLanguage: "تغییر زبان به فارسی",
  },
  fa: {
    description:
      "مهندس دواپس با ۴ سال سابقه در طراحی زیرساخت ابری، استقرار خودکار، مدیریت امن اطلاعات حساس و پایداری سرویس‌های حیاتی مالی.",
    cv: "سابقه کاری",
    projects: "پروژه‌های اخیر",
    interests: "علایق اخیر",
    interestsText:
      "مدیریت سکرت‌ها، دسترس‌پذیری بالا، تکنولوژی های cloud-native، سیستم های توزیع شده، چند دیتاسنتری",
    download: "دانلود",
    fullCv: "رزومهٔ کامل من",
    fullCvUrl:
      "https://cvbuilder.me/Resume/fa/02427eed-824b-4c3f-95ba-2e42e25c9f34?template=Template8",
    and: "و",
    social: { Email: "ایمیل", GitHub: "گیت‌هاب", LinkedIn: "لینکدین" },
    switchLanguage: "Switch language to English",
  },
} as const

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("en")
  const isPersian = locale === "fa"
  const text = translations[locale]

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("locale")
    if (savedLocale === "fa") setLocale("fa")
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = isPersian ? "rtl" : "ltr"
    window.localStorage.setItem("locale", locale)
  }, [isPersian, locale])

  return (
    <main
      className="page-home relative z-10 flex min-h-screen items-stretch overflow-x-hidden"
      dir={isPersian ? "rtl" : "ltr"}
      lang={locale}
    >
      <style
        dangerouslySetInnerHTML={{ __html: "html{background-color:#141414;}" }}
      />
      <div className="relative z-20 p-4 sm:p-16">
        <section className="max-w-[30rem]">
          <header className="mb-20 flex items-center justify-between sm:mb-32">
            <Squiggle />
            <button
              type="button"
              className="text-xs opacity-75 transition-opacity hover:opacity-100"
              onClick={() => setLocale(isPersian ? "en" : "fa")}
              aria-label={text.switchLanguage}
            >
              {isPersian ? "EN" : "FA"}
            </button>
          </header>
          <div className="mb-12">
            <h1
              className={isPersian ? "mb-[5px] text-xl font-normal" : "mb-1"}
            >
              {isPersian ? "علی میرزائی" : siteData.title}
            </h1>
            <ul className="flex gap-2 text-xs opacity-75">
              {siteData.socialLinks.map((link) => (
                <li key={link.href}>
                  <ExternalLink
                    href={link.href}
                    title={text.social[link.title as keyof typeof text.social]}
                  />
                </li>
              ))}
            </ul>
          </div>
          <div className="mb-12 text-balance">
            <p>{text.description}</p>
          </div>
          <div className="mb-6">
            <h2 className="mb-3 text-pink">{text.cv}</h2>
            <ul>
              {roles.map((role) => (
                <li className="relative flex" key={role.name}>
                  <span
                    className={`me-4 inline-block w-36 ${
                      isPersian ? "tracking-tight" : "tabular-nums"
                    }`}
                  >
                    {isPersian ? role.periodFa : role.period}
                  </span>
                  <span className="inline-block w-32">
                    {isPersian ? role.nameFa : role.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Section title={text.projects}>
            <ExternalLink title={isPersian ? "ایرانیکارت" : "Iranicard"} href="https://www.iranicard.ir/" />
            {isPersian ? "،" : ","}{" "}
            <ExternalLink title={isPersian ? "ایران اکسچنج" : "IranExchange"} href="https://iranexchange.com/" />
            {isPersian ? "،" : ","}{" "}
            <ExternalLink title={isPersian ? "پته" : "Pateh"} href="https://www.pateh.com/" />
            {isPersian ? "،" : ","}{" "}
            <ExternalLink title={isPersian ? "شپا" : "Shepa"} href="https://shepa.com/" /> {isPersian ? "" : ","}{" "}
            {text.and}{" "}
            <ExternalLink title={isPersian ? "زرین بیت" : "ZarinBit"} href="https://www.zarinbit.com/" />.
          </Section>
          <Section title={text.interests}>{text.interestsText}</Section>
          <footer className="text-xs opacity-75">
            <p>
              {text.download}{" "}
              <ExternalLink title={text.fullCv} href={text.fullCvUrl} />.
            </p>
            <p className="mt-2">
              <a href="mailto:info@alimirzaeiy.ir">info@alimirzaeiy.ir</a>
            </p>
          </footer>
        </section>
      </div>
      <div
        className={`pointer-events-none absolute bottom-0 top-0 h-full w-2/3 select-none ${
          isPersian ? "left-0 -scale-x-100" : "right-0"
        }`}
        aria-hidden="true"
      >
        <ErrorBoundary fallback={null}>
          <LazyVisual />
        </ErrorBoundary>
      </div>
    </main>
  )
}

function Section(props: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h2 className="mb-3 text-pink">{props.title}</h2>
      <p>{props.children}</p>
    </div>
  )
}

function ExternalLink(props: { title: string; href: string }) {
  return (
    <a href={props.href} target="_blank" rel="noopener noreferrer">
      {props.title}
    </a>
  )
}
