
'use client';

import {useQRCode} from 'next-qrcode';
import { useRef } from 'react';
interface DonorCardProps {
  name: string;
  bloodGroup: string;
  contact: string;
  uuid: string;
  ref?: React.RefObject<HTMLDivElement>;
}
export default function DonorCard({name, bloodGroup, contact, uuid }: DonorCardProps) {
  const url='https://blooddesk.vercel.app/'
  const { SVG } = useQRCode();
//bg-linear-to-r from-red-700 via-pink-500 to-red-600
  return (


<div className="card flex gap-1 capitalize" ref={null}>
  <div
    className="font-side flex flex-col justify-around w-[3.75in] h-[2.25in] m-auto px-0 py-3 rounded-xl shadow-lg"
    style={{
      backgroundImage: "linear-gradient(to right, #c10007, #f6339a, #e7000b)", lineHeight: "-4.5",
    }}
  >
    <p className="text-lg font-semibold px-1.5 ml-5 w-28 text-center text-top rounded-sm text-shadow-md"
    style={{color: "#ffffff", lineHeight: "-2.5", padding: "0.20rem", borderRadius: "0.25rem", textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)"}}
     >
      Donor Card
    </p>
    <div className="text-center flex justify-around items-center">
      <div className="flex flex-col justify-center items-start">
        <h1 className="text-sm text-[#ffffff] font-bold mb-0">
          Name : {name}
        </h1>
        <h1 className="text-sm text-[#ffffff] font-bold mb-0">
          Blood Group : {bloodGroup}
        </h1>
        <h1 className="text-sm text-[#ffffff] font-bold mb-0">
          Contact : {contact}
        </h1>
      </div>
      <div className="flex flex-col justify-center items-center mt-5">
        <SVG
          text={`${url}/pages/donor?uuid=${uuid}`}
          options={{
            margin: 2,
            width: 90,
            color: {
              dark: "#fefefe",
              light: "#00000077",
            },
          }}
        />
        <h1 className="text-xs text-[#ffffff] font-bold mb-0">
          Verify and More.
        </h1>
      </div>
    </div>
    <div className=" flex text-[#ffffff] text-xs font-semibold mt-1 text-center justify-center items-center text-shadow-md">
      <a
        href="https://donordesk.com.bd"
        className="lowercase px-0 rounded mt-2.5 inline-block h-6 text-center justify-center items-center"
        // style={{borderRadius:"0.25rem",backgroundColor:'white', color: "#196cf2",textShadow: "1px 1px 2px rgb(255, 255, 255)",paddingBottom:"0.25em", paddingTop:"0.0em", lineHeight: "1" }}
      >
        https://donordesk.com.bd
      </a>
    </div>
  </div>

  <div
    className="back-side flex flex-col justify-between w-[3.75in] h-[2.25in] m-auto px-6 py-5 rounded-xl shadow-lg"
    style={{
      backgroundImage: "linear-gradient(to right, #c10007, #f6339a, #e7000b)",
    }}
  >
    <div className="text-center items-center justify-center">
      <h1 className="text-sm text-[#ffffff] font-bold mb-0 text-center">
        Recovery Link
      </h1>
      <div className="flex flex-col justify-center items-center mt-2">
        <SVG
          text={`${url}/pages/reset/r3c0v3r7?uuid=${uuid}`}
          options={{
            margin: 2,
            width: 90,
            color: {
              dark: "#fefefe",
              light: "#00000077",
            },
          }}
        />
      </div>
    </div>
    <div className="text-center text-[#ffffff] text-xs font-semibold mt-5">
      <p className="space-0">
        Warning : Don't share this QR code with anyone.
      </p>
    <div className=" flex text-[#ffffff] text-xs font-semibold mt-1 text-center justify-center items-center text-shadow-md">
      <a
        href="https://donordesk.com.bd"
        className="lowercase px-0 rounded mt-2.5 inline-block h-6 text-center justify-center items-center"
        // style={{borderRadius:"0.25rem",backgroundColor:'white', color: "#196cf2",textShadow: "1px 1px 2px rgb(255, 255, 255)",paddingBottom:"0.25em", paddingTop:"0.0em", lineHeight: "1" }}
      >
        https://donordesk.com.bd
      </a>
    </div>
    </div>
  </div>
</div>




  );
}
