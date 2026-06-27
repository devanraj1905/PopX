import React from 'react'
import { useNavigate } from 'react-router-dom'


export function Home() {
    const navigate=useNavigate()

    
    return (
    <div className="d-flex flex-column justify-content-end p-4 vh-100">
    <div>
        <h3 className="fw-bold">Welcome to PopX</h3>

        <p className="home-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="d-grid gap-2 mt-4">
            <button className="fw-bold btn create-btn" onClick={()=>navigate('/signup')}>
                Create Account
            </button>

            <button className="fw-bold btn login-btn" onClick={()=>{navigate('/login')}}>
                Already Registered? Login
            </button>
        </div>
    </div>
</div>
    )
}
