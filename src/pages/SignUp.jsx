import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function SignUp() {
  
  const navigate=useNavigate('')

  const [checkname,setCheckName]=useState('')
  const [password,setPassword]=useState('')
  const [checkpassword,setCheckpassword]=useState('')
  const [email,setEmail]=useState('')
  const [checkemail,setCheckEmail]=useState('')
  const [fullname,setFullname]=useState('')
  const [phone,setPhone]=useState('')
  const [checkphone,setCheckPhone]=useState('')
  const [company,setComapny]=useState('')
  const [checkcompany,setCheckComapny]=useState('')

  function handleForm(){
    if(fullname.trim()===''){
      setCheckName('Name is required')
      return false
    }else{
      setCheckName('')
    }
    if(phone.trim()===''){
        setCheckPhone('Phone Number is required')
          return false
        
    }else{
      setCheckPhone('')
    }
    if(email.trim()===''){
      setCheckEmail('Email is required')  
      return false  }
      else{
        setCheckEmail('')
      }
    if(password.trim()===''){
      setCheckpassword('Password is required')
        return false

    }
    else{
      setCheckpassword('')
    }
      if(company.trim()===''){
        setCheckComapny('Company name is required')
          return false
      }
      else{
        setCheckComapny('')
      }
      return true
  }
  return (
    <div className='p-2 d-flex flex-column vh-100' >
         <h2 className="fw-bold ">
        Create your <br /> PopX account
      </h2>

      <div className='p-2 '>
        <div className='input-box'>
        <label className=''>Full Name <span className='require'>*</span></label>
        <input type="text" className={`form-control ${checkname?'is-invalid':''} `} value={fullname}  onChange={(e)=>setFullname(e.target.value)}  placeholder='Enter Full Name' />
        <small className='check-required'>{checkname}</small>

      </div>
      <div className='input-box'>
        <label className=''>Phone Number <span className='require'>*</span></label>
        <input type="number"  className={`form-control ${checkphone?'is-invalid':''} `}  onChange={(e)=>setPhone(e.target.value)} placeholder='Enter Phone Number' />
     <small className='check-required'>{checkphone}</small>
      </div>
      <div className='input-box  '>
        <label className=''>Email <span className='require'>*</span></label>
        <input type="email"  className={`form-control ${checkemail?'is-invalid':''} `}   onChange={(e)=>setEmail(e.target.value)}  placeholder='Enter Email' />
        <small className='check-required'>{checkemail}</small>

      </div>
      <div className='input-box '>
        <label className=''>Password<span className='require'>*</span> </label>
        <input type="password" className={`form-control ${checkpassword?'is-invalid':''} `}  onChange={(e)=>setPassword(e.target.value)}  placeholder='Enter Password' />
        <small className='check-required'>{checkpassword}</small>

      </div>
      <div className='input-box '>
        <label className=''>Company Name <span className='require'>*</span></label>
        <input type="text" className={`form-control ${checkcompany?'is-invalid':''} `}   onChange={(e)=>setComapny(e.target.value)}  placeholder='Enter Company Name' />
        <small className='check-required'>{checkcompany}</small>
      </div>
      <div className="mt-3">
        <p className="fw-semibold my-2">
          Are you an Agency?<span className="required">*</span>
        </p>

        <div className="d-flex gap-4">
          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="agency"
              id="yes"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="yes">
              Yes
            </label>
          </div>

          <div className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="agency"
              id="no"
            />
            <label className="form-check-label" htmlFor="no">
              No
            </label>
          </div>
        </div>
      </div>

      <div className='btn-container'><button className="btn create-btn w-90 " onClick={()=>{if(handleForm()){navigate('/profile',{state:{fullname,email}})}}}>
        Create Account
      </button></div>
      </div>
    </div>

  )
}

