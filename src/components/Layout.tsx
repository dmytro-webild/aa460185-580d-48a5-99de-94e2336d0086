import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Pro Lawns Inc"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get a Free Quote",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Pro Lawns Inc"
          offices={[
            "557 Temple St, Auburn, AL 36830",
            "Serving Auburn & Lee County"
          ]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "About Us",
                  href: "#about"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Weekly Residential Mowing",
                  href: "#services"
                },
                {
                  text: "Commercial Grass Cutting",
                  href: "#services"
                },
                {
                  text: "Bi-Weekly Lawn Edging",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "(334) 821-5296",
                  href: "tel:3348215296"
                },
                {
                  text: "prolawnsinc@ymail.com",
                  href: "mailto:prolawnsinc@ymail.com"
                },
                {
                  text: "Request a Free Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Customer Care",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                }
              ]
            }
          ]}
          copyright="© 2026 Pro Lawns Inc. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/beautiful-green-wheat-fields-ukraine-green-wheat-sprouts-field-close-up-concept-ecology-protection-explore-world-s-beauty_169016-15544.jpg"
          imageAlt="Beautiful green wheat fields in Ukraine. Green wheat sprouts in a field, close-up. Concept ecology protection. Explore t"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}
