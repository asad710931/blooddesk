
'use client'
import {useEffect, useState} from "react";
import { useRouter } from "next/navigation";
import NavBar from '../../components/nav';
import { Header } from '../../components/header';
import { SingUp } from './signup';
import { LogIn } from './logIn';
export default function Home() {

    const [activeComponent, setActiveComponent] = useState('');
    return (
        <main className='flex flex-col items-center justify-center min-h-screen bg-gray-100 text-slate-800 dark:bg-slate-950 dark:text-white'>
            <Header/>
                  <div className='font-display w-[100%] max-w-[650px] m-auto mt-20 mb-30 px-[2%] py-5 pb-15 rounded-xl'>
                         {activeComponent === 'signup' ? <SingUp/> : <LogIn/>}
                         {activeComponent !== 'signup'? <div className='flex gap-2 mt-4'> <p>Don't have an account ?</p>
                         <button className='text-blue-500' onClick={() => setActiveComponent('signup')}> Sign Up</button></div>: 
                         <div className='flex gap-2 mt-4'> <p>I already have an account ?</p><button className='text-blue-500' onClick={() => setActiveComponent('login')}> Log In</button></div>}

                    </div>
                <NavBar/>
    
            
        </main>
    
    );
}
