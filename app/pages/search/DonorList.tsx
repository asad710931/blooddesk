import { BiCheckCircle, BiUser, BiUserX } from "react-icons/bi";
import { FaCircleCheck } from "react-icons/fa6";
import { IoCloseCircle } from "react-icons/io5";
import { MdCall } from "react-icons/md";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import Image from "next/image";

interface Donor {
    name: string;
    contact_number: string;
    state: string;
    blood_group: string;
    img_url:string;
    verify:string;

    onClick: React.MouseEventHandler<HTMLDivElement>;
}
export const DonerList = ({name,contact_number,state,blood_group,img_url,verify,onClick}: Donor) => {
  return (
    <div className="flex justify-between items-center gap-2 p-4 bg-white text-slate-800 dark:bg-slate-600 dark:text-white rounded-lg shadow-sm mt-4 border border-blue-300 hover: bg-slate-200 transition duration-300">

        <div className="flex gap-2 items-center" onClick={onClick}>
            <div className="flex flex-col justify-center items-center">
                {img_url===null||''?(<BiUser size={60} color="white" className="p-3 rounded-full bg-gray-300 mb-2" />):
                ( 
                 <div>
                   <Image  src={`/uploads/profile/${img_url}`} width={100} height={100} className="w-20 h-auto rounded-md mb-2" alt="Profile Picture"/>
                </div>
                )}
                            {verify==='1'?(<p className="text-sm bg-green-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><RiVerifiedBadgeFill size={16} color="white"/>Verified</p>):
                            (<p  className="text-sm bg-red-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><IoCloseCircle size={16}/>Verified</p>)}
                    </div>
            <div className="flex flex-col gap-0 justify-center">
                <span className="font-bold capitalize flex gap-1 text-sm"><p>{name}</p> <p className="bg-red-300 text-white px-1 rounded-sm">{blood_group}</p></span>
                <span className="text-gray-500 uppercase">{state}</span>
                <span className="font-bold text-sm">{contact_number}</span>
            </div>
        </div>
        <a href={`tel:${contact_number}`}>
            <MdCall size={45} className="flex items-center justify-center p-2.5 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-gray-200 dark:border-slate-700 hover:bg-red-500 hover:text-white dark:hover:bg-red-500 transition-colors shadow-sm"
/>
            </a>
    </div>
  );
};
