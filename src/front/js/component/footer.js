import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import FootBKG from "../../img/footer-bg.jpg";
import Logo from "../../img/kpd_logo_final.png";
import "../../styles/home.css";
import "../../styles/slick-theme.css";
import "../../styles/slick.css";
import "../../styles/style.css";
import "../../styles/animate.css";
import "../../styles/adminSingle.css";

import "../../styles/kpd-home-story.css";

const publicPages = new Set(["/", "/aboutus", "/crownandbridge", "/veneer", "/partial", "/denture", "/resources", "/pricing", "/contactus", "/login", "/signup", "/removable-program", "/terms", "/blogs", "/blogs/blog1", "/blogs/blog2", "/blogs/blog3", "/forgot"]);

export const Footer = () => {
    const { pathname } = useLocation();
    const currentYear = new Date().getFullYear();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (publicPages.has(pathname.toLowerCase().replace(/\/$/, "") || "/") && !sessionStorage.getItem("id")) {
        return <footer className="kpd-story-footer no-print">
            <div className="kpd-story-shell">
                <div className="kpd-story-footer-grid">
                    <div className="kpd-story-footer-brand">
                        <a href="/" aria-label="KPD Labs home"><img src={Logo} alt="" width="1008" height="638" /></a>
                        <p>Kronemeyer Precision<br />Dental Laboratories, LLC</p>
                    </div>
                    <nav aria-label="Footer products">
                        <h2>Restorations</h2>
                        <a href="/crownandbridge">Crown &amp; Bridge</a>
                        <a href="/veneer">Veneer</a>
                        <a href="/partial">Premier Partial</a>
                        <a href="/denture">Premier Denture</a>
                        <a href="/removable-program">Removable Program</a>
                    </nav>
                    <nav aria-label="Footer practice links">
                        <h2>For practices</h2>
                        <a href="/aboutus">About KPD</a>
                        {pathname === "/" && <a href="/resources">Resources</a>}
                        <a href="/pricing">Pricing</a>
                        <a href="/contactus">Contact us</a>
                    </nav>
                    <div className="kpd-story-footer-contact">
                        <h2>Haines City, Florida</h2>
                        <address>3393 US Hwy 17-92 West<br />Haines City, FL 33844</address>
                        <a href="tel:8634382109">863-438-2109</a>
                        <a href="mailto:kpdlabs@kpdlabs.com">kpdlabs@kpdlabs.com</a>
                    </div>
                </div>
                <div className="kpd-story-footer-bottom">
                    <span>&copy; {currentYear} KPD Labs. All rights reserved.</span>
                    <div className="kpd-story-footer-social">
                        <a href="https://www.instagram.com/kpd_labs?igsh=MzRlODBiNWFlZA==">Instagram</a>
                        <a href="https://www.facebook.com/profile.php?id=61559674932411&mibextid=LQQJ4d">Facebook</a>
                    </div>
                </div>
            </div>
        </footer>;
    }


    return (
        <footer className="main-footer no-print" style={{ backgroundImage: `url(${FootBKG})` }}>
            <div className="bg-image"></div>

            {/* Widgets */}
            <div className="widgets-section">
                <div className="auto-container">
                    <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "center" : "flex-start", gap: "40px" }}>

                        {/* Logo column */}
                        <div style={{ flex: "1", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                            <div className="logo" style={{ marginBottom: "12px" }}>
                                <a href="/">
                                    <img
                                        src={Logo}
                                        alt="KPD Labs"
                                        style={{ display: "block", objectFit: "contain" }}
                                    />
                                </a>
                            </div>
                            <p style={{ margin: "0", fontSize: "13px", fontFamily: "'Arial', sans-serif", fontWeight: "400", textAlign: "center" }}>
                                <span style={{ color: "white" }}>Kronemeyer Precision </span>
                                <span style={{ color: "#ffaa17" }}>Dental Laboratories, LLC</span>
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div style={{ flex: "1", width: "100%" }}>
                            <div className="footer-widget contact-widget">
                                <h3 className="widget-title">Quick Links</h3>
                                <ul className="contact-info">
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/aboutus">About Us</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/crownandbridge">Crown & Bridge</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/veneer">Veneer</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/partial">KPD Premier Partial</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/denture">KPD Premier Denture</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/removable-program">Removable Program</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/pricing">Pricing</a></li>
                                    <li><i className="fa-solid fa-angle-right"></i> <a href="/contactus">Contact Us</a></li>
                                </ul>
                            </div>
                        </div>

                        {/* Contact */}
                        <div style={{ flex: "1", width: "100%" }}>
                            <div className="footer-widget contact-widget">
                                <h3 className="widget-title">Contact Now</h3>
                                <div className="widget-content">
                                    <div className="text">
                                        <i className="fa-solid fa-location-dot"></i> 3393 US Hwy 17-92 West
                                        <div className="footer-breakpoint"></div>Haines City, FL 33844
                                    </div>
                                    <ul className="contact-info">
                                        <li><i className="fas fa-envelope"></i> <a href="mailto:kpdlabs@kpdlabs.com">kpdlabs@kpdlabs.com</a></li>
                                        <li><i className="fas fa-phone"></i> <a href="tel:8634382109">863-438-2109</a></li>
                                    </ul>
                                    <ul className="social-icons justify-content-center">
                                        <li><a href="https://www.facebook.com/profile.php?id=61559674932411&mibextid=LQQJ4d"><i className="fab fa-facebook-f"></i></a></li>
                                        <li><a href="https://www.instagram.com/kpd_labs?igsh=MzRlODBiNWFlZA=="><i className="fab fa-instagram"></i></a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom" style={{ zIndex: 1 }} />
            <div className="auto-container">
                <div className="inner-container">
                    <div className="copyright-text text-center">
                        © {currentYear} KPD Labs. All Rights Reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};