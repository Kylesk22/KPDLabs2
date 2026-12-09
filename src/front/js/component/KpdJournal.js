import React from "react";
import { PublicInfoPage } from "./PublicInfoPage";

export const journal = [
    { href: "/blogs/blog3", category: "Removables", title: "Milled vs. 3D-Printed Dentures: What Dentists Should Consider", date: "2024-06-05", dateLabel: "June 5, 2024", summary: "Compare how milled and printed bases are made, what to ask a dental lab, and what records to send." },
    { href: "/blogs/blog1", category: "Crown & bridge", title: "Finishing high-translucency zirconia with MiYO", date: "2024-06-28", dateLabel: "June 28, 2024", summary: "How surface characterization fits into the design of anterior and posterior zirconia restorations." },
    { href: "/blogs/blog2", category: "Materials & finish", title: "A closer look at polished zirconia crowns", date: "2024-06-20", dateLabel: "June 20, 2024", summary: "What the lab considers when finishing zirconia for posterior cases." },
    { href: "/blogs/digital-denture-records", category: "Case guides", title: "Digital Denture Records: What to Send Your Lab", summary: "A checklist for full denture cases: scans or impressions, bite registration, shade, reference dentures, and optional tissue photos." },
];

export function JournalArticle({ index, caseGuide, children }) {
    const post = journal[index];
    const trackCaseClick = (destination) => {
        if (typeof window.gtag === "function") {
            window.gtag("event", "blog_case_cta_click", { article_path: post.href, destination });
        }
    };
    return <PublicInfoPage label={post.title} title={post.title} intro={post.summary} section={post.category} canonical={"https://kpdlabs.com" + post.href}>
        <div className="kpd-info-band kpd-info-ivory">
            <div className="kpd-info-shell kpd-info-reading">
                <a className="kpd-info-link" href="/blogs">← All articles</a>
                {post.date && <time dateTime={post.date}>{post.dateLabel}</time>}
                <article>{children}</article>
                {caseGuide && <div className="kpd-journal-cta"><a className="kpd-info-button" href="/signup" onClick={() => trackCaseClick("signup")}>Send us a case</a><a className="kpd-info-link" href="/login" onClick={() => trackCaseClick("login")}>Already a client? Log in</a></div>}
                <a className="kpd-info-link" href="/resources">Explore practice resources →</a>
            </div>
        </div>
    </PublicInfoPage>;
}
