import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";
import { LanguageProvider } from "@/utils/language";
import { useLanguage } from "@/utils/i18n";

const LOGO_URL =
  "https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/326ffb10-7bad-4169-bbe2-8dadf4f2282b.jpg";

function LayoutShell() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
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
            { name: t.nav.home, href: "#home" },
            { name: t.nav.services, href: "#services" },
            { name: t.nav.industries, href: "#industries" },
            { name: t.nav.work, href: "#work" },
            { name: t.nav.about, href: "#about" },
            { name: t.nav.contact, href: "#contact" },
          ]}
          primaryButton={{ text: t.nav.cta, href: "#contact" }}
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
                { text: t.nav.home, href: "#home" },
                { text: t.nav.services, href: "#services" },
                { text: t.nav.industries, href: "#industries" },
                { text: t.nav.work, href: "#work" },
                { text: t.nav.about, href: "#about" },
                { text: t.nav.contact, href: "#contact" },
              ],
            },
            {
              title: t.footer.servicesTitle,
              links: t.services.items.map((service) => ({
                text: service.title,
                href: "#services",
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
              { text: "LinkedIn", href: "#contact" },
              { text: "X", href: "#contact" },
              { text: "GitHub", href: "#contact" },
            ],
          }}
          legal={t.footer.legal}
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
