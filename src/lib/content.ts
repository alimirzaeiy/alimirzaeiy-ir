export const siteData = {
  title: "Ali Mirzaei",
  description: "SRE and DevOps Engineer",
  email: "mirzaeim.al@gmail.com",
  url: "https://alimirzaeiy.ir",
  socialLinks: [
    {
      title: "Email",
      href: "mailto:mirzaeim.al@gmail.com",
    },
    {
      title: "GitHub",
      href: "https://github.com/alimirzaeiy",
    },
    {
      title: "LinkedIn",
      href: "https://linkedin.com/in/ali-mirzaei-45a32679",
    },
  ],
}

/**
 * canonicalUrl returns an absolute URL to a resource given a path and domain.
 * It trims any query parameters and removes the trailing slash.
 */
export function canonicalUrl(domain: string, path: string) {
  const u = new URL(path, domain)
  u.protocol = "https"
  u.hash = ""
  u.search = ""
  return u.toString().replace(/\/$/, "")
}
