import React from "react";
import { PublicInfoPage, InfoCta } from "./PublicInfoPage";

const studies = [
    ["The wear of polished and glazed zirconia against enamel", "A study on enamel wear against polished and glazed zirconia surfaces.", "https://pubmed.ncbi.nlm.nih.gov/23328193/"],
    ["Natural teeth wear opposite glazed and polished ceramic crowns", "A systematic review comparing wear against different ceramic surface finishes.", "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9807933/"],
];

export function Resources() {
    return <PublicInfoPage label="Resources" title="Resources for your practice."
        intro="Find what to send with a case, how to connect your scanner, and research on the materials and finishes we work with.">
        <section className="kpd-info-band">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Case preparation</p>
                <h2>Get ready to send a case.</h2>
                <div className="kpd-info-grid">
                    <a className="kpd-info-card" href="/#kpd-story-connect-title"><span className="kpd-info-tag">Digital workflow</span><h3>Connect your scanner</h3><p>Setup guidance for iTero, DS Core, 3Shape, and Medit.</p><span className="kpd-info-link">View scanner setup →</span></a>
                    <a className="kpd-info-card" href="/denture#submission-guidelines"><span className="kpd-info-tag">Removables</span><h3>What to send for a denture</h3><p>Digital scans are preferred; physical impressions are accepted. See what to include with either, plus when photos can help.</p><span className="kpd-info-link">View submission guidelines →</span></a>
                    <a className="kpd-info-card" href="/removable-program"><span className="kpd-info-tag">After delivery</span><h3>Removable Program</h3><p>See what’s covered, from breakage to the replacement program.</p><span className="kpd-info-link">View program details →</span></a>
                </div>
            </div>
        </section>
        <section className="kpd-info-band kpd-info-ivory">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Clinical reading</p>
                <h2>Research worth a closer look.</h2>
                <div className="kpd-info-grid kpd-info-two">
                    {studies.map(([title, summary, url]) => <a key={url} className="kpd-info-card" href={url}><span className="kpd-info-tag">Published research</span><h3>{title}</h3><p>{summary}</p><span className="kpd-info-link">Read the paper ↗</span></a>)}
                </div>
            </div>
        </section>
        <InfoCta title="Want to talk through a specific case?" text="We can help you figure out what to send." href="/contactus" action="Contact the lab" />
    </PublicInfoPage>;
}
