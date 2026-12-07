import React from "react";
import { PublicInfoPage } from "../component/PublicInfoPage";

const emailAddress = "kpdlabs@kpdlabs.com";
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=3393+US+Hwy+17-92+West+Haines+City,+FL";

function openDraft(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = name => String(form.get(name) || "").trim();
    const body = [field("message"), "", "Name: " + field("name"), "Reply email: " + field("email"), field("phone") ? "Phone: " + field("phone") : false].filter(line => line !== false).join("\r\n");
    window.location.href = "mailto:" + emailAddress + "?subject=" + encodeURIComponent(field("subject")) + "&body=" + encodeURIComponent(body);
}

export function ContactUs() {
    return <PublicInfoPage label="Contact Us" title="Talk to the lab."
        intro="Planning a first case, connecting a scanner, or not sure what to send? Start here.">
        <section className="kpd-info-band">
            <div className="kpd-info-shell kpd-info-contact">
                <div className="kpd-info-direct">
                    <p className="kpd-info-kicker">KPD Labs · Haines City</p>
                    <h2>Reach our team.</h2>
                    <dl>
                        <div><dt>Call</dt><dd><a href="tel:8634382109">863-438-2109</a></dd></div>
                        <div><dt>Email</dt><dd><a href={"mailto:" + emailAddress}>{emailAddress}</a></dd></div>
                        <div><dt>Find us</dt><dd><address>3393 US Hwy 17-92 West<br />Haines City, FL 33844</address><a className="kpd-info-link" href={directionsUrl}>Get directions ↗</a></dd></div>
                    </dl>
                    <div className="kpd-info-case-note">
                        <h3>Sending an actual case?</h3>
                        <p>Use the client portal for scans, case photos, and patient information. Please don’t include those in a general email.</p>
                        <a className="kpd-info-link" href="/signup">Create an account →</a><a className="kpd-info-link" href="/login">Client login →</a>
                    </div>
                </div>
                <div className="kpd-info-form">
                    <h2>Start an email.</h2>
                    <p id="kpd-contact-help">This opens a draft in your email app. You can review it before sending.</p>
                    <form onSubmit={openDraft} aria-describedby="kpd-contact-help">
                        <div className="kpd-info-form-grid">
                            <label>Name<input name="name" type="text" autoComplete="name" required maxLength="120" /></label>
                            <label>Reply email<input name="email" type="email" autoComplete="email" required maxLength="200" /></label>
                            <label>Subject<input name="subject" type="text" required maxLength="160" /></label>
                            <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength="40" /></label>
                        </div>
                        <label>Message<textarea name="message" required rows="5" maxLength="850" /></label>
                        <button className="kpd-info-button" type="submit">Open email draft <span aria-hidden="true">↗</span></button>
                    </form>
                </div>
            </div>
        </section>
    </PublicInfoPage>;
}
