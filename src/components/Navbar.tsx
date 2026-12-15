"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  MapPin,
  ArrowRight,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildWhatsAppHref, SITE_INFO, type ServiceSlug } from "@/data/siteData";
import { getLocalizedSiteData } from "@/data/siteDataEs";
import { getUiStrings } from "@/data/uiStrings";
import { useLanguage } from "@/context/LanguageContext";
import { BrandLogo } from "@/components/BrandLogo";

const SCROLL_SPY_SECTIONS: ReadonlyArray<{
  id: string;
  routeHref: string;
  anchorHref: string;
}> = [
  { id: "home", routeHref: "/", anchorHref: "/" },
  { id: "services", routeHref: "/services", anchorHref: "/#services" },
  { id: "projects", routeHref: "/projects", anchorHref: "/#projects" },
  { id: "about", routeHref: "/about", anchorHref: "/#about" },
  { id: "process", routeHref: "/process", anchorHref: "/#process" },
  {
    id: "service-areas",
    routeHref: "/service-areas",
    anchorHref: "/#service-areas",
  },
  { id: "contact", routeHref: "/contact", anchorHref: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const ui = getUiStrings(language);
  const { services } = getLocalizedSiteData(language);

  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [spySectionId, setSpySectionId] = useState<string>("home");
  const headerRef = useRef<HTMLElement>(null);

  const mobileOpen = mobileOpenPath === pathname;

  const navLinks = [
    {
      id: "home",
      routeHref: "/",
      anchorHref: "/",
      label: ui.nav.home,
    },
    {
      id: "services",
      routeHref: "/services",
      anchorHref: "/#services",
      label: ui.nav.services,
      hasDropdown: true,
    },
    {
      id: "projects",
      routeHref: "/projects",
      anchorHref: "/#projects",
      label: ui.nav.projects,
    },
    {
      id: "about",
      routeHref: "/about",
      anchorHref: "/#about",
      label: ui.nav.about,
    },
    {
      id: "process",
      routeHref: "/process",
      anchorHref: "/#process",
      label: ui.nav.process,
    },
    {
      id: "service-areas",
      routeHref: "/service-areas",
      anchorHref: "/#service-areas",
      label: ui.nav.serviceAreas,
    },
    {
      id: "contact",
      routeHref: "/contact",
      anchorHref: "/#contact",
      label: ui.nav.contact,
    },
  ] as const;

  const closeNavigation = useCallback(() => {
    setMobileOpenPath(null);
    setServicesOpen(false);
  }, []);

  const handleAnchorClick = useCallback(
    (
      event: React.MouseEvent<HTMLAnchorElement>,
      sectionId: string,
      serviceSlug?: ServiceSlug
    ) => {
      closeNavigation();

      if (pathname !== "/") {
        return;
      }

      event.preventDefault();
      setSpySectionId(sectionId);

      if (serviceSlug) {
        window.dispatchEvent(
          new CustomEvent("sbr-select-service", { detail: serviceSlug })
        );
      }

      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "/");
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    },
    [closeNavigation, pathname]
  );

  // Deterministic getBoundingClientRect() scroll-spy synced to sticky header offset
  useEffect(() => {
    if (pathname !== "/") return;

    let cachedElements = SCROLL_SPY_SECTIONS.map((item) => ({
      ...item,
      el: document.getElementById(item.id),
    })).filter(
      (
        item
      ): item is {
        id: string;
        routeHref: string;
        anchorHref: string;
        el: HTMLElement;
      } => item.el !== null
    );

    let cachedHeaderHeight = headerRef.current?.offsetHeight ?? 112;

    const computeActiveSection = () => {
      if (cachedElements.length === 0) {
        cachedElements = SCROLL_SPY_SECTIONS.map((item) => ({
          ...item,
          el: document.getElementById(item.id),
        })).filter(
          (
            item
          ): item is {
            id: string;
            routeHref: string;
            anchorHref: string;
            el: HTMLElement;
          } => item.el !== null
        );
      }
      if (cachedElements.length === 0) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (scrollY <= 48) {
        setSpySectionId((prev) => (prev === "home" ? prev : "home"));
        return;
      }

      if (scrollY + viewportHeight >= document.documentElement.scrollHeight - 28) {
        setSpySectionId((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      const activationY =
        cachedHeaderHeight + Math.min(130, Math.round(viewportHeight * 0.2));

      let activeId = cachedElements[0].id;
      for (const item of cachedElements) {
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= activationY && rect.bottom > activationY) {
          activeId = item.id;
          break;
        }
        if (rect.top <= activationY) {
          activeId = item.id;
        }
      }

      setSpySectionId((prev) => (prev === activeId ? prev : activeId));
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveSection();
      });
    };

    const onResize = () => {
      cachedHeaderHeight = headerRef.current?.offsetHeight ?? 112;
      onScroll();
    };

    computeActiveSection();
    const settleTimer = window.setTimeout(() => {
      cachedHeaderHeight = headerRef.current?.offsetHeight ?? 112;
      computeActiveSection();
    }, 120);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", computeActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("hashchange", computeActiveSection);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", computeActiveSection);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", computeActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setMobileOpenPath(null);
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpenPath(null);
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const next = window.scrollY > 8;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (sectionId: string, routeHref: string) => {
    if (pathname === "/") {
      return spySectionId === sectionId;
    }
    if (routeHref === "/") return pathname === "/";
    return pathname === routeHref || pathname.startsWith(`${routeHref}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full border-b border-border-warm transition-[background-color,box-shadow] duration-200 ${
        isScrolled
          ? "bg-surface/[0.98] shadow-md"
          : "bg-surface shadow-none"
      }`}
    >
      {/* Top Credential & Contact Strip */}
      <div className="border-b border-[#B89B67]/45 bg-navy text-on-dark">
        <div className="mx-auto flex max-w-[82rem] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 font-semibold text-gold">
              <BrandLogo placement="topbar" />
              <span>{SITE_INFO.taglineShort}</span>
            </span>
            <span className="hidden text-on-dark-muted sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-on-dark-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{SITE_INFO.serviceCoverage}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="hidden items-center gap-1.5 text-on-dark-muted xl:inline-flex">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{ui.nav.topHours}</span>
            </span>
            <a
              href={SITE_INFO.secondaryPhoneHref}
              onClick={closeNavigation}
              className="hidden items-center gap-1.5 text-on-dark-muted transition-colors hover:text-gold md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{SITE_INFO.secondaryPhoneDisplay}</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              onClick={closeNavigation}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="mx-auto flex max-w-[82rem] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={SITE_INFO.name}
          className="group flex shrink-0 select-none items-center focus:outline-none"
          onClick={(event) => handleAnchorClick(event, "home")}
        >
          <BrandLogo placement="header" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
        >
          {navLinks.map((item) => {
            const active = isActive(item.id, item.routeHref);

            if ("hasDropdown" in item && item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.anchorHref}
                    onClick={(event) => handleAnchorClick(event, item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-medium transition-all duration-200 xl:px-3 xl:text-[14.5px] ${
                      active
                        ? "bg-navy font-semibold text-white shadow-2xs"
                        : "text-ink-muted hover:bg-cream hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full w-80 pt-2">
                      <div className="rounded-lg border border-border-warm bg-surface p-2 shadow-xl">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href="/#services"
                            onClick={(event) =>
                              handleAnchorClick(event, "services", service.slug)
                            }
                            className="block rounded-md px-3 py-2.5 transition-colors hover:bg-cream"
                          >
                            <span className="block font-heading text-base font-bold text-ink">
                              {service.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-ink-muted line-clamp-1">
                              {service.tagline}
                            </span>
                          </Link>
                        ))}
                        <div className="mt-1 border-t border-border-warm pt-1.5">
                          <Link
                            href="/#services"
                            onClick={(event) =>
                              handleAnchorClick(event, "services")
                            }
                            className="flex items-center justify-between rounded-md px-3 py-2 text-xs font-semibold text-gold-hover hover:bg-cream"
                          >
                            <span>{ui.nav.viewAllServices}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.anchorHref}
                onClick={(event) => handleAnchorClick(event, item.id)}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13.5px] font-medium transition-all duration-200 xl:px-3 xl:text-[14.5px] ${
                  active
                    ? "bg-navy font-semibold text-white shadow-2xs"
                    : "text-ink-muted hover:bg-cream hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary WhatsApp CTA */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
          <a
            href={buildWhatsAppHref(
              `Hello ${SITE_INFO.name}, I would like a fast estimate for work in Dubai / UAE.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#169C46] px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#127D38] xl:gap-2 xl:px-4"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{ui.nav.cta}</span>
          </a>
        </div>

        {/* Mobile Controls: Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border-warm bg-cream/60 p-2 text-ink transition-colors hover:bg-cream"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-border-warm bg-surface px-4 pb-6 pt-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-border-warm pb-3">
            <BrandLogo placement="drawer" />
            <span className="text-xs font-bold text-gold-hover">
              {SITE_INFO.licenseBadge}
            </span>
          </div>
          <nav aria-label="Mobile navigation" className="space-y-1">
            {navLinks.map((item) => {
              const active = isActive(item.id, item.routeHref);
              return (
                <div key={item.id}>
                  <Link
                    href={item.anchorHref}
                    onClick={(event) => handleAnchorClick(event, item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-full px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? "bg-navy font-semibold text-white"
                        : "text-ink-muted hover:bg-cream/60 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.id === "services" && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-border-warm pl-3">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href="/#services"
                          onClick={(event) =>
                            handleAnchorClick(event, "services", service.slug)
                          }
                          className="flex min-h-[44px] items-center rounded-md px-2 py-2 text-sm text-ink-muted hover:text-ink"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border-warm pt-4 sm:grid-cols-2">
            <a
              href={SITE_INFO.phoneHref}
              onClick={closeNavigation}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border-warm bg-cream px-4 py-2.5 text-sm font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-gold-hover" aria-hidden="true" />
              <span>
                {ui.nav.callLabel} {SITE_INFO.phoneDisplay}
              </span>
            </a>
            <a
              href={buildWhatsAppHref(
                `Hello ${SITE_INFO.name}, I would like a fast estimate for work in Dubai / UAE.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeNavigation}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#169C46] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#127D38]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{ui.nav.cta}</span>
            </a>
          </div>
        </div>
      )}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-gold via-[#D9BE7A] to-gold/30"
      />
    </header>
  );
}
