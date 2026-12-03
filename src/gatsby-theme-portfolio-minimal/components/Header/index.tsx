import React from "react";
import { useSiteConfiguration } from "gatsby-theme-portfolio-minimal/src/hooks/useSiteConfiguration";
import { Logo } from "gatsby-theme-portfolio-minimal/src/components/Logo";
import { Link } from "gatsby-theme-portfolio-minimal/src/components/Link";
// @ts-ignore
import * as classes from "./style.module.css";

interface NavItem {
  label: string;
  url: string;
}

const MENU_ID = "mobile-menu";

export function Header(): React.ReactElement {
  const siteConfiguration = useSiteConfiguration() as any;
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const burgerRef = React.useRef<HTMLButtonElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  // Compact header once the page scrolls
  React.useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, close on Escape, move focus in and back out
  React.useEffect(() => {
    if (!open) return;
    const burger = burgerRef.current;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      burger?.focus();
    };
  }, [open]);

  const cta: NavItem & { openNewTab?: boolean } = siteConfiguration.navigation.ctaButton;
  const items: NavItem[] = siteConfiguration.navigation.header;
  const ctaProps = cta.openNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <header className={`${classes.Header} ${scrolled ? classes.Scrolled : ""}`}>
      <div className={classes.ContentWrapper}>
        <div className={classes.Brand}>
          <Link to="/" aria-label="Página inicial" onClick={closeMenu}>
            <Logo fontSize={scrolled ? "1.45rem" : "1.75rem"} />
          </Link>
        </div>

        <nav className={classes.TopNavigationBar} aria-label="Principal">
          {items.map((item) => (
            <Link key={item.label} to={item.url} className={classes.NavLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a href={cta.url} className={classes.CtaButton} {...ctaProps}>
          {cta.label}
        </a>

        <button
          ref={burgerRef}
          type="button"
          className={classes.Burger}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={() => setOpen(!open)}
        >
          <div style={open ? { transform: "rotate(45deg)" } : undefined} />
          <div style={open ? { transform: "translateX(20px)", opacity: 0 } : undefined} />
          <div style={open ? { transform: "rotate(-45deg)", width: "2rem" } : undefined} />
        </button>
      </div>

      {/* Slide-in navigation (mobile) */}
      <div
        id={MENU_ID}
        ref={menuRef}
        className={`${classes.SideBarWrapper} ${open ? classes.Open : ""}`}
        // `inert` keeps the hidden menu out of the tab order and accessibility tree
        {...(!open ? { inert: "" } : {})}
      >
        <nav className={classes.SideNavigationBar} aria-label="Menu">
          {items.map((item) => (
            <Link key={item.label} to={item.url} className={classes.NavLink} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a href={cta.url} className={classes.CtaButton} onClick={closeMenu} {...ctaProps}>
            {cta.label}
          </a>
        </nav>
      </div>
      {open && <div className={classes.SideBarBackdrop} onClick={closeMenu} aria-hidden="true" />}
    </header>
  );
}
