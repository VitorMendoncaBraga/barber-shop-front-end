import React from 'react'
import { Outlet } from 'react-router-dom'
import Logo from '../assets/images/barbershop-logo-barber-shop-logo-sem-fundo.png'

export function AuthLayout() {
  return (
    <div className='flex min-h-screen '>
        <div className='bg-gray-300 h-screen w-0 md:w-5/10 flex justify-center items-center  '>
            <img src={Logo} alt="" />
        </div>
        <Outlet />
    </div>
  )
}

