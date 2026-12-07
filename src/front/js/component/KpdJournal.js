import React from "react";
import { PublicInfoPage } from "./PublicInfoPage";

export const journal = [
    { href: "/blogs/blog3", category: "Removables", title: "How milling shapes the fit of a denture", date: "2024-06-05", dateLabel: "June 5, 2024", summary: "A look at dimensional accuracy in milled PMMA and how the process differs from printing or conventional processing." },
    { href: "/blogs/blog1", category: "Crown & bridge", title: "Finishing high-translucency zirconia with MiYO", date: "2024-06-28", dateLabel: "June 28, 2024", summary: "How surface characterization fits into the design of anterior and posterior zirconia restorations." },
    { href: "/blogs/blog2", category: "Materials & finish", title: "A closer look at polished zirconia crowns", date: "2024-06-20", dateLabel: "June 20, 2024", summary: "What the lab considers when finishing zirconia for posterior cases." },
];

export function JournalArticle({ index, children }) {
    const post = journal[index];
    return <PublicInfoPage label={post.title} title={post.title} intro={post.summary} section={post.category}>
        <div className="kpd-info-band kpd-info-ivory">
            <div className="kpd-info-shell kpd-info-reading">
                <a className="kpd-info-link" href="/blogs">← All articles</a>
                <time dateTime={post.date}>{post.dateLabel}</time>
                <article>{children}</article>
                <a className="kpd-info-link" href="/resources">Explore practice resources →</a>
            </div>
        </div>
    </PublicInfoPage>;
}
