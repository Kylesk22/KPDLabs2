import React from "react";
import { Link } from "react-router-dom";
import Denture from "!!file-loader?name=[name].[ext]!../../img/kpd-premier-denture-hero-owned.svg";
import "../../styles/kpd-client-access.css";

export const ClientAccessShell = ({ signup, title, description, children }) => (
    <main className={`kpd-client-access${signup ? " kpd-client-access--signup" : ""}`} aria-labelledby="kpd-client-title">
        <div className="kpd-client-frame">
            <aside className="kpd-client-brand">
                <p className="kpd-client-kicker">KPD Dental Laboratories</p>
                <p className="kpd-client-brand-title">Your dental lab.<br />One place for your cases.</p>
                <div className="kpd-client-art" aria-hidden="true"><img src={Denture} alt="" /></div>
                <p className="kpd-client-brand-help">Need a hand? <Link to="/contactus">Contact the lab</Link></p>
            </aside>
            <section className="kpd-client-panel">
                <p className="kpd-client-kicker">Client portal</p>
                <h1 id="kpd-client-title">{title}</h1>
                <p className="kpd-client-description">{description}</p>
                {children}
            </section>
        </div>
    </main>
);
