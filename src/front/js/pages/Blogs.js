import React from "react";
import { PublicInfoPage, InfoCta } from "../component/PublicInfoPage";
import { journal } from "../component/KpdJournal";

export function Blogs() {
    return <PublicInfoPage label="Blogs" title="From the KPD bench." canonical="https://kpdlabs.com/blogs"
        intro="Case guides, material comparisons, and a look at how we finish restorations. Written for dental practices.">
        <section className="kpd-info-band">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Lab journal</p>
                <h2>Case guides and notes from the lab.</h2>
                <div className="kpd-info-grid">
                    {[journal[3], ...journal.slice(0, 3)].map(post => <a key={post.href} className="kpd-info-card" href={post.href}>
                        <span className="kpd-info-tag">{post.category}</span>
                        <h3>{post.title}</h3><p>{post.summary}</p>
                        {post.date && <time dateTime={post.date}>{post.dateLabel}</time>}
                        <span className="kpd-info-link">Read article →</span>
                    </a>)}
                </div>
            </div>
        </section>
        <InfoCta title="Looking for case or scanner guidance?" text="Find setup instructions, submission guidance, and clinical reading in Resources."
            href="/resources" action="Explore resources" />
    </PublicInfoPage>;
}
