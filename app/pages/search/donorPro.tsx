'use client'
import { MdMail, MdPhone, MdLocationOn, MdBloodtype } from "react-icons/md";
import { BiUser } from "react-icons/bi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { IoCloseCircle } from "react-icons/io5";
import Image from "next/image";
interface Donors {
  name: string;
  contact_number: string;
  blood_group: string;
  email: string;
  city: string;
  state: string;
  country: string;
  created_at?: Date;
  img_url?: string;
  verify:string; 
}

export const DonorInfo = ({
  name = "Donor",
  contact_number = "098989",
  city,
  blood_group = "A+",
  email,
  state,
  country,
  img_url,
  verify,
}: Donors) => {
  return (
    <div className="w-full max-w-sm mx-auto bg-white dark:bg-slate-700 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200/80 dark:border-slate-800">
      
      {/* Top Gradient Accent Banner */}
      <div className="h-24  relative z-[-9]">
        {/* Top-Right Blood Group Badge */}
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm text-rose-600 dark:text-rose-400 font-extrabold text-sm px-3 py-1 rounded-full shadow-sm">
          <MdBloodtype className="text-base" />
          {blood_group}
        </span>
      </div>

      {/* Card Body */}
      <div className="px-5 sm:px-6 pb-6 z-1">
        
        {/* Overlapping Profile Avatar */}
        <div className="flex flex-col items-center text-center -mt-14 relative z-10">
          {img_url===null||'' ? (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white dark:border-slate-900 shadow-md bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
              <BiUser className="w-12 h-12 sm:w-14 sm:h-14" />
            </div>

          ) : (

              <Image  
               src={`/uploads/profile/${img_url}`} 
               width={100} height={100} 
               className="w-50 h-auto rounded-md mb-2" alt="Profile Picture"
               />
            
          )}

          {/* Name & Blood Group Subtitle */}
 
          <h2 className="mt-3 text-lg sm:text-xl font-bold text-slate-800 dark:text-white tracking-tight line-clamp-1 capitalize">
            {name}
          </h2>
          <p className="mt-1 mb-3 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-3 py-0.5 rounded-full">
            Blood Group: {blood_group}
          </p>
              {verify==='1'?(<p className="text-sm bg-green-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><RiVerifiedBadgeFill size={16} color="white"/>Verified</p>):
                  (<p  className="text-sm bg-red-500 px-1.5 text-gray-100 rounded-md flex items-center gap-1 font-bold"><IoCloseCircle size={16}/>Verified</p>)}
                              

        </div>

        {/* Location Card */}
        <div className="my-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2.5 text-center">
          <MdLocationOn className="text-rose-500 shrink-0 text-xl" />
          <div className="text-sm leading-snug">
            <p className="text-slate-700 dark:text-slate-200 font-medium">
              {[city, state].filter(Boolean).join(", ") || "Location not specified"}
            </p>
            {country && (
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                {country}
              </p>
            )}
          </div>
        </div>

        {/* Responsive Action Buttons (Stacked on tiny screens, side-by-side on sm+) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          <a
            href={`tel:${contact_number}`}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 text-sm shadow-sm shadow-indigo-600/20"
          >
            <MdPhone className="text-base shrink-0" />
            <span>Call</span>
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 active:scale-[0.98] text-slate-800 dark:text-slate-200 font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 text-sm border border-slate-200/70 dark:border-slate-700"
          >
            <MdMail className="text-base shrink-0" />
            <span>Mail</span>
          </a>
        </div>

      </div>
    </div>
  );
};
