'use client';
import Link from "next/link";
import Image from "next/image";
import html2canvas from 'html2canvas'; // Resolves to html2canvas-pro
import { jsPDF } from 'jspdf';
import CirleInfo from '@/app/components/canvas';
import {FaCheck, FaUserEdit} from "react-icons/fa";
import {BiSolidDonateBlood,BiCalendarCheck, BiEdit,BiAddToQueue,BiInfoCircle, BiUser, BiLogOut, BiCard} from "react-icons/bi";
import { FcAddDatabase} from "react-icons/fc";
import NavBar from "@/app/components/nav";
import { ProfileForm } from "./profileForm";
import { DonationForm } from "./donationForm";
import { useState, useEffect,useRef, type ReactNode } from "react";
import { Header } from "../../components/header";
import { useRouter } from "next/dist/client/components/navigation";
import DonorCard from "../../components/card";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { IoCloseCircle } from "react-icons/io5";
import PhotoUploader from "./imgUpload"

// Example: How to access the data
interface BloodDonationData {
  donation_type: string;
  place_of_donation: string;
  donated_to: string;
  amount: number;
  donated_at: string;
  status: string;
  added_at:string;
}
export default function Profile() {
  const targetRef = useRef<HTMLDivElement>(null);
  	const [user, setUser] = useState<{ isLoggedIn: boolean; data: any }>({ isLoggedIn: false, data: {} });
    const [loading,setLoading]=useState<boolean>(false);
    const [bloodDonationIntel, setBloodDonationIntel] = useState<BloodDonationData[]>([]);
    const [proForm,setproForm]=useState(false);
    const [dnForm,setDnForm]=useState(false);
    const [card,setCard]=useState(false);
    const [uploader,setUploader]=useState(false);
    const [photo, setPhoto] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    const router = useRouter();

    useEffect(() => {
 

    // Clean up memory when component unmounts or photo changes
    console.log("Fetching user and blood donation data...");
      try {
        //api/donation/count
        setLoading(true)
        fetch('/api/users/user').then((type)=>type.json()).then((user)=>{setUser(user);setLoading(false)}).catch((err)=>{console.error("Error fetching user data:", err);});
        // Fetch the blood donation data from the API
        fetch('/api/donation')
            .then((response) => response.json())
            .then((data) => setBloodDonationIntel(data || []))
            .catch((error) =>{ console.error('Error fetching blood donation data:', error);setBloodDonationIntel([]);});
            console.log(bloodDonationIntel)            
          
      } catch (error) {
        setBloodDonationIntel([])
        
      }
       if (!photo) {
      setPhotoPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(photo);
    setPhotoPreview(objectUrl);

          return () => URL.revokeObjectURL(objectUrl);

    },[photo]);

    const donationType = bloodDonationIntel[0]?.donation_type;

    const days = donationType === 'Blood' ? 121
              : donationType === 'Plasma' ? 29
              : donationType === 'Platelets' ? 9
              : 0;

    const handleSaveProfile=()=>{setproForm(true)}
    const handleSaveDonation=()=>{setDnForm(true)}
    const handleLogout = () => {
      // Clear the user state and any authentication tokens or cookies
    	fetch('/api/auth/logout')
      .then((type)=>type.json())
      .then((user)=>{
        setUser({ isLoggedIn: false, data: {} });
        router.push('/pages/account/');})
      .catch((err)=>{console.error("Error fetching user data:", err);});
    };

const handleDownloadPDF = async () => {
  if (!targetRef.current) return;

  const canvas = await html2canvas(targetRef.current, {
    scale: 2,
    useCORS: true,
  });

const imgData = canvas.toDataURL('image/png');

const pdf = new jsPDF({
  orientation: 'portrait',
  unit: 'in',
  format: [8.27, 11.69], // Standard A4
});

// Preserve exact aspect ratio from the captured canvas
const imgWidth = 7.58; // Full width for front + back side-by-side (or 3.75 for single side)
const imgHeight = (canvas.height * imgWidth) / canvas.width;

// Center horizontally on A4 (8.27in wide) with a 0.5in top margin
const xOffset = (8.27 - imgWidth) / 2;
const yOffset = 0.5;

pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);
pdf.save('donor-card.pdf');

}
const imageSrc = photoPreview|| `/uploads/profile/${user?.data?.[0]?.img_url}`;


    return (
       <main className='w-full min-h-screen h-auto bg-gray-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100'>
  <Header />
  {!loading?(
     <div className='max-w-[850px] m-auto my-20 px-3 sm:px-0'>
    {/* Top Profile & Donation Tracker Card */}
    <div className='flex justify-around pt-5 pb-5 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-lg mt-0 mb-3 shadow-sm'>
      <div className='chirt flex flex-col items-center justify-between border-b-3 border-red-300 dark:border-red-500/60 p-2 rounded-lg gap-2'>
        <CirleInfo
          bloodGivenDate={
            bloodDonationIntel?.[0]?.donated_at
              ? bloodDonationIntel[0].donated_at.split('T')[0]
              : '2026-11-05'
          }
          daysToWait={days}
        />         {user.isLoggedIn? user?.data[0]?.verify==='1'?(<p className="text-sm bg-green-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold">
                      <RiVerifiedBadgeFill size={16} color="white"/>Verified</p>):
                    ( <p 
                       className="text-sm bg-red-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"
                        onClick={() => router.push(`/pages/verify?uuid=${user.data[0]?.uuid}`)}
                        >
                      <IoCloseCircle size={16}/> Click To Verified 
                      </p>
                    ):''}

                         
        <p className='text-lg font-bold text-red-500'>Keep Track</p>
      </div>
      <div className='flex flex-col items-center justify-center border-b-3 border-red-300 dark:border-red-500/60 p-2 rounded-lg gap-1'>
        <div className='box-center text-gray-500 dark:text-slate-300'>
          {(!user.isLoggedIn)||user.data[0]?.img_url===null||user.data[0]?.img_url===''?(
            <div onClick={()=>{user.isLoggedIn? setUploader(true): ''}} className="flex flex-col items-center">
               <FaUserEdit size={90} title="Edit Picture" className="text-gray-400 hover:text-gray-700"
               />
            </div>
          ):(
            <div onClick={()=>{setUploader(true)}}>
             <Image  src={imageSrc} width={100} height={100} className="w-35 h-auto max-h-35 rounded-xl" alt="Profile Picture"/>

            </div>
          )}
        </div>
        <div className='flex flex items-center justify-center gap-1'>
          <span className='flex justify-center text-sm items-center gap-1 px-2.5 py-0.5 rounded-md bg-gray-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold'>
            {bloodDonationIntel.length} <BiSolidDonateBlood size={15} color='red' />
          </span>
          <h1 className='text-lg font-semibold text-slate-900 dark:text-white text-center'>
            {user.isLoggedIn ? user.data[0]?.name : 'Guest'}
          </h1>


       
        </div>

        {user.isLoggedIn ? (
          <div className='flex gap-1 p-1 bg-gray-300 dark:bg-slate-800 border border-transparent dark:border-slate-700 rounded-lg mt-1'>
            <button
              onClick={handleSaveProfile}
              className='flex items-center gap-1 text-sm px-3.5 py-2.5 bg-red-500 p-2 rounded-sm text-white font-bold hover:bg-red-600 cursor-pointer transition-colors'
            >
              <BiEdit size={15} />
              <p className='font-bold'>Edit Profile</p>
            </button>
            <button
              onClick={handleLogout}
              className='flex items-center gap-1 text-sm px-2 py-1 bg-red-500 p-2 rounded-sm text-white font-bold hover:bg-red-600 cursor-pointer transition-colors'
            >
              <BiLogOut size={17} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => router.push('/pages/account/')}
            className='flex items-center gap-2 text-sm px-10 py-3 bg-red-500 p-2 rounded-sm text-white font-bold hover:bg-red-600 cursor-pointer transition-colors mt-1'
          >
            <BiUser size={15} />
            <p className='font-bold'>Log In</p>
          </button>
        )}
      </div> 
    </div>

    {/* Donor Card Section */}
    {user.isLoggedIn && user.data[0]?.verify==='1'? (
      <div className='flex flex-col p-3 bg-gray-200 dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-sm mb-5'>
        <button
          type='button'
          onClick={() => {
            setCard(!card);
          }}
          className='w-50 flex items-center gap-1 text-sm px-3.5 py-2.5 bg-slate-600 dark:bg-slate-700 p-2 rounded-sm text-white font-bold hover:bg-slate-700 dark:hover:bg-slate-600 cursor-pointer transition-colors'
        >
          <BiCard size={15} /> <p className='font-bold'>Get Donor Card</p>
        </button>

        {card && (
          <div>
            <div className='w-full overflow-x-scroll py-5'>
              <div  
               ref={targetRef}             

              style={{
              }}
              className="inline-block w-[800px]">
                <DonorCard   
                  name={user.data[0]?.name}
                  bloodGroup={user.data[0]?.blood_group}
                  contact={user.data[0]?.contact_number}
                  uuid={user.data[0]?.uuid}
                />
              </div>
            </div>
            <button
              type='button'
              onClick={handleDownloadPDF}
              className='w-50 flex items-center gap-1 text-sm px-3.5 py-2.5 bg-slate-600 dark:bg-slate-700 p-2 rounded-sm text-white font-bold hover:bg-slate-700 dark:hover:bg-slate-600 cursor-pointer transition-colors'
            >
              Download As PDF
            </button>
          </div>
        )}
      </div>
    ) : (

       <div >
           {user.isLoggedIn?(<div className=" flex flex-col justify-center items-center gap mb-4">
             <p className='text-red-500 text-center mb-3 font-semibold p-2 text-sm'>
             To Get Donor Card By Verifing your document with your details(Name and blood group).
             </p>
          <button
          className="w-50 text-sm bg-green-500 px-3 py-2 text-gray-100 text-center rounded-md font-bold"
            onClick={() => router.push(`/pages/verify?uuid=${user.data[0]?.uuid}`)}
            >
          Let Start Verification
          </button>
           </div>):('')}
       </div>


    )}

    {/* List of Donations Header */}
    <div className='flex justify-between items-center p-3 bg-gray-200 dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-sm mb-5'>
      <h1 className='text-xl font-bold text-slate-800 dark:text-white'>List of Donations</h1>

      <Link href='info/' className='text-blue-500 hover:underline'>
        <BiInfoCircle size={30} color='green' />
      </Link>
      {user.isLoggedIn ? (
        <button
          type='button'
          onClick={handleSaveDonation}
          className='text-slate-800 dark:text-slate-200 hover:opacity-80 transition-opacity'
        >
          <BiAddToQueue title={'Add New Donation info'} size={30} />
        </button>
      ) : (
        <button
          type='button'
          onClick={() => router.push('/pages/account/')}
          className='text-slate-800 dark:text-slate-200 hover:opacity-80 transition-opacity'
        >
          <BiAddToQueue title={'Add New Donation info'} size={30} />
        </button>
      )}
    </div>
   
    {/* Donation Records List */}
    <div>
      {!bloodDonationIntel || bloodDonationIntel.length === 0 ? (
        <div className='flex flex-col items-center justify-center mt-10 text-center'>
          <FcAddDatabase size={100} />
          <p className='text-lg font-bold mt-2 text-slate-800 dark:text-white'>
            No Donation Records Found
          </p>
          <p className='text-gray-500 dark:text-slate-400'>
            You haven&apos;t added any donation records yet.
          </p>
        </div>
      ) : (
        bloodDonationIntel.map((donation, index) => (
          <article
            key={index}
            className='rounded-lg bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 p-4 mt-2 shadow-sm text-slate-700 dark:text-slate-300'
          >
            <div className='flex justify-between'>
              <div>
                <h2 className='font-bold text-slate-900 dark:text-white'>
                  {donation.place_of_donation}
                </h2>
                <p>Date : {donation.donated_at.split('T')[0]}</p>
                <p>Donated to : {donation.donated_to}</p>
                <p>Type: ({donation.donation_type})</p>
                <p>Volume: {donation.amount} ml</p>
              </div>
              <span>
                {donation.status === 'done' ? (
                  <div>
                    <FaCheck title='Done' size={25} color='#15bb33' />
                  </div>
                ) : (
                  <div>
                    <BiCalendarCheck title='Scheduled' size={30} color='red' />
                  </div>
                )}
              </span>
            </div>
          </article>
        ))
      )}
    </div>
     </div>
  ):( 
     <div className="flex items-center justify-center space-x-1.5 py-4">
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce" />
    </div>)}

  <div className='w-[100%] mb-30'></div>

  {proForm ? (
    <>
      <ProfileForm setproForm={setproForm} />
      <div className='w-[100%] mb-205'></div>
    </>
  ) : (
    ''
  )}
  {dnForm ? (
    <>
      <DonationForm setDnForm={setDnForm} />
      <div className='w-[100%] mb-140'></div>
    </>
  ) : (
    ''
  )}

   <PhotoUploader
        label="Upload Photo"
        isOpen={uploader}
        onClose={() => {setUploader(false); router.refresh()}}
        onFileSelect={(file) => setPhoto(file)}
        uuid={user?.data?.[0]?.uuid??''}
      />

  <NavBar />
</main>  
    );
}
