import React, { useContext, useState, useEffect } from "react";
import SelectUSState from 'react-select-us-states'

import { Link, Navigate } from "react-router-dom";
import Crowns from "../../img/pexels-cottonbro-studio-6502306.jpg"
import { Context } from "../store/appContext";


export const UpdateAccountInfo = props => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [password, setPassword] = useState("")
    const [backendAdd, setBackendAdd] = useState(String(props.address ?? "").split(",").map(part => part.trim()))
    const [streetAddress, setStreetAddress] = useState(backendAdd[0])
    const [city, setCity] = useState(backendAdd[1])
    const [stateSelect, setStateSelect] = useState(backendAdd[2])
    const [zip, setZip] = useState(backendAdd[3])
    const [email, setEmail] = useState("")
    const [loggedIn, setLoggedIn] = useState(props.logState)
    const [ID, setID] = useState("")
    const [editStreet, setEditStreet] = useState(false)
    const [editCity, setEditCity] = useState(false)
    const [editState, setEditState] = useState(false)
    const [editZip, setEditZip] = useState(false)
    let id = sessionStorage.getItem("id");
    const [doctors, setDoctors] = useState(props.doctors || [])
    const [newDoctorFname, setNewDoctorFname] = useState("")
    const [newDoctorLname, setNewDoctorLname] = useState("")
    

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

    const url = process.env.BACKEND_URL
    let newUser;

    function submitHandler(e){
       
        
        
        e.preventDefault();
        newUser = {
            "address": [streetAddress, city, stateSelect, zip].map(part => String(part ?? "").trim()).join(", "),
        }
        const options = {
            method:"PUT",
            credentials: 'include',
            headers:{
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": getCookie("csrf_access_token"),
            },
            body: JSON.stringify(newUser)
        }
        fetch(`${url}/${id}/updateAccount`, options)
        .then((res)=> {
            if (res.ok) {
                return res.json()
                .then((data)=>{
                    props.onAddressSaved?.(newUser.address);
                    alert(data.message)
                })}
            
            })
       
        .catch((err)=> {
            console.log(err);
            alert("Error updating address")
    })
    }
     useEffect(()=>{
        console.log(props.address)
        console.log(backendAdd)
    })

    useEffect(() => {
    if (props.doctors && props.doctors.length > 0) {
        setDoctors(props.doctors)
    }
}, [props.doctors])

    const addDoctor = () => {
        if (!newDoctorFname || !newDoctorLname) {
            alert("Please enter both first and last name")
            return
        }
        const updated = [...doctors, { fname: newDoctorFname, lname: newDoctorLname }]
        setDoctors(updated)
        setNewDoctorFname("")
        setNewDoctorLname("")
        saveDoctors(updated)
    }

    const removeDoctor = (index) => {
        const updated = doctors.filter((_, i) => i !== index)
        setDoctors(updated)
        saveDoctors(updated)
    }

    const saveDoctors = (doctorList) => {
        const options = {
            method: "PUT",
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": getCookie("csrf_access_token"),
            },
            body: JSON.stringify({ doctors: doctorList })
        }
        fetch(`${url}/account/${id}/doctors`, options)
            .then(res => res.json())
            .then(data => alert(data.message))
            .catch(err => console.log(err))
    }
    
    const input = (label, name, value, setValue, opts = {}) => <label htmlFor={name}>{label}<input className="form-control" id={name} value={value ?? ""} onChange={e => setValue(e.target.value)} required {...opts}/></label>;
    return <div className="kpd-portal-settings">
        <form className="kpd-portal-sheet" onSubmit={submitHandler}>
            <h2>Practice address</h2><p>Use the address your practice wants the lab to keep on file.</p>
            <div className="kpd-portal-fields">
                {input("Street address","practice-street",streetAddress,setStreetAddress)}
                {input("City","practice-city",city,setCity)}
                {input("State","practice-state",stateSelect,setStateSelect,{ maxLength:2, pattern:"[A-Za-z]{2}" })}
                {input("ZIP code","practice-zip",zip,setZip,{ maxLength:10, autoComplete:"postal-code" })}
            </div>
            <button type="submit" className="btn btn-primary">Save address</button>
        </form>
        <section className="kpd-portal-sheet" aria-labelledby="portal-doctors">
            <h2 id="portal-doctors">Manage doctors</h2><p>Keep the list of doctors who submit cases for this practice up to date.</p>
            <ul className="kpd-portal-doctors">{doctors.map((doctor, index) => <li key={index}><span>Dr. {doctor.fname} {doctor.lname}</span><button type="button" className="kpd-portal-remove" onClick={() => removeDoctor(index)} aria-label={`Remove Dr. ${doctor.fname} ${doctor.lname}`}>Remove</button></li>)}</ul>
            <form onSubmit={e=>{e.preventDefault();addDoctor();}}>
                <div className="kpd-portal-fields">
                    {input("Doctor first name","doctor-first",newDoctorFname,setNewDoctorFname)}
                    {input("Doctor last name","doctor-last",newDoctorLname,setNewDoctorLname)}
                </div>
                <button type="submit" className="btn btn-primary">Add doctor</button>
            </form>
        </section>
    </div>;
};
