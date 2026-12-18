'use client';
import Link from "next/link";
import NavBar from "@/app/components/nav";
import { Header } from "../../components/header";
import { useRouter } from "next/dist/client/components/navigation";
import { InputField } from "@/app/components/inputField";
import { BiPhone, BiReset } from "react-icons/bi";
import { useState } from "react";
import { json } from "stream/consumers";

// Example: How to access the data
interface passData {
  contact_number:string,
  email:string,
}


export default function Reset() {

  const [input,setInput]=useState<string>('');
  const [status,setStatus]=useState<string>('')
  // const [passData,setPassData]= useState<passData>({
  //   contact_number:'',
  //   email:''
  // })




  const handleSend=async()=>{
    const payloadData = input.includes('@')?{email:input.trim(),contact_number:''}:{email:'',contact_number:input.trim()};
    try {
      const response = await fetch('/api/reset',{
        method:'POST',
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(payloadData)
      })
       const res=await response.json();
      if(response.ok){
        setStatus('Thank You! Recovery Link will be Sent to Your Email/Phone Number Soon.');
      }else{
        setStatus(res.message);
      }
      
    } catch (error) {
       setStatus('Send failed')
    }
  }
    return (
        <main className='w-full h-auto bg-gray-100'>
          <Header/>
           <div className="w-full max-w-[600px] m-auto flex flex-col mt-30  p-5 py-20">
            <h1 className="text-[20px] my-10 flex gap-2 items-center"><BiReset/> Reset Your Password</h1>
            <InputField type="text" label="Email /Contact Number" placeholder="Write Email/Phone Number" value={input} onChange={(e)=>setInput(e.target.value)}/>
           <p className="text-sm my-2">{status}</p>
            <button 
              onClick={()=>handleSend()}
              className='flex items-center gap-2 text-sm font-semibold px-10 py-3 bg-red-500 p-2 rounded-sm text-white font-medium font-bold hover:bg-red-600 cursor-pointer'>Send Recovery link</button>
           </div>
          <NavBar/>
        </main>
    
    );
}
