import React, { useRef, useState } from "react";
import { Helmet } from "react-helmet";
import { PublicInfoPage } from "./PublicInfoPage";

const restorations = [
    ["Crown & Bridge", "Full-contour zirconia, microlayered PFZ, and PMMA temporaries.", "/crownandbridge"],
    ["Veneers", "Microlayered porcelain-fused zirconia veneers.", "/veneer"],
    ["Premier Partials", "Flexible clear PMMA with gingival composite included.", "/partial"],
    ["Complete Dentures", "Premier Dentures, plus try-in and wax rim options.", "/denture"],
    ["Implant Restorations", "Implant crowns and hybrid dentures."],
    ["Removable Appliances", "Night guards, occlusal rims, custom trays, and more."],
];

const roles = ["Dentist", "Dental Office Manager", "Dental Assistant", "Dental Office Team Member"];
const sources = [["Google", "Google"], ["Mailer", "Mailer / Flyer"], ["Email", "Email"], ["Facebook", "Facebook"], ["Instagram", "Instagram"], ["LinkedIn", "LinkedIn"], ["Referral", "Referral"]];
const fieldNames = ["firstName", "lastName", "email", "practiceName", "officeNumber", "mobileNumber", "findUs", "position"];
const backendUrl = process.env.BACKEND_URL;

export function PricingInfo() {
    const [status, setStatus] = useState("idle");
    const inFlight = useRef(false);

    async function submitHandler(event) {
        event.preventDefault();
        if (inFlight.current) return;
        const data = new FormData(event.currentTarget);
        const user = Object.fromEntries(fieldNames.map(key => [key, String(data.get(key) || "").trim()]));
        inFlight.current = true;
        setStatus("sending");
        try {
            const response = await fetch(`${backendUrl}/pricing`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user),
            });
            if (!response.ok) throw new Error("Pricing request was not accepted");
            setStatus("sent");
            const { email, firstName, lastName, practiceName, officeNumber, mobileNumber, position, findUs } = user;
            fetch(`${backendUrl}/slack`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ msg: `Pricing info requested! Email: ${email}, Name: ${firstName} ${lastName}, Practice: ${practiceName}, Office: ${officeNumber}, Mobile: ${mobileNumber}, Position: ${position}, Found Us: ${findUs}` }),
            }).catch(console.error);
        } catch {
            setStatus("error");
        } finally {
            inFlight.current = false;
        }
    }

    return <PublicInfoPage label="Pricing" title="Pricing for your practice."
        intro="Request our dental lab fee schedule for fixed, removable, and implant restorations.">
        <Helmet><link rel="canonical" href="https://kpdlabs.com/pricing" /></Helmet>
        <section className="kpd-info-band" id="form" aria-labelledby="price-list-heading">
            <div className="kpd-info-shell kpd-info-contact">
                <div className="kpd-info-direct">
                    <p className="kpd-info-kicker">For dental practices</p>
                    <h2 id="price-list-heading">Get the KPD price list.</h2>
                    <p className="kpd-price-intro">Tell us where to send it. If you’re pricing a specific case, you can call or email the lab to talk through the details.</p>
                    <dl>
                        <div><dt>Call</dt><dd><a href="tel:8634382109">863-438-2109</a></dd></div>
                        <div><dt>Email</dt><dd><a href="mailto:kpdlabs@kpdlabs.com">kpdlabs@kpdlabs.com</a></dd></div>
                        <div><dt>Hours</dt><dd>Monday–Friday, 9 a.m.–5 p.m.</dd></div>
                    </dl>
                </div>
                <div className="kpd-info-form kpd-price-form">
                    {status === "sent" ? <div role="status">
                        <p className="kpd-info-kicker">Request received</p>
                        <h3>Thanks for reaching out.</h3>
                        <p>We’ll follow up at the email address you provided.</p>
                    </div> : <>
                        <h3>Request a price list</h3>
                        <p id="kpd-price-fields">Fields are required unless marked optional.</p>
                        <form onSubmit={submitHandler} aria-describedby="kpd-price-fields" aria-busy={status === "sending"}>
                            <div className="kpd-info-form-grid">
                                <label>First name<input name="firstName" autoComplete="given-name" required /></label>
                                <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
                                <label className="kpd-price-full">Practice email<input name="email" type="email" autoComplete="email" required /></label>
                                <label className="kpd-price-full">Practice name<input name="practiceName" autoComplete="organization" required /></label>
                                <label>Office phone (optional)<input name="officeNumber" type="tel" autoComplete="work tel" /></label>
                                <label>Mobile phone (optional)<input name="mobileNumber" type="tel" autoComplete="mobile tel" /></label>
                                <label>Your role<select name="position" required defaultValue="">
                                    <option value="">Select your role</option>
                                    {roles.map(role => <option key={role} value={role}>{role}</option>)}
                                </select></label>
                                <label>How did you hear about us? (optional)<select name="findUs" defaultValue="">
                                    <option value="">Select one</option>
                                    {sources.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                                </select></label>
                            </div>
                            {status === "error" && <p role="alert">We couldn’t submit your request. Please try again or <a className="kpd-info-link" href="mailto:kpdlabs@kpdlabs.com">email the lab</a>.</p>}
                            <button type="submit" className="kpd-info-button" disabled={status === "sending"}>
                                {status === "sending" ? "Sending…" : "Request price list"}<span aria-hidden="true"> ↗</span>
                            </button>
                        </form>
                    </>}
                </div>
            </div>
        </section>
        <section className="kpd-info-band kpd-info-ivory">
            <div className="kpd-info-shell">
                <p className="kpd-info-kicker">Our services</p>
                <h2>What the price list covers.</h2>
                <div className="kpd-info-grid kpd-price-grid">
                    {restorations.map(([name, description, href]) => {
                        const card = <><h3>{name}</h3><p>{description}</p>{href && <span className="kpd-info-link">View details →</span>}</>;
                        return href
                            ? <a className="kpd-info-card" href={href} key={name}>{card}</a>
                            : <article className="kpd-info-card" key={name}>{card}</article>;
                    })}
                </div>
            </div>
        </section>
    </PublicInfoPage>;
}
