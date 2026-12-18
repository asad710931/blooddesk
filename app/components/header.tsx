import Link from "next/link";
import {FaUser,FaArrowLeft, FaCheck} from "react-icons/fa";
import {BiSolidDonateBlood,BiCalendarCheck} from "react-icons/bi";
import { JSX } from "react/jsx-runtime";
import Image from "next/image";

interface Header{
    icon?:JSX.Element;
    url?:string;
}
export const Header = ({icon,url='/'}:Header)=>{
    return (
          <div className='w-full max-w-[100%] bg-white dark:bg-slate-900 flex items-center justify-between fixed top-[0] p-4 left-[50%] translate-x-[-50%] z-99'>
               <button onClick={() => window.history.back()} className='mx-3'>{icon || <FaArrowLeft size={25} className="text-red-500 dark:text-white"/>}</button>
              <Image src="/mylogo.svg" alt="Blood Donation" width={30} height={35} className='mx-3'/>
            </div>
    );
}