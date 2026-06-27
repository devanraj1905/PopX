import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function Login() {
    const [password, setPassword] = useState('')
    const [checkpassword, setCheckpassword] = useState('')
    const [email, setEmail] = useState('')
    const [checkemail, setCheckEmail] = useState('')
    function handleLoginForm() {
        if (email.trim() === '') {
            setCheckEmail('Email is required')
            return false
        }
        else {
            setCheckEmail('')
        }
        if (password.trim() === '') {
            setCheckpassword('Password is required')
            return false

        }
        else {
            setCheckpassword('')
        }
    }
    return (
        <div>
            <div className='p-4'>
                <h2 className="fw-bold ">
                    Signin to your <br /> PopX account
                </h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, nostrum!</p>

                <div className='input-box  '>
                    <label className=''>Email Adderss <span className='require'>*</span></label>
                    <input type="email" className={`form-control ${checkemail ? 'is-invalid' : ''} `} onChange={(e) => setEmail(e.target.value)} placeholder='Enter Email' />
                    <small className='check-required'>{checkemail}</small>

                </div>
                <div className='input-box '>
                    <label className=''>Password<span className='require'>*</span> </label>
                    <input type="password" className={`form-control ${checkpassword ? 'is-invalid' : ''} `} onChange={(e) => setPassword(e.target.value)} placeholder='Enter Password' />
                    <small className='check-required'>{checkpassword}</small>

                </div>
                <div className='d-flex justify-content-center disabled'><button className="btn create-btn w-90 "  onClick={() =>handleLoginForm()}>
                    Login
                </button></div>
            </div>
        </div>

    )
}

