import React from "react";
import { Helmet } from "react-helmet";
import "../../styles/kpd-public-info.css";

export function PublicInfoPage({ label, title, intro, section, canonical, children }) {
    return <main className="kpd-info">
        <Helmet>
            <title>{label} | KPD Labs</title>
            {intro && <meta name="description" content={intro} />}
            {canonical && <link rel="canonical" href={canonical} />}
        </Helmet>
        <header className="kpd-info-head">
            <div className="kpd-info-shell">
                <nav aria-label="Breadcrumb" className="kpd-info-crumb">
                    <a href="/">Home</a><span aria-hidden="true">/</span>
                    {section && <><a href="/blogs">Blogs</a><span aria-hidden="true">/</span></>}
                    <span aria-current="page">{label}</span>
                </nav>
                <p className="kpd-info-kicker">{section || label}</p>
                <h1>{title}</h1>
                {intro && <p className="kpd-info-intro">{intro}</p>}
            </div>
        </header>
        {children}
    </main>;
}

export function InfoCta({ title, text, href, action }) {
    return <section className="kpd-info-cta">
        <div className="kpd-info-shell">
            <div><h2>{title}</h2><p>{text}</p></div>
            <a className="kpd-info-button" href={href}>{action}<span aria-hidden="true">↗</span></a>
        </div>
    </section>;
}
