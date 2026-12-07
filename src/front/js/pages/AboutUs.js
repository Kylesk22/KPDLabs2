import React from "react";
import { PublicInfoPage, InfoCta } from "../component/PublicInfoPage";
import Laurie from "../../img/Laurie.jpg";
import Casey from "../../img/casey2.jpg";
import Kyle from "../../img/Kyle.png";
import ZirconiaBench from "../../img/kpd-zirconia-hybrid-bench.jpg";

import DenturePhoto from "!!file-loader?name=[name].[ext]!../../img/kpd-premier-denture-hero-owned.svg";

const team = [
    ["Laurie Troulis", "Chief Executive Officer", Laurie],
    ["Casey Kronemeyer", "Chief Operating Officer", Casey],
    ["Kyle Kronemeyer", "Chief Technology Officer", Kyle],
];

export function AboutUs() {
    return <PublicInfoPage label="About Us" title="Meet the people behind your cases."
        intro="We’re a family-run dental laboratory in Haines City, Florida. We pair digital design and milling with hand finishing, and we’re here to talk through the details with your team.">
        <section className="kpd-info-band">
            <div className="kpd-info-shell kpd-info-split">
                <div>
                    <p className="kpd-info-kicker">Inside the lab</p>
                    <h2>Precision at the mill. A human eye at the bench.</h2>
                    <p>From a single crown to a full denture, we review the details your team sends us and plan the restoration around the case. For our Premier Dentures, we hand-characterize the gum tissue so the base doesn’t look like one flat shade.</p>
                    <a className="kpd-info-link" href="/#products">Explore our restorations <span aria-hidden="true">→</span></a>
                </div>
                <figure className="kpd-info-bench-view">
                    <img className="kpd-info-bench-illustration" src={ZirconiaBench} width="576" height="548" alt="Gloved hands sculpting a zirconia implant hybrid denture with a fine rotary tool" loading="lazy" />
                        <figcaption>At the KPD bench: sculpting a zirconia implant hybrid denture.</figcaption>
                </figure>
            </div>
        </section>
        <section className="kpd-info-band kpd-info-ivory">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Your lab team</p>
                <h2>A family team, right here in Central Florida.</h2>
                <div className="kpd-info-grid kpd-info-team">
                    {team.map(([name, role, photo]) => <article key={name} className="kpd-info-person">
                        <img src={photo} alt={name} loading="lazy" />
                        <div><h3>{name}</h3><p>{role}</p></div>
                    </article>)}
                </div>
            </div>
        </section>
        <section className="kpd-info-band">
            <div className="kpd-info-shell kpd-info-split">
                <div>
                    <p className="kpd-info-kicker">Explore our restorations</p>
                    <h2>Meet the KPD Premier Denture.</h2>
                    <p>Our removable denture pairs a milled PMMA base with hand-characterized gingiva.</p>
                </div>
                <a className="kpd-info-bench-denture" href="/denture">
                        <img src={DenturePhoto + "#svgView(viewBox(130,220,1960,1350))"} alt="" loading="lazy" />
                        <span><strong>KPD Premier Denture</strong><small>Explore the Premier Denture &#8594;</small></span>
                    </a>
            </div>
        </section>
        <InfoCta title="Have a case in mind?" text="Let’s talk through what your practice needs before you send it."
            href="/contactus" action="Talk to the lab" />
    </PublicInfoPage>;
}
