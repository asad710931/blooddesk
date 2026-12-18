'use client'
import { Header } from "@/app/components/header";
import NavBar from "@/app/components/nav";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MdClose, MdLocationPin } from "react-icons/md";
import {useRouter} from 'next/navigation';
import { BiDonateBlood, BiUser} from "react-icons/bi";
import { FaRegClock } from "react-icons/fa";
import { PiDropHalfBottomFill } from "react-icons/pi";
import { FaCircleCheck } from "react-icons/fa6";
import { IoCloseCircle } from "react-icons/io5";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import Image from "next/image";
type Donation = {
  donated_at?: string | null;
  amount?: number | string;
  place_of_donation?: string;
};

export default function Recovery() {
  const router = useRouter();
  const [user, setUser] = useState<{ isLoggedIn: boolean; data: any }>({ isLoggedIn: false, data: {} });
  const [donation, setDonation] = useState<Donation[]>([]);
  const [bloodML, setBloodML] = useState<number>(0);

     const uuid = useSearchParams().get('uuid')||'';

    useEffect(() => {
      if (!uuid) {
        router.push('/pages/account/')
        return;
      }
  //get user data from api/users/getUser1on1
      const getDonorData = async () => {
        const respons = await fetch('/api/users/getUser1on1', {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ uuid })
        })

        if (respons.ok) {
          const data = await respons.json();
          setUser(data);
        }
      }
  //
   const getDonationData = async () => {
        const respons = await fetch('/api/donation/get121', {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ uuid })
        })

        if (respons.ok) {
          const data = await respons.json();
          setBloodML(data.reduce((total: number, item: any) => total + (Number(item.amount) || 0), 0));
          setDonation(data);
        }
      }
      getDonorData();
      getDonationData();
    }, [router, uuid])

    console.log("User data:", user);
    console.log("Donation data:", donation.length);

  return (
     <div className="w-[100%] min-h-[100vh] text-slate-800 bg-[#f5f5f5] dark:bg-slate-800 dark:text:white dark:border-white">
        <Header/>

        <div className="w-[100%] max-w-[800px] m-auto mt-20 p-5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-lg shadow-sm font-semibold">
  
  {/* Donor Information Section */}
  <div className="mb-4 pt-0 py-2 rounded-lg font-normal text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">
    <p className="text-xl font-bold text-center bg-gray-200 dark:bg-slate-800 text-slate-800 dark:text-white p-1.5 rounded-lg">
      Donor Information
    </p>

    <div className="flex items-center justify-evenly mt-2 px-2 font-semibold text-gray-700 dark:text-slate-200 max-sm:flex-col">
      <div className="w-1/2 p-3 shadow-sm m-1 rounded-sm bg-white dark:bg-slate-800/70 border border-transparent dark:border-slate-700 max-sm:w-full">
        {user.data.length === 0 ? (
          <p className="text-red-500 flex items-center gap-2">
            <BiUser size={20} /> No Donor Found
          </p>
        ) : (
          <div className="text-green-500 flex items-center gap-2">
            <BiUser size={25} /> 
               {user.data[0]?.verify==='1'?
               (<span className="text-sm bg-green-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><RiVerifiedBadgeFill size={18}/>Verified </span>):
               (<span className="text-sm bg-red-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><IoCloseCircle size={18}/>Verified</span>)
               }
                <p>Donor Found</p>               
          </div>
        )}
      </div>

      <div className="w-1/2 p-3 shadow-sm m-1 rounded-sm bg-white dark:bg-slate-800/70 border border-transparent dark:border-slate-700 max-sm:w-full">
        {user.data.length === 0 ? (
          <p className="text-red-500 flex items-center gap-2">
            <MdLocationPin size={20} /> Not Found
          </p>
        ) : (
          <p className="text-green-500 flex items-center gap-2">
            <MdLocationPin size={25} />
            {user.data[0]?.state}, {user.data[0]?.country || 'N/A'}
          </p>
        )}
      </div>
      
    </div>

    <div className="flex items-center justify-evenly mt-0 px-2 font-semibold text-gray-700 dark:text-slate-200 max-sm:flex-col">
      <div className="w-1/2 p-3 shadow-sm m-1 rounded-sm bg-white dark:bg-slate-800/70 border border-transparent dark:border-slate-700 max-sm:w-full">
        {donation.length === 0 ? (
          <p className="text-red-500 flex items-center gap-2">
            <BiDonateBlood size={20} /> Not Found
          </p>
        ) : (
          <p className="text-green-500 flex items-center gap-2">
            <BiDonateBlood size={25} /> Donated : {donation.length} Times
          </p>
        )}
      </div>

      <div className="w-1/2 p-3 shadow-sm m-1 rounded-sm bg-white dark:bg-slate-800/70 border border-transparent dark:border-slate-700 max-sm:w-full">
        {donation.length === 0 ? (
          <p className="text-red-500 flex items-center gap-2">
            <PiDropHalfBottomFill size={20} /> Not Found
          </p>
        ) : (
          <p className="text-green-500 flex items-center gap-2">
            <PiDropHalfBottomFill size={25} /> Total : {bloodML} ml
          </p>
        )}
      </div>

      {/* <div className="w-1/2 p-3 shadow-sm m-1 rounded-sm bg-white dark:bg-slate-800/70 border border-transparent dark:border-slate-700 max-sm:w-full">{donation.length===0?(<p className="text-red-500 flex items-center gap-2"><FaRegClock size={20}/> Not Found </p>) : (<p className="text-green-500 flex items-center gap-2"><FaRegClock size={25}/> Last Donated : {donation[0]?.donated_at ? new Date(donation[0].donated_at).toISOString().split('T')[0] : 'N/A'}</p>)}</div> */}
    </div>
  </div>

  {/* Personal Details Section */}
  <div className="mb-4 pt-0 py-2 px-0 rounded-lg font-normal text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">
    <h1 className="text-lg font-bold text-center bg-gray-200 dark:bg-slate-800 text-slate-800 dark:text-white p-1.5 rounded-lg">
      Personal Details
    </h1>

    <div className="my-2 flex items-center justify-center bg-white dark:bg-slate-900 p-4 rounded-lg">
     {user.data[0]?.img_url===null||''||uuid.length<=35 ? (
                 <div className="w-35 h-35 sm:w-28 sm:h-28 rounded-full border-4 border-white dark:border-slate-900 shadow-md bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                   <BiUser className="" size={100} />
                 </div>
     
               ) : (
                   <Image  
                    src={`/uploads/profile/${user.data[0]?.img_url}`} 
                    width={100} height={100} 
                    className="w-80 h-auto rounded-md mb-2" alt="Profile Picture"
                    />
                 
               )}
    </div>

    <div className="mb-1 flex items-center gap-2 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>Name : {user.data[0]?.name || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>Email : {user.data[0]?.email || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>Phone : {user.data[0]?.contact_number || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>Blood Group : {user.data[0]?.blood_group || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>Gender : {user.data[0]?.gender || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>DOB : {user.data[0]?.dob?.split('T')[0] || 'N/A'}</p>
    </div>
    <div className="mb-1 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200">
      <p>
        Address : {user.data[0]?.address || ''}, {user.data[0]?.city || ''},{' '}
        {user.data[0]?.state || ''}
      </p>
    </div>
  </div>

  {/* Donation History Section */}
  <div className="w-[100%] m-auto mt-4 p-0 text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-lg shadow-sm font-semibold">
    {donation.length > 0 ? (
      <>
        <p className="text-xl font-bold text-center bg-gray-200 dark:bg-slate-800 text-slate-800 dark:text-white p-1.5 rounded-md mb-2">
          Donation History
        </p>
        {donation.map((donationItem: any, index: number) => (
          <div
            key={index}
            className="mb-2 bg-white dark:bg-slate-800/60 p-4 rounded-lg border border-gray-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-normal"
          >
            <p>Location : {donationItem.place_of_donation}</p>
            <p>
              Date : {new Date(donationItem.donated_at).toISOString().split('T')[0]}
            </p>
          </div>
        ))}
      </>
    ) : (
      <p className="text-red-500 flex items-center gap-1">
        <MdClose size={20} /> No donations found
      </p>
    )}
  </div>
</div>

        <div className="mt-40"></div>
        <NavBar/>
    </div>
  );
}