
'use client'

import NavBar from "@/app/components/nav";
import { BiMessage, BiPhone,BiLoader,BiRefresh, BiUser, BiMap, BiTime, BiInfoSquare, BiSolidInfoCircle, BiNote, BiBold, BiImport} from "react-icons/bi";
import { Header } from "@/app/components/header";
import { useEffect, useState } from "react";
import { RequestForm } from "./messagForm";
import { FaRegSquare, FaUser } from "react-icons/fa";
import { MdBloodtype } from "react-icons/md";

interface BloodRequest{
  id:number,
  message:string,
  request_from:string,
  contact_number:string,
  blood_group:string,
  location:string,
  needby:string,
}

interface requestPros{
  request:BloodRequest;
  username:string;
}

export default function MsgItem({request:{id,message,request_from,contact_number,blood_group,location,needby},username}:requestPros) {
 if(request_from===username){
  request_from='You'
 }
    return (
       <div
  key={id}
  className="requsts px-5 py-5 text-gray-800 dark:text-slate-100 bg-gray-100 dark:bg-slate-800/80 flex border border-gray-300 dark:border-slate-700 justify-between items-center gap-5 rounded-lg mt-5 border-t-4 border-t-red-400 dark:border-t-red-500 shadow-sm"
>
  <div>
    <div className="gap-0 pb-1 text-md font-semibold tracking-tight text-slate-900 dark:text-white flex items-center">
      <FaUser size={13} className="text-slate-600 dark:text-slate-400 shrink-0 mr-1" />
      <span> {request_from} </span>
      <MdBloodtype size={16} className="ml-2 text-red-500"/>
      <span className="text-red-600 dark:text-red-400 font-bold">{blood_group}</span>
    </div>

    <p className="mb-2 text-gray-700 dark:text-slate-300 flex items-center gap-1.5 text-sm">
      {/* <BiNote size={14} className="text-slate-500 dark:text-slate-400 shrink-0" /> */}
      <span className="text-sm font-semibold p-2 border-[0.1px] rounded-md">{message}</span>
    </p>

    <div className="text-sm flex flex gap-1.5 justify-between flex-wrap items-center font-bold text-gray-700 dark:text-slate-300">
     <div className="flex items-center gap-1.5  py-1 px-2 bg-gray-200 rounded-sm dark:text-black">
         <BiMap size={14} className="" />
         <p>{location}</p>
     </div>

     <div className="flex items-center gap-1.5  py-1 px-2 bg-gray-200 rounded-sm dark:text-black">
         <BiTime size={14} className="" />
         <p>{needby.split('T')[0]}</p>
      </div>

    </div>
  </div>

  <div>
    <a
      href={`tel:${contact_number}`}
      className="flex items-center justify-center p-2.5 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-gray-200 dark:border-slate-700 hover:bg-red-500 hover:text-white dark:hover:bg-red-500 transition-colors shadow-sm"
      title={`Call ${request_from}`}
    >
      <BiPhone size={24} />
    </a>
  </div>
</div>



    );
}
