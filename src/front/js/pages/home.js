import React, { useState } from "react";
import { Helmet } from "react-helmet";
import "../../styles/home.css";
import "../../styles/slick-theme.css";
import "../../styles/slick.css";
import "../../styles/style.css";
import "../../styles/animate.css";
import { Navigate } from "react-router-dom";
import BenchPhoto from "../../img/kpd-bench-hand-finishing.png";
// Use one loader for this SVG; the shared image and font rules both match .svg.
import KpdDentureHeroImage from "!!file-loader?name=[name].[ext]!../../img/kpd-premier-denture-hero-owned.svg";
import "../../styles/kpd-denture-hero.css";
import "../../styles/kpd-home-charcoal.css";
import "../../styles/kpd-home-story.css";

import Zirc from "../../img/Crown.png";
import ZircV from "../../img/Veneer.png";
import PartialImg from "../../img/flexible-pmma-partial-front.png";
import { PARTIAL_NAME, PARTIAL_MATERIAL } from '../component/partialCatalog';

import Itero from "../../img/itero-logo-2-300x103.png";
import Cerec from "../../img/CEREC-Logo-removebg-preview-300x94.png";
import Shape from "../../img/3shape-logo-vector-removebg-preview-300x167.png";
import Medit from "../../img/medit-logo-300.png";


export const Home = (props) => {
    const [iteroShow, setIteroShow] = useState(false);
    const [cerecShow, setCerecShow] = useState(false);
    const [shapeShow, setShapeShow] = useState(false);
    const [meditShow, setMeditShow] = useState(false);

    const products = [
        { img: Zirc, title: "Crown & Bridge", desc: "Full Contour Zirconia, Microlayered PFZ, PMMA Temporary", link: "/crownandbridge" },
        { img: ZircV, title: "Veneer", desc: "Microlayered PFZ with Structure, Stain & Glaze", link: "/veneer" },
        { img: PartialImg, title: PARTIAL_NAME, desc: PARTIAL_MATERIAL + ' — Pink or Meharry', link: "/partial" },
        { img: KpdDentureHeroImage + "#svgView(viewBox(130,220,1960,1350))", title: "KPD Premier Denture", desc: "CNC-milled PMMA with hand-characterized Vita Akzent gingiva", link: "/denture" },
    ];

    const scanners = [
        {
            img: Itero, name: "iTero", show: iteroShow, toggle: () => setIteroShow(!iteroShow),
            steps: [
                "Login to your iTero/Align Tech Doctor's portal.",
                "Navigate to \"Add Preferred Lab\" and input our Company ID: 420339.",
                "If issues arise, call iTero support directly with our Company ID (420339) and they'll connect your practice with KPD Labs.",
            ]
        },
        {
            img: Cerec, name: "DS Core (CEREC / Sirona)", cardLabel: "DS Core", logoAlt: "CEREC", show: cerecShow, toggle: () => setCerecShow(!cerecShow),
            steps: [
                "DS Core replaced the Sirona Connect Case Center for sending CEREC scans to labs.",
                <>Sign in or create an account at <a href="https://www.dscore.com/" style={{ color: "#ffaa17", textDecoration: "underline" }}>DS Core</a>. You can place lab orders without a paid subscription.</>,
                <>Connect your compatible CEREC or Connect software to your DS Core account. See <a href="https://www.dentsplysirona.com/en-us/discover/discover-by-topic/by-category/digital-dentistry/connect-case-center-to-ds-core.html" style={{ color: "#ffaa17", textDecoration: "underline" }}>Dentsply Sirona’s setup guide</a>.</>,
                "In your DS Core practice profile, search for KPD Labs. If you find us, add us as a preferred lab, then select us when placing your order and attach the scans and case instructions in DS Core.",
                <>If you can’t find KPD Labs or need help sending your first case, call <a href="tel:8634382109" style={{ color: "#ffaa17", textDecoration: "underline" }}>863-438-2109</a> for secure sending instructions.</>,
            ]
        },
        {
            img: Shape, name: "3Shape", show: shapeShow, toggle: () => setShapeShow(!shapeShow),
            steps: [
                "Login to your 3Shape Communicate account.",
                "Navigate to \"More\" → \"Settings\" → \"Connections\" → \"Labs\" → \"Add\".",
                "Type our email: kpdlabs@kpdlabs.com",
                "KPD Labs will appear — click \"Connect\".",
            ]
        },
        {
            img: Medit, name: "Medit", show: meditShow, toggle: () => setMeditShow(!meditShow),
            steps: [
                "Sign in to your Medit Link account.",
                "Click \"Partners\" in the left-hand column, then \"Search for Partners\".",
                "Search for kpdlabs@kpdlabs.com",
                "Select KPD Labs to add us as a partner.",
            ]
        },
    ];

    return (
        <>
        <Helmet>
            <title>KPD Labs | Dental Laboratory — Haines City, Florida</title>
            <meta name="description" content="KPD Labs is a full-service dental laboratory in Haines City, Florida offering zirconia crowns, microlayered veneers, PMMA temporaries, and premium removable prosthetics. Fast turnaround, digital workflow, family-run." />
            <meta name="keywords" content="dental lab Florida, dental laboratory Haines City, zirconia crowns Florida, dental lab Polk County, microlayered PFZ veneer, PMMA temporary crown, removable partial denture lab Florida" />
            <meta property="og:title" content="KPD Labs | Dental Laboratory — Haines City, Florida" />
            <meta property="og:description" content="Precision dental restorations crafted in Central Florida. Zirconia crowns, veneers, partials, and dentures. Fast turnaround, digital workflow." />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://kpdlabs.com" />
            <link rel="canonical" href="https://kpdlabs.com" />
        </Helmet>

        {(!sessionStorage.getItem("id")) ?
        <div className="page-wrapper">

            {/* ── HERO ── */}
            <section className="kpd-denture-hero" aria-labelledby="kpd-denture-hero-title">
<svg className="kpd-denture-scene" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="kpd-denture-wall" x1="0" x2="1" y1="0" y2="1">
<stop stopColor="#242827"/>
<stop offset=".54" stopColor="#242827"/>
<stop offset="1" stopColor="#0b1010"/>
</linearGradient>
<linearGradient id="kpd-denture-slate" x1="0" x2=".85" y1="0" y2="1">
<stop stopColor="#434642"/>
<stop offset=".54" stopColor="#222625"/>
<stop offset="1" stopColor="#101313"/>
</linearGradient>
<linearGradient id="kpd-denture-beam" x1="1" y1="0" x2=".11" y2="1">
<stop stopColor="#ffc889" stopOpacity=".31"/>
<stop offset=".6" stopColor="#ffd9ac" stopOpacity=".15"/>
<stop offset="1" stopColor="#eab681" stopOpacity="0"/>
</linearGradient>
<radialGradient id="kpd-denture-pool">
<stop stopColor="#bba586" stopOpacity=".53"/>
<stop offset=".62" stopColor="#8f795f" stopOpacity=".21"/>
<stop offset="1" stopColor="#8f795f" stopOpacity="0"/>
</radialGradient>
<filter id="kpd-denture-soft">
<feGaussianBlur stdDeviation="30"/>
</filter>
<filter id="kpd-denture-grain" x="0" y="0" width="100%" height="100%">
<feTurbulence baseFrequency=".54" numOctaves="3" seed="11" stitchTiles="stitch"/>
</filter>
<clipPath id="kpd-denture-surface">
<path d="M0 534 1440 430 1440 760 0 760z"/>
</clipPath>
</defs>
<rect width="1440" height="760" fill="url(#kpd-denture-wall)"/>

<path d="M0 534 1440 430 1440 760 0 760z" fill="url(#kpd-denture-slate)"/>
<path d="M0 534 1440 430" stroke="#777566" strokeOpacity=".27"/>
<g clipPath="url(#kpd-denture-surface)">
<ellipse cx="1060" cy="572" rx="355" ry="110" fill="url(#kpd-denture-pool)"/>
<path d="M569 731 1398 594m-675 133 714-110M840 632l509-73" fill="none" stroke="#ddc9aa" opacity=".10"/>
<rect y="425" width="1440" height="335" filter="url(#kpd-denture-grain)" opacity=".10" style={{ mixBlendMode: "soft-light" }}/>
</g>
<g id="kpd-denture-beam-fade">
<path d="M1355 -38 1473 -25 1154 594 833 577z" fill="url(#kpd-denture-beam)" filter="url(#kpd-denture-soft)"/>
<path d="M1431 -25 1464 -23 1111 531 907 530z" fill="url(#kpd-denture-beam)" opacity=".35" filter="url(#kpd-denture-soft)"/>
</g>
</svg>
<div className="kpd-denture-vignette">
</div>
<figure className="kpd-denture-product">
<img className="kpd-denture-photo-stage" src={KpdDentureHeroImage} alt="KPD upper denture resting on a dark work surface" />
<figcaption className="kpd-denture-caption">KPD Premier Denture &nbsp;/&nbsp; Upper denture</figcaption>
</figure>
<div className="kpd-denture-wrap">
<div className="kpd-denture-copy">
<p className="kpd-denture-kicker">KPD Premier Denture</p>
<h1 id="kpd-denture-hero-title">Milled for the case.<br />
<em>Finished by hand.</em>
</h1>
<p className="kpd-denture-desc">A CNC-milled PMMA base with gingiva characterized by hand in our Central Florida lab.</p>
<div className="kpd-denture-cta-row">
<button type="button" className="kpd-denture-cta kpd-first-case-trigger" aria-haspopup="dialog" aria-controls="kpd-denture-case-dialog" onClick={(event) => event.currentTarget.parentElement.querySelector("dialog").showModal()}>Send your first case <span aria-hidden="true">&#8594;</span></button>
<a className="kpd-denture-case-link" href="/contactus">Talk through a denture case <span aria-hidden="true">&#8599;</span></a>
<dialog id="kpd-denture-case-dialog" className="kpd-denture-case-dialog" aria-labelledby="kpd-denture-case-title">
<form method="dialog" className="kpd-denture-case-close-form">
<button className="kpd-denture-case-close" type="submit" aria-label="Close denture case checklist">&#215;</button>
</form>
<p className="kpd-denture-kicker">KPD Premier Denture</p>
<h2 id="kpd-denture-case-title">What to send for a denture case</h2>
<p className="kpd-denture-case-intro">Have these records ready, then sign in or create your practice account to submit your case.</p>
<dl className="kpd-denture-case-grid">
<div>
<dt>Digital scans or impressions</dt>
<dd>We prefer full-arch digital scans, but also accept physical impressions.</dd>
</div>
<div>
<dt>Bite registration</dt>
<dd>Include a bite registration with the case.</dd>
</div>
<div>
<dt>Shade selection</dt>
<dd>Include any tooth mold preference.</dd>
</div>
<div>
<dt>Gum tissue photos (optional)</dt>
<dd>For a custom tissue shade, upload clear gum tissue photos with the case in the KPD portal. We use them as a reference to hand-paint the denture base to reflect the natural tones of the surrounding tissue.</dd>
</div>
</dl>
<p className="kpd-denture-case-note">For a duplicate, include the existing denture. If you&#8217;re planning a complex case or aren&#8217;t sure what to send, talk it through with our lab first.</p>
<div className="kpd-first-case-actions"><a className="kpd-denture-cta" href="/signup">Create an account <span aria-hidden="true">&#8599;</span></a><a className="kpd-denture-case-contact" href="/login">Log in</a></div>
<a className="kpd-denture-case-contact" href="/contactus">Talk through a denture case <span aria-hidden="true">&#8599;</span>
</a>
</dialog>
</div>
</div>
</div>
</section>

            <div className="kpd-home-story">
                <section className="kpd-story-proof" aria-label="Working with KPD">
                    <div className="kpd-story-shell kpd-story-proof-grid">
                        <article><span>Quality</span><h2>Made with care</h2><p>We hold every restoration to the standard we’d set for our own patients.</p></article>
                        <article><span>Communication</span><h2>Kept in the loop</h2><p>Clear communication from the moment we receive your scan to the day we deliver.</p></article>
                        <article><span>Turnaround</span><h2>Plan your schedule</h2><p>Standard production is six business days. Rush options are available.</p></article>
                    </div>
                </section>

                <section className="kpd-story-section kpd-story-products" id="products" aria-labelledby="kpd-story-products-title">
                    <div className="kpd-story-shell">
                        <div className="kpd-story-heading">
                            <p className="kpd-story-kicker">What we make</p>
                            <h2 id="kpd-story-products-title">Precision restorations<br /> <em>for every case.</em></h2>
                        </div>
                        <div className="kpd-story-product-grid">
                            {products.map(p => (
                                <a className="kpd-story-product" key={p.link} href={p.link}>
                                    <figure><img src={p.img} alt="" loading="lazy" /></figure>
                                    <div className="kpd-story-product-copy"><h3>{p.title}</h3><p>{p.desc}</p><span>Explore <span aria-hidden="true">&#8599;</span></span></div>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="kpd-story-section kpd-story-program" aria-labelledby="kpd-story-program-title" id="removable-program">
                    <div className="kpd-story-shell kpd-story-program-grid">
                        <div className="kpd-story-heading">
                            <p className="kpd-story-kicker">KPD Removable Program</p>
                            <h2 id="kpd-story-program-title">Support beyond <em>delivery.</em></h2>
                            <p>Every KPD removable comes with breakage coverage and a standing replacement discount.</p>
                            <a className="kpd-story-button" href="/removable-program">See program details <span aria-hidden="true">&#8599;</span></a>
                        </div>
                        <dl className="kpd-story-program-terms">
                            <div><dt>30 days</dt><dd>Breakage warranty once the dentist and patient approve the device and it is delivered.</dd></div>
                            <div><dt>$100 off</dt><dd>Replacement after the warranty period, for the life of the case.</dd></div>
                        </dl>
                    </div>
                </section>


                <section className="kpd-story-section kpd-story-promise" aria-labelledby="kpd-story-promise-title">
                    <div className="kpd-story-shell kpd-story-pair">
                        <div className="kpd-story-heading">
                            <p className="kpd-story-kicker">From our Central Florida lab</p>
                            <h2 id="kpd-story-promise-title">A lab that works<br /> <em>with your practice.</em></h2>
                            <p>We’re a family-run dental lab that pairs digital production with hands-on finishing. From the first scan to final placement, you’ll have a team you can reach and a clear timeline for each case.</p>
                            <a className="kpd-story-button" href="/aboutus">Meet KPD <span aria-hidden="true">&#8599;</span></a>
                        </div>
                        <figure className="kpd-story-video" style={{ margin: 0 }}>
                            <img src={BenchPhoto} alt="Illustration of denture hand-finishing at the KPD lab bench" width="1254" height="1254" loading="lazy" style={{ display: "block", width: "100%", height: "auto", aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "center 58%" }} />
                            <figcaption style={{ fontSize: "0.8rem", padding: "10px 14px", color: "#ded4c6" }}>Illustration of denture hand-finishing</figcaption>
                        </figure>
                    </div>
                </section>

                <section className="kpd-story-section kpd-story-connect" aria-labelledby="kpd-story-connect-title">
                    <div className="kpd-story-shell">
                        <div className="kpd-story-heading">
                            <p className="kpd-story-kicker">Digital workflow</p>
                            <h2 id="kpd-story-connect-title">Already have a scanner?<br /> <em>Connect with KPD.</em></h2>
                            <p>Choose your scanner for setup instructions and help sending your first case.</p>
                        </div>
                        <div className="kpd-story-scanner-grid">
                            {scanners.map((scanner, i) => (
                                <div className="kpd-story-scanner" key={scanner.name}>
                                    <button type="button" aria-expanded={scanner.show} aria-controls={`kpd-story-setup-${i}`} onClick={scanner.toggle}>
                                        <img src={scanner.img} alt="" loading="lazy" />
                                        <span>{scanner.cardLabel || scanner.name}</span><span className="kpd-story-plus" aria-hidden="true">{scanner.show ? "−" : "+"}</span>
                                    </button>
                                </div>
                            ))}
                        </div>
                        {scanners.map((scanner, i) => (
                            <div key={scanner.name} id={`kpd-story-setup-${i}`} className="kpd-story-scanner-steps" hidden={!scanner.show}>
                                <h3>{scanner.name} setup</h3>
                                <ol>{scanner.steps.map((step, j) => <li key={j}>{step}</li>)}</ol>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="kpd-story-section kpd-story-answers" aria-labelledby="kpd-story-faq-title">
                    <div className="kpd-story-shell kpd-story-pair">
                        <div>
                            <div className="kpd-story-heading">
                                <p className="kpd-story-kicker">Questions &amp; answers</p>
                                <h2 id="kpd-story-faq-title">Before your <em>first case.</em></h2>
                            </div>
                            <div className="kpd-story-faq">
                                {[
                                    ["How do I get started with KPD?", <span><a href="/signup">Create an account</a> or <a href="/contactus">contact us</a> with questions about getting started.</span>],
                                    ["What products does KPD offer?", "Crown & Bridge (Full Contour Zirconia, Microlayered PFZ, PMMA Temporary), Veneers (Microlayered PFZ), KPD Premier Partial (Flexible PMMA with Gingival Composite), and KPD Premier Denture."],
                                    ["What are KPD’s terms?", <a href="/terms">Read our terms and conditions.</a>],
                                    ["What is KPD’s turnaround time?", <span>Standard production is six business days. <a href="/contactus">Contact us</a> to discuss rush options.</span>],
                                ].map(([question, answer]) => <details key={question}><summary>{question}<span className="kpd-story-plus" aria-hidden="true" /></summary><p>{answer}</p></details>)}
                            </div>
                        </div>
                        <aside className="kpd-story-journal">
                            <p className="kpd-story-kicker">From the lab</p>
                            <h3>Super-high-translucency zirconia with MiYO</h3>
                            <p>A closer look at aesthetics and function in anterior and posterior restorations.</p>
                            <a className="kpd-story-button" href="/blogs">Browse the lab journal <span aria-hidden="true">&#8599;</span></a>
                        </aside>
                    </div>
                </section>

                <section className="kpd-story-section kpd-story-start" aria-labelledby="kpd-story-start-title">
                    <div className="kpd-story-shell kpd-story-start-inner">
                        <div className="kpd-story-heading">
                            <p className="kpd-story-kicker">Work with KPD</p>
                            <h2 id="kpd-story-start-title">Ready to send <em>your first case?</em></h2>
                            <p className="kpd-first-case-intro">Create a practice account to submit your case. Already work with us? Log in.</p>
                        </div>
                        <div className="kpd-story-actions">
                            <a className="kpd-story-button kpd-story-primary" href="/signup">Create an account <span aria-hidden="true">&#8599;</span></a>
                            <a className="kpd-story-button" href="/login">Log in <span aria-hidden="true">&#8599;</span></a>
                            <a className="kpd-story-button" href="/pricing">Request pricing <span aria-hidden="true">&#8599;</span></a>
                        </div>
                    </div>
                </section>
            </div>



        </div>
        : <Navigate to={`/account/${sessionStorage.getItem("id")}`} />}
        </>
    );
};
