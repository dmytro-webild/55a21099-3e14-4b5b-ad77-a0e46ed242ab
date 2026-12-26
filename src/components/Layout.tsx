import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Joaura"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Expertise",
              href: "#about"
            },
            {
              name: "Pricing",
              href: "#pricing"
            }
          ]}
          primaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/326ffb10-7bad-4169-bbe2-8dadf4f2282b.jpg"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="JOAURA"
          note="Digital experiences and intelligent technology solutions for growing businesses in Montréal and Toronto."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "Client Stories",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Offices",
              links: [
                {
                  text: "Montréal, QC",
                  href: "#contact"
                },
                {
                  text: "Toronto, ON",
                  href: "#contact"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Joaura. All rights reserved."
          logoSrc="https://storage.googleapis.com/webild/users/user_3NosEXHUths7VHk9ulSCHsGiE5H/site/326ffb10-7bad-4169-bbe2-8dadf4f2282b.jpg"
        />
      </footer>
    </div>
  );
}
