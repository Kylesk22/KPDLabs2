import React, { useContext, useState } from "react";
import SelectUSState from 'react-select-us-states'

import { Link, Navigate } from "react-router-dom";
import { Context } from "../store/appContext";
import { ClientAccessShell } from "../component/ClientAccessShell";

export const Signup = props => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [license, setLicense] = useState("")
    const [password, setPassword] = useState("")
    const [streetAddress, setStreetAddress] = useState("")
    const [city, setCity] = useState("")
    const [zip, setZip] = useState("")
    const [stateSelect, setStateSelect] = useState("AL")
    const [email, setEmail] = useState("")
    const [loggedIn, setLoggedIn] = useState(props.logState)
    const [ID, setID] = useState("")
    const [security1, setSecurity1] = useState("")
    const [security2, setSecurity2] = useState("")
    const [security1Answer, setSecurity1Answer] = useState("")
    const [security2Answer, setSecurity2Answer] = useState("")
    const { store, actions } = useContext(Context);
    

    const url = process.env.BACKEND_URL
    let newUser;

    function submitHandler(e){
        if (security1 === "" || security2 === "")
            {alert("Please select Security Questions!")
            e.preventDefault()}
        else {
        e.preventDefault();
        newUser = {
            firstName,
            lastName,
            license,
            "address": `${streetAddress}, ${city}, ${stateSelect}, ${zip}`,
            email,
            password,
            security1,
            security2,
            security1Answer,
            security2Answer
        }
        const options = {
            method:"POST",
            headers:{
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.DIGITALOCEAN_TOKEN}`
            },
            body: JSON.stringify(newUser)
        }
        fetch(`${url}/signup`, options)
        .then((res)=> {
            if (res.ok) {
                return res.json()
                .then((data)=>{

                    // sessionStorage.setItem("email", email);
                    // sessionStorage.setItem("firstName", data.fname);
                    // sessionStorage.setItem("lastName", data.lname);
                    sessionStorage.setItem("id", data.id)
                    setLoggedIn(true);
                    props.updateLogState(true)
                    
                })}
            return(res.json())
            .then((body)=>{alert(body.message)})
            
            })
       
        .catch((err)=> {
            console.log(err);
    })
    }}
    

    

    if (loggedIn) return <Navigate to={`/account/${sessionStorage.getItem("id")}`} />;
    const questions = [
        "What is the name of your first pet?", "What is the city or town where you were born?",
        "What is the name of your favorite childhood teacher?", "What is the make and model of your first car?",
        "What is the name of the street you grew up on?", "What is your favorite book or movie?",
        "What is your favorite food or restaurant?", "What is the name of your maternal grandmother?"
    ];
    const field = (id, label, value, setter, autoComplete, type = "text") => (
        <div className="kpd-client-field">
            <label htmlFor={id}>{label}</label>
            <input id={id} type={type} value={value} onChange={(e) => setter(e.target.value)} autoComplete={autoComplete} required />
        </div>
    );
    const recovery = (n, question, setQuestion, answer, setAnswer) => (
        <div className="kpd-client-recovery-group">
            <label htmlFor={`security${n}`}>Security question {n}</label>
            <select id={`security${n}`} value={question} onChange={(e) => setQuestion(e.target.value)} required>
                <option value="">Choose a question</option>
                {questions.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
            {field(`security${n}Answer`, `Answer ${n}`, answer, setAnswer, "off")}
        </div>
    );
    return (
        <ClientAccessShell signup title="Create an account" description="Set up your dental practice’s access to the KPD client portal.">
            <p className="kpd-client-switch kpd-client-switch--top">Already a KPD client? <Link to="/login">Log in</Link></p>
            <form className="kpd-client-form kpd-client-register" onSubmit={submitHandler}>
                <fieldset>
                    <legend>Practice details</legend>
                    <div className="kpd-client-fields">
                        {field("firstName", "First name", firstName, setFirstName, "given-name")}
                        {field("lastName", "Last name", lastName, setLastName, "family-name")}
                        {field("license", "License number", license, setLicense)}
                        {field("streetAddress", "Street address", streetAddress, setStreetAddress, "street-address")}
                        {field("city", "City", city, setCity, "address-level2")}
                        <div className="kpd-client-location">
                            <div className="kpd-client-field">
                                <label htmlFor="stateSelect">State</label>
                                <SelectUSState id="stateSelect" className="kpd-client-state" required value={stateSelect} onChange={(value) => setStateSelect(value)} />
                            </div>
                            {field("zip", "ZIP code", zip, setZip, "postal-code")}
                        </div>
                    </div>
                </fieldset>
                <fieldset>
                    <legend>Sign-in details</legend>
                    <div className="kpd-client-fields">
                        {field("userEmail", "Email address", email, setEmail, "email", "email")}
                        {field("userPassword", "Password", password, setPassword, "new-password", "password")}
                    </div>
                </fieldset>
                <fieldset>
                    <legend>Account recovery</legend>
                    <p className="kpd-client-hint">Choose two security questions to help recover your account.</p>
                    <div className="kpd-client-fields">
                        {recovery(1, security1, setSecurity1, security1Answer, setSecurity1Answer)}
                        {recovery(2, security2, setSecurity2, security2Answer, setSecurity2Answer)}
                    </div>
                </fieldset>
                <button className="kpd-client-primary" type="submit">Create an account <span aria-hidden="true">→</span></button>
            </form>
        </ClientAccessShell>
    );
};
