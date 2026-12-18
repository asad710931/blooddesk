import Link from 'next/link';
import { FcAddDatabase } from "react-icons/fc";
import { FaArrowLeft,FaHome,FaSearch,FaInfo,FaUser} from "react-icons/fa";

import { BiSolidDonateBlood,BiHome,BiSearch,BiUser,BiInfoCircle,BiMessage } from "react-icons/bi";
 
export default function NavBar() {

	return (
		<main className='font-display w-[100%]'>
				<div className='opacity-80 w-[340px] m-auto bg-gray-100 dark:bg-slate-900 dark:text-white mt-130 p-4 border-1 border-gray-300 
				 rounded-xl shadow-xl fixed bottom-[20px] left-[50%] translate-x-[-50%]
				  hover:opacity-100 active:opacity-100 focus:opacity-90 z-999'>
					<div className='flex justify-around'>
							<Link href="/" className='flex flex-col items-center font-bold uppercase text-[11px] hover:transition-transform duration-100 hover:scale-115 active:scale-115'  title="Home"><BiHome size={30} className="text-red-500 dark:text-white"/>Home</Link>
				        	<Link href="/pages/search/" className='flex flex-col items-center font-bold uppercase text-[11px]  hover:transition-transform duration-100 hover:scale-115 active:scale-115' title="Search"><BiSearch size={30} className="text-red-500 dark:text-white" />Search</Link>
				        	<Link href="/pages/message/" className='flex flex-col items-center font-bold uppercase text-[11px]  hover:transition-transform duration-100 hover:scale-115 active:scale-115' title="Requests"><BiMessage size={30} className="text-red-500 dark:text-white" />Requests</Link>
				        	<Link href="/pages/profile/" className='flex flex-col items-center font-bold uppercase text-[11px]  hover:transition-transform duration-100 hover:scale-115 active:scale-115' title="Profile"><BiUser size={30} className="text-red-500 dark:text-white"/>Profile</Link>
					</div>
				</div>
			
		</main>
	
	);
}
