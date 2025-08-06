import React, { useState } from 'react'
import './Loginsignup.css'
import user_icon from '../assets/mobile.png'
import email_icon from '../assets/Email-Logo.png'
import password_icon from '../assets/password.png' 

const Loginsignup = () => {
    const[action,setAction]=useState("Signup");
  return (
    <div className='container'>
        <div className="header">
            <div className="text">{action}</div>
            <div className="underline"></div>
        </div>
        <div className="inputs">
            {action==='Login'?<div></div>:<div className="input">
            <img src={user_icon} alt="" />
            <input type ="text" placeholder='Name'/>
        </div>}
    
        <div className="input">
            <img src={email_icon} alt="" />
            <input type ="email" placeholder='Email Id'/>
        </div>
        <div className="input">
            <img src={password_icon} alt="" />
            <input type ="password" placeholder='password'/>
        </div>
        </div>
        {action==='Signup'?<div></div>:<div className="forgot-password">Lostpassword?<span>Click here</span></div>}
        
        <div className='submit-container'>
            <div className={action==="Login"?"submit gray":"submit"} onClick={()=>setAction("Signup")}>Signup</div>
             <div className={action==="Signup"?"submit gray":"submit"} onClick={()=>setAction("Login")}>Login</div>
        </div>
      
    </div>
  )
}

export default Loginsignup
