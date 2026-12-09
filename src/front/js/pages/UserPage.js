import { useFormLeave } from "../component/FormLeaveGuard";
import { AuthContext } from "../component/AuthProvider";
import React, { useState, useEffect, useContext, useRef } from "react";
import { CreateOrder } from "../component/CreateOrder";
import { UserCases } from "../component/UserCases";
import { Link, Navigate } from "react-router-dom";
import { SingleOrder } from "../component/SingleOrder";
import { ContactUs } from "../component/ContactUs";
import { UpdateAccountInfo } from "../component/UpdateAccountInfo";
import Logo from "../../img/kpd_logo_final.png";
import "../../styles/kpd-client-portal.css";




export const UserPage = props => {
    const formLeave = useFormLeave();
    const [page, setPage] = useState("home")
    const [firstNameLower, setFirstNameLower] =useState("")
    const [firstName, setFirstName] = useState(sessionStorage.getItem("firstName"))
    const [lastName, setLastName] = useState(sessionStorage.getItem("lastName"))
    const [email, setEmail] = useState(sessionStorage.getItem("email"))
    const [loggedIn, setLoggedIn] = useState(props.logState)
    const [caseId, setCaseId] = useState("")
    const [cases, setCases] = useState([{}])
    const [singleCaseId, setSingleCaseId] = useState("")
    const [address, setAddress] = useState("")
    const [license, setLicense] = useState("")
    const [practice, setPractice] = useState("")
    const [accessCookie, setAccessCookie] = useState("")
    const [doctors, setDoctors] = useState([])
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    
    

    let id = sessionStorage.getItem("id");
    const url = process.env.BACKEND_URL

    const { logout, account, signOut } = useContext(AuthContext);
    const [loadError, setLoadError] = useState("");
    const [draftError, setDraftError] = useState("");
    const [accountLoaded, setAccountLoaded] = useState(false);
    const preparing = useRef(false);

    function getCookie(name) {
        const cookies = document.cookie.split('; ');
        for (let cookie of cookies) {
            const [cookieName, cookieValue] = cookie.split('=');
            if (cookieName === name) {
                return cookieValue;
            }
        }
        return null; // Return null if cookie not found
    }





    useEffect(()=>{
        if (props.userPage !== page) formLeave.leave(() => setPage(props.userPage))
    },[props.userPage])
    
    async function readResponse(response) {
        if (response.status === 401 || response.status === 422) {
            logout("expired");
            throw new Error("Sign back in, then retry preparing your case.");
        }
        if (!response.ok) throw new Error("Unable to prepare your case. Please retry.");
        return response.json();
    }
    async function generateCase() {
        if (preparing.current) return;
        preparing.current = true;
        setDraftError("");
        try {
            const data = await readResponse(await fetch(`${url}/${account}/new_case`, {
                method:"POST", credentials:"include", signal:AbortSignal.timeout(15000),
                headers:{"Content-Type":"application/json", "X-CSRF-TOKEN":getCookie("csrf_access_token")}
            }));
            if (!data.id) throw new Error("No case number received. Please retry.");
            setCaseId(data.id);
        } catch (error) { setDraftError(error.message || "Unable to prepare case. Please retry."); }
        finally { preparing.current = false; }
    }
    async function loadAccount() {
        setLoadError("");
        try {
            const data = await readResponse(await fetch(`${url}/${account}`, {
                credentials:"include", signal:AbortSignal.timeout(15000)
            }));
            setDoctors(data.doctors || []);
            if (data.doctors && data.doctors.length === 1) setSelectedDoctor(data.doctors[0]);
            setEmail(data.email); setFirstName(data.fname.toUpperCase()); setFirstNameLower(data.fname);
            setLastName(data.lname); setLoggedIn(true); setAddress(data.address);
            setLicense(data.license); setPractice(data.practice); setAccountLoaded(true);
        } catch (error) { setLoadError(error.message || "Unable to load account. Please retry."); }
    }
    useEffect(()=>{ loadAccount(); }, []);

    function getCaseInfo(info){
        setCases([...cases, ...info])
        
        
    }
    
    function getPage(selected){
        if (selected !== page) formLeave.leave(() => setPage(selected))
    }
    
    function clearDraft(){
        setCaseId("");
    }

    function setSingleCaseID(id){
        setSingleCaseId(id)
        
    }



    
    const nav = [["home","Cases"],["create","Create a case"],["updateAccountInfo","Practice account"],["contactUs","Contact"]];
    const selectDoctor = doctors.length > 1 && !selectedDoctor;
    useEffect(() => {
        if (page === "create" && accountLoaded && !selectDoctor && !caseId) generateCase();
    }, [page, accountLoaded, selectDoctor]);
    const titles = { home: "Your cases", create: "Create a case", singleCase: "Case details", updateAccountInfo: "Account settings", contactUs: "Contact the lab" };
    const summaries = { home: "Find a case, check its status, or send new work to the lab.", singleCase: "Review the prescription and case notes.", updateAccountInfo: "Manage the practice address and submitting doctors.", contactUs: "Get help from the lab." };
    const doctor = selectedDoctor ? `Dr. ${selectedDoctor.fname} ${selectedDoctor.lname}` : firstNameLower ? `Dr. ${firstNameLower} ${lastName}` : "";
    if (!sessionStorage.getItem("id")) return <Navigate to="/" />;
    return (
        <main className="kpd-client-portal">
            <header className="kpd-portal-nav">
                <div className="kpd-portal-width kpd-portal-nav-inner">
                    <button className="kpd-portal-brand" onClick={() => getPage("home")}><img src={Logo} alt="KPD Dental Laboratories"/><span>Client portal</span></button>
                    <nav aria-label="Client portal">
                        {nav.map(([key,label]) => <button key={key} type="button" aria-current={page === key || (key === "home" && page === "singleCase") ? "page" : undefined} onClick={() => getPage(key)}>{label}</button>)}
                    </nav>
                    <button className="kpd-portal-logout" type="button" onClick={() => formLeave.leave(signOut)}>Log out</button>
                </div>
            </header>
            <section className="kpd-portal-hero" aria-labelledby="portal-heading">
                <div className="kpd-portal-width kpd-portal-hero-inner">
                    <div><p className="kpd-portal-kicker">Practice dashboard{doctor ? `  /  ${doctor}` : ""}</p><h1 id="portal-heading">{selectDoctor ? "Choose a doctor" : titles[page]}</h1>
                    <p>{selectDoctor ? "Use the doctor associated with the work you’re sending." : summaries[page]}</p></div>
                    <div className="kpd-portal-actions">
                        {doctors.length > 1 && selectedDoctor && <button className="kpd-portal-back" onClick={() => formLeave.leave(() => setSelectedDoctor(null))}>Switch doctor</button>}
                        {!selectDoctor && page === "home" && <button className="kpd-portal-primary" onClick={() => getPage("create")}>＋ Create a case</button>}
                        {!selectDoctor && page !== "home" && <button className="kpd-portal-back" onClick={() => getPage("home")}>← Back to cases</button>}
                    </div>
                </div>
            </section>
            <div className={`kpd-portal-width kpd-portal-body kpd-portal-view-${page}`}>
                {loadError && <div role="alert" className="kpd-portal-sheet">{loadError} <button onClick={loadAccount}>Retry</button></div>}
                {selectDoctor ? <section className="kpd-portal-sheet"><h2>Practice doctors</h2><div className="kpd-portal-actions">{doctors.map((d, index) => <button type="button" key={index} className="kpd-portal-primary" onClick={() => setSelectedDoctor(d)}>Dr. {d.fname} {d.lname}</button>)}</div></section>
                : page === "home" ? <UserCases handleGetPage={getPage} setSingleCaseID={setSingleCaseID}/>
                : page === "create" ? (caseId && accountLoaded ? <CreateOrder handleGetPage={getPage} practice={practice} getCase={clearDraft} caseId={caseId} selectedDoctor={selectedDoctor} fname={firstNameLower} lname={lastName}/> : draftError ? <div role="alert" className="kpd-portal-sheet">{draftError} <button type="button" onClick={generateCase}>Retry</button></div> : !loadError && <p role="status">Preparing your case…</p>)
                : page === "singleCase" ? <SingleOrder firstName={firstNameLower} lastName={lastName} license={license} address={address} singleCaseId={singleCaseId} handleGetPage={getPage} page={page}/>
                : page === "updateAccountInfo" && accountLoaded ? <UpdateAccountInfo firstName={firstNameLower} lastName={lastName} address={address} email={email} doctors={doctors} onAddressSaved={setAddress}/>
                : page === "contactUs" ? <ContactUs/>
                : null}
            </div>
        </main>
    );
};
