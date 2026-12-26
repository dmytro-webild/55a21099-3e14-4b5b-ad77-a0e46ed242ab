import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";
import { LanguageProvider } from "@/utils/language";
import { useLanguage } from "@/utils/i18n";
import { SERVICES_PAGE_CONTENT } from "@/utils/servicesContent";

const LOGO_URL =
  "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/326ffb10-7bad-4169-bbe2-8dadf4f2282b.jpg";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let frame = 0;
      const attempt = () => {
        const el = document.getElementById(id);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: 0 });
          } else {
            el.scrollIntoView({ behavior: "smooth" });
          }
          return;
        }
        frame += 1;
        if (frame < 10) {
          requestAnimationFrame(attempt);
        }
      };
      requestAnimationFrame(attempt);
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash, lenis]);

  return null;
}

function LayoutShell() {
  const { lang, setLang, t } = useLanguage();
  const { pathname } = useLocation();
  const servicesContent = SERVICES_PAGE_CONTENT[lang];
  const contactHref = pathname === "/" || pathname === "/services" ? "#contact" : "/#contact";

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />

      <div data-webild-section="navbar">
        <NavbarDrift
          brand="Joaura"
          logoSrc={LOGO_URL}
          lang={lang}
          onLangChange={setLang}
          menuOpenLabel={t.nav.menuOpen}
          menuCloseLabel={t.nav.menuClose}
          langLabel={t.nav.langLabel}
          navItems={[
            { name: t.nav.home, href: "/" },
            { name: t.nav.services, href: "/services" },
            { name: t.nav.industries, href: "/#industries" },
            { name: t.nav.work, href: "/#work" },
            { name: t.nav.about, href: "/#about" },
            { name: t.nav.contact, href: contactHref },
          ]}
          primaryButton={{ text: t.nav.cta, href: contactHref }}
        />
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      <div data-webild-section="footer">
        <FooterDrift
          brand="JOAURA"
          logoSrc={LOGO_URL}
          note={t.footer.note}
          columns={[
            {
              title: t.footer.navTitle,
              links: [
                { text: t.nav.home, href: "/" },
                { text: t.nav.services, href: "/services" },
                { text: t.nav.industries, href: "/#industries" },
                { text: t.nav.work, href: "/#work" },
                { text: t.nav.about, href: "/#about" },
                { text: t.nav.contact, href: contactHref },
              ],
            },
            {
              title: t.footer.servicesTitle,
              links: servicesContent.services.map((service) => ({
                text: service.title,
                href: `/services#${service.id}`,
              })),
            },
          ]}
          contactColumn={{
            title: t.footer.contactTitle,
            emailPlaceholder: t.footer.emailPlaceholder,
            phonePlaceholder: t.footer.phonePlaceholder,
            montreal: t.footer.montreal,
            toronto: t.footer.toronto,
            socialLabel: t.footer.socialLabel,
            socials: [
              { text: "LinkedIn", href: contactHref },
              { text: "X", href: contactHref },
              { text: "GitHub", href: contactHref },
            ],
          }}
          legal={t.footer.legal.map((item) => ({ ...item, href: contactHref }))}
          copyright={t.footer.copyright}
        />
      </div>
    </div>
  );
}

export default function Layout() {
  return (
    <LanguageProvider>
      <LayoutShell />
    </LanguageProvider>
  );
}
