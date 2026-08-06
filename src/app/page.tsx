import { allBlogPosts } from "content-collections"
import dynamic from "next/dynamic"
import Link from "next/link"
import { Fragment, Suspense } from "react"
import ErrorBoundary from "src/components/error-boundary"
import Icon from "src/components/icon"
import Squiggle from "src/components/squiggle"
import { siteData } from "src/lib/content"
import { formatDateFull } from "src/lib/format"

const LazyVisual = dynamic(() => import("src/components/heat-distortion"))

type Role = {
  name: string
  href?: string
  period: string
}

const roles: Role[] = [
  {
    name: "Iranicard",
    period: "2026 – Present",
  },
  {
    name: "ZarinPal",
    period: "2024 – 2026",
  },
  {
    name: "Mohaymen ICT",
    period: "2022 – 2024",
  },
]

export default async function HomePage() {
  const buildDate = formatDateFull(new Date())

  return (
    <div className="page-home relative z-10 flex items-stretch overflow-x-hidden">
      <style
        dangerouslySetInnerHTML={{ __html: `html{background-color:#141414;}` }}
      />
      <div className="relative z-20 p-4 sm:p-16">
        <section className="max-w-[30rem]">
          <header className="mb-20 sm:mb-32">
            <Squiggle />
          </header>
          <div className="mb-12">
            <h1 className="mb-1">{siteData.title}</h1>
            <ul className="flex space-x-2 text-xs opacity-75">
              {siteData.socialLinks.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} title={link.title} />
                </li>
              ))}
            </ul>
          </div>
          <div className="mb-12 text-balance">
            <p>
              DevOps and SRE Engineer with 4+ years of experience designing,
              automating, and operating Kubernetes-based production
              environments, CI/CD platforms, and cloud infrastructure.
            </p>
          </div>
          <div className="mb-6">
            <h2 className="mb-3 text-pink">CV</h2>
            <ul>
              {roles.map((role) => (
                <li className="relative flex" key={role.name}>
                  <span className="mr-4 inline-block w-36 tabular-nums">
                    {role.period}
                  </span>
                  {role.href ? (
                    <a
                      href={role.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="inline-block w-32">{role.name}</span>
                      {role.href && (
                        <span className="relative inline-block -rotate-45 select-none">
                          <Icon name="arrow-right" width={14} height={14} />
                        </span>
                      )}
                    </a>
                  ) : (
                    <span className="inline-block w-32">{role.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <Section title="Recent projects">
            <ExternalLink title="Iranicard" href="https://www.iranicard.ir/" />,{" "},
            <ExternalLink title="IranExchange" href="https://iranexchange.com/" />,{" "}
            <ExternalLink title="Pateh" href="https://www.pateh.com/" />,{" "}
            <ExternalLink title="Shepa" href="https://shepa.com/" />, and{" "}            
            <ExternalLink title="ZarinBit" href="https://www.zarinbit.com/" />.
          </Section>
          <Section title="Recent interests">
            Secret management, observability, cloud-native technologies, distributed systems,
            and developer experience.
          </Section>
          <footer className="text-xs opacity-75">
            <p>
              Last updated {buildDate}. Past versions available{" "}
              <ExternalLink
                title="on GitHub"
                href="https://github.com/rosszurowski/rosszurowski.com/releases"
              />
              .
            </p>
          </footer>
        </section>
      </div>
      <Suspense>
        <div className="pointer-events-none absolute bottom-0 right-0 top-0 h-full w-2/3 select-none">
          <ErrorBoundary fallback={null}>
            <LazyVisual />
          </ErrorBoundary>
        </div>
      </Suspense>
    </div>
  )
}

function Section(props: { title: string; children: React.ReactNode }) {
  const { title, children } = props
  return (
    <div className="mb-6">
      <h2 className="mb-3 text-pink">{title}</h2>
      <p>{children}</p>
    </div>
  )
}

function ExternalLink(props: { title: string; href: string }) {
  return (
    <a href={props.href} target="_blank">
      {props.title}
    </a>
  )
}
