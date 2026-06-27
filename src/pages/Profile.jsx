import React from 'react'
import img from '../assets/image.png' 
import { useLocation } from 'react-router-dom'

export function Profile() {
    const {state} =useLocation()
  return (
    <div className='border-bottom'>
        <div className='p-3 border'><h2>Account Settings</h2></div>

        <div className='d-flex '>
            <img src={img} className='profile-img m-3' alt="" />
            <div className='p-3'><p className='m-0'>{state?.fullname|| "name"}</p><p className='m-0'>{state?.email||'@email.com'}</p></div>

        </div>
        <p className='p-2 text-secondary '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus tempore dolorum nemo ullam mollitia vero dolores ab quam accusamus. Facilis?</p>
    
    </div>
  )
}

