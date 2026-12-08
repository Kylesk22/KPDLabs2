import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ClientAccessShell } from "./ClientAccessShell";

export const Login = props => {
    const [loggedIn, setLoggedIn] = useState(props.logState);
    const [id, setId] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);


    const url = process.env.BACKEND_URL
    let user;

    // useEffect(()=>{
    //     if (sessionStorage.getItem("id") === true) {           
    //         <Navigate to= {`/account/${sessionStorage.getItem("id")}`}> </Navigate>
            
    //     }
        
    // });

    function submitHandler(e){
        e.preventDefault();
        user = {
            email,
            password,
        }
        const options = {
            method:"POST",
            withCredntials: true,
            credentials: 'include',
            
            headers:{
                "Content-Type": "application/json",
                
            },
            body: JSON.stringify(user)
        }
        fetch(`${url}/login`, options)
        .then((res)=> {
            if (res.ok) {
                return res.json()
                .then((data)=>{
                    sessionStorage.setItem("id", data.id)
                    setId(data.id)
                    setLoggedIn(true);
                    props.updateLogState(true)
                });
            } else {
                return res.json()
                .then((body)=>{
                    console.log(body)
                    alert(body.message);
                });
            }
        })
        .catch((err)=> {
            console.log(err);
            alert(err); // Or display a more user-friendly message
        });
    }


    if (loggedIn) return <Navigate to={`/account/${sessionStorage.getItem("id")}`} />;
    return (
        <ClientAccessShell title="Welcome back" description="Log in to send a case or check its progress.">
            <form className="kpd-client-form" onSubmit={submitHandler}>
                <label htmlFor="userEmail">Email address</label>
                <input id="userEmail" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
                <label htmlFor="userPassword">Password</label>
                <div className="kpd-client-password">
                    <input id="userPassword" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type="button" aria-controls="userPassword" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                <Link className="kpd-client-recovery" to="/forgot">Forgot password?</Link>
                <button className="kpd-client-primary" type="submit">Log in <span aria-hidden="true">→</span></button>
            </form>
            <p className="kpd-client-switch">New to KPD? <Link to="/signup">Create an account</Link></p>
        </ClientAccessShell>
    );
};
