import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
const asText = (v) => String(v ?? "");
const normalized = (v) => asText(v).trim().toLowerCase();
const label = (v) => normalized(v) === "manufacturing" ? "In production" : v || "Not set";
const open = (v) => !["shipped","closed","completed","cancelled","canceled"].includes(normalized(v));
const countSize = 20;
export const UserCases = ({ handleGetPage, setSingleCaseID }) => {
    const { account, logout } = useContext(AuthContext);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const [cases, setCases] = useState([]);
    const [offset, setOffset] = useState(0);
    const [pending, setPending] = useState(true);
    const [error, setError] = useState(false);
    const [retry, setRetry] = useState(0);
    useEffect(() => {
        if (!account) return;
        const request = new AbortController();
        setPending(true); setError(false); setCases([]);
        fetch(`${process.env.BACKEND_URL}/${account}/cases?view=summary`, { credentials:"include", signal:request.signal })
            .then(async response => {
                if (response.status === 401 || response.status === 422) { logout("expired"); return; }
                if (!response.ok) throw new Error("Cases unavailable");
                const rows = await response.json();
                if (!Array.isArray(rows)) throw new Error("Unexpected case list");
                if (!request.signal.aborted) setCases(rows.filter(row=>row?.name && row?.id != null));
            })
            .catch(() => { if (!request.signal.aborted) setError(true); })
            .finally(() => { if (!request.signal.aborted) setPending(false); });
        return () => request.abort();
    }, [account,retry,logout]);
    const applyFilter = (next) => { setFilter(next); setOffset(0); };
    const matches = cases.filter(c =>
        (filter === "all" || (filter === "open" ? open(c.status) : normalized(c.status) === filter))
        && [c.id,c.name,c.doctor_name].some(v=>normalized(v).includes(normalized(query))))
        .sort((a,b) => asText(b.id).localeCompare(asText(a.id),undefined,{numeric:true}));
    const metrics = [["open","Open cases","Not yet shipped or closed",c=>open(c.status)],["manufacturing","In production","Currently being made",c=>normalized(c.status)==="manufacturing"],["shipped","Shipped","Marked shipped by the lab",c=>normalized(c.status)==="shipped"]];
    const statuses = [...new Map(cases.filter(c=>c.status).map(c=>[normalized(c.status),c.status])).entries()];
    return <>
        <section className="kpd-portal-metrics" aria-label="Filter case summary">
            {metrics.map(([value,title,help,test]) => <button key={value} className="kpd-portal-metric" type="button" aria-pressed={filter===value} onClick={()=>applyFilter(filter===value?"all":value)}><b>{pending || error ? "–" : cases.filter(test).length}</b><span>{title}<small>{help}</small></span></button>)}
        </section>
        <section className="kpd-portal-sheet kpd-portal-cases" aria-labelledby="case-list-title">
            <div className="kpd-portal-table-head"><div><h2 id="case-list-title">Case list</h2><p>Open a case for more detail.</p></div><div className="kpd-portal-filters"><input type="search" aria-label="Search cases" placeholder="Patient name or case #" value={query} onChange={e=>{setQuery(e.target.value);setOffset(0);}}/><select aria-label="Filter by case status" value={filter} onChange={e=>applyFilter(e.target.value)}><option value="all">All statuses</option><option value="open">Open cases</option>{statuses.map(([value,name])=><option key={value} value={value}>{label(name)}</option>)}</select></div></div>
            {pending ? <p className="kpd-portal-notice" role="status">Loading cases…</p> : error ? <p role="alert" className="kpd-portal-notice">Couldn’t load cases. <button type="button" onClick={()=>setRetry(retry+1)}>Try again</button></p> : matches.length ? <>
            <div className="kpd-portal-row kpd-portal-column" aria-hidden="true"><span>Case #</span><span>Patient / restoration</span><span className="kpd-portal-doctor">Doctor</span><span>Status</span><span className="kpd-portal-date">Last updated</span><span/></div>
            {matches.slice(offset,offset+countSize).map(c=><button key={c.id} type="button" className="kpd-portal-row kpd-portal-case" onClick={()=>{setSingleCaseID(c.id);handleGetPage("singleCase");}}><strong>#{c.id}</strong><span className="kpd-portal-patient">{c.name}<small>{c.product}</small></span><span className="kpd-portal-doctor">{c.doctor_name}</span><span className="kpd-portal-badge" data-state={normalized(c.status)}>{label(c.status)}</span><span className="kpd-portal-date">{asText(c["update date"]).split(" ")[0]}</span><span aria-hidden="true">→</span></button>)}
            <div className="kpd-portal-page"><span role="status">{offset+1}–{Math.min(offset+countSize,matches.length)} of {matches.length} cases</span>{offset>0 && <button type="button" onClick={()=>setOffset(offset-countSize)}>Previous</button>}{offset+countSize<matches.length && <button type="button" onClick={()=>setOffset(offset+countSize)}>Next</button>}</div>
            </> : <p className="kpd-portal-notice" role="status">{(query||filter!=="all")?"No cases match this search or filter.":"No cases yet. Use Create a case to send your first one."}</p>}
        </section>
    </>;
};
