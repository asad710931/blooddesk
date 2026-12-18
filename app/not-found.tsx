
'use client';
import Image from 'next/image';
import { Header } from '@/app/components/header';
import NavBar from '@/app/components/nav';
import React, { useState } from 'react';
export default function NotFound() {
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <Header/>
        <div className="flex flex-col items-center justify-center mt-0 text-gray-500 p-4 gap-4">
         <Image src="/mylogo.svg" alt="Blood Donation" width={130} height={130} className='mx-3'/>
          
          <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
          <p className="text-lg font-semibold">The page you are looking for does not exist.</p>
        </div>  
      <NavBar/>

    </div>
  );
}
