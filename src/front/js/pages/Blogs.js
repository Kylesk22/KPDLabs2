import React from "react";
import { PublicInfoPage, InfoCta } from "../component/PublicInfoPage";
import { journal } from "../component/KpdJournal";

export function Blogs() {
    return <PublicInfoPage label="Blogs" title="From the KPD bench."
        intro="Notes on materials, finishing, and how we make restorations. Written for the practices we work with.">
        <section className="kpd-info-band">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Lab journal</p>
                <h2>Three things we look at in the lab.</h2>
                <div className="kpd-info-grid">
                    {journal.map(post => <a key={post.href} className="kpd-info-card" href={post.href}>
                        <span className="kpd-info-tag">{post.category}</span>
                        <h3>{post.title}</h3><p>{post.summary}</p>
                        <time dateTime={post.date}>{post.dateLabel}</time>
                        <span className="kpd-info-link">Read article →</span>
                    </a>)}
                </div>
            </div>
        </section>
        <InfoCta title="Looking for case or scanner guidance?" text="Find setup instructions, submission guidance, and clinical reading in Resources."
            href="/resources" action="Explore resources" />
    </PublicInfoPage>;
}
