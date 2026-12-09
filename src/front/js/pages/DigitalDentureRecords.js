import React from "react";
import { JournalArticle } from "../component/KpdJournal";
import DenturePhoto from "!!file-loader?name=[name].[ext]!../../img/kpd-premier-denture-hero-owned.svg";

export function DigitalDentureRecords() {
    return <JournalArticle href="/blogs/digital-denture-records" caseGuide>
        <p>For a KPD Premier Denture, send full-arch digital scans (preferred) or physical impressions, a bite registration, and your tooth shade. Include your tooth mold preference if you have one. For a duplicate, include the existing denture.</p>
        <h2>What KPD needs</h2>
        <ul>
            <li><strong>Prescription:</strong> Specify the arch and whether this is a new denture or a duplicate. Note the tooth shade, any tooth mold preference, and what matters most for the setup or appearance.</li>
            <li><strong>Full-arch records:</strong> Send digital scans for the case, or let us know you’re mailing impressions. If the scans are coming separately, note how they’re coming so we know where to look.</li>
            <li><strong>Bite registration:</strong> Include the bite record with the rest of the case. If you’re unsure about the records for a particular case, check with the lab before submitting.</li>
            <li><strong>Existing denture for a duplicate:</strong> Include the existing denture and tell us what to keep or change. For example, note whether you want to retain the existing tooth setup but change the shade.</li>
            <li><strong>Gum tissue photos (optional):</strong> If you want a custom tissue shade, include clear photos through the case portal and tell us what you’d like matched.</li>
        </ul>
        <h2>Example case note</h2>
        <blockquote>Upper duplicate. Keep the existing tooth setup, change the shade to A2, and use the attached gum tissue photos as a reference.</blockquote>
        <figure className="kpd-journal-image">
            <img src={DenturePhoto} alt="KPD Premier Denture with a hand-characterized pink base" loading="lazy" decoding="async"/>
            <figcaption>KPD Premier Denture. Our technicians can hand-paint the milled base using gum tissue photos as a shade reference.</figcaption>
        </figure>
        <h2>How to tell KPD what’s coming</h2>
        <p>Sign in to the client portal and start a denture case. Attach the records you have there, or note that you’re sending scans separately or mailing physical impressions. Use the case notes to flag anything that needs a conversation, especially if you’re duplicating an existing denture or starting a more complex case.</p>
        <p>For immediate dentures, duplicates with planned changes, or implant-supported overdentures, <a href="/contactus">talk to the lab</a> if you’re not sure which records to send. For the reference copy your team can keep open, see the <a href="/denture#submission-guidelines">KPD denture submission checklist</a>.</p>
    </JournalArticle>;
}
