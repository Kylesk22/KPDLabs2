import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import logo from "../../img/kpd_logo_final.png";
import "../../styles/kpd-public-navbar.css";

const products = [
    ["/crownandbridge", "Crown and Bridge"],
    ["/veneer", "Veneer"],
    ["/partial", "Partial"],
    ["/denture", "Denture"],
];
const pages = [["/resources", "Resources"], ["/pricing", "Pricing"], ["/contactus", "Contact"]];
const mapLink = "https://www.google.com/maps/search/?api=1&query=3393+US+Hwy+17-92+West+Haines+City,+FL";
const email = "kpdlabs@kpdlabs.com";

export function PublicNavbar() {
    const root = useRef(null);
    const { pathname } = useLocation();
    const brandClass = /^\/admin(?:\/|$)/i.test(pathname) ? "kpd-nav-brand" : "kpd-nav-brand kpd-nav-brand--beam kpd-nav-brand--beam-center";
    const current = href => pathname === href ? "page" : undefined;
    const activeProduct = products.some(([href]) => href === pathname);

    useEffect(() => {
        const outside = event => {
            if (!root.current || root.current.contains(event.target)) return;
            root.current.querySelectorAll("details[open]").forEach(menu => { menu.open = false; });
        };
        document.addEventListener("pointerdown", outside);
        return () => document.removeEventListener("pointerdown", outside);
    }, []);

    const closeWithEscape = event => {
        if (event.key !== "Escape") return;
        const menu = event.target.closest("details[open]");
        if (!menu || !root.current.contains(menu)) return;
        event.stopPropagation();
        menu.open = false;
        menu.querySelector("summary").focus();
    };
    const link = ([href, label]) => <a key={href} href={href} aria-current={current(href)}>{label}</a>;
    const navigation = () => <>
        {link(["/", "Home"])}
        {link(["/aboutus", "About Us"])}
        <details className="kpd-nav-products" data-active={activeProduct || undefined}>
            <summary>Products <span className="kpd-nav-chevron" aria-hidden="true" /></summary>
            <div className="kpd-nav-product-links">{products.map(link)}</div>
        </details>
        {pages.map(link)}
    </>;
    const actions = () => <>
        <a className="kpd-nav-login" href="/login">Login</a>
        <a className="kpd-nav-cta" href="/signup">Create an account <span aria-hidden="true">&#8599;</span></a>
    </>;

    return <header className="kpd-public-nav no-print" ref={root} onKeyDown={closeWithEscape}>
        <div className="kpd-nav-inner">
            <a className={brandClass} href="/" aria-label="Kronemeyer Precision Dental Laboratories home">
                <img src={logo} width="1008" height="638" alt="" />
                <span>Dental<br />Laboratories</span>
            </a>
            <nav className="kpd-nav-desktop" aria-label="Main navigation">{navigation()}</nav>
            <div className="kpd-nav-actions">{actions()}</div>
            <details className="kpd-nav-mobile">
                <summary><span className="kpd-nav-menu-icon" aria-hidden="true" /> Menu</summary>
                <div className="kpd-nav-mobile-panel">
                    <nav aria-label="Mobile navigation">{navigation()}</nav>
                    <div className="kpd-nav-mobile-actions">{actions()}</div>
                    <a className="kpd-nav-mobile-phone" href="tel:8634382109">Call 863-438-2109</a>
                    <a className="kpd-nav-mobile-phone" href={`mailto:${email}`}>{email}</a>
                </div>
            </details>
        </div>
        <div className="kpd-nav-utility">
            <div>
                <a href={mapLink} target="_blank" rel="noopener noreferrer">Haines City, FL</a>
                <a href={`mailto:${email}`}>{email}</a>
                <a href="tel:8634382109">863-438-2109</a>
                <a className="kpd-nav-social" href="https://www.instagram.com/kpd_labs?igsh=MzRlODBiNWFlZA==" aria-label="Instagram"><i className="fa-brands fa-instagram" aria-hidden="true" /></a>
                <a className="kpd-nav-social" href="https://www.facebook.com/profile.php?id=61559674932411&mibextid=LQQJ4d" aria-label="Facebook"><i className="fa-brands fa-facebook-f" aria-hidden="true" /></a>
            </div>
        </div>
    </header>;
}
