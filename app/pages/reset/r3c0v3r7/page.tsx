'use client'
import { Header } from "@/app/components/header";
import NavBar from "@/app/components/nav";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MdPassword } from "react-icons/md";
import {useRouter} from 'next/navigation';
interface Data{
  uuid:string;
  password:string;
  password1:string;
}
export default function Recovery() {
  const router = useRouter();
    const [data,setData]=useState<Data>({uuid:'',password:'',password1:''})
    const [status,setStatus]=useState<string>('');
    const uid = useSearchParams().get('uuid')||'';
    useEffect(()=>{
     setData({...data,uuid:uid})
     if(!uid){
      router.push('/pages/account/')
      return;
     }

    },[])
    const handleChange = async()=>{
      if(data.password !== data.password1){
        setStatus('Make Sure Both Password Match');
        return;
      }
      if(data.password.length<6 && data.password1.length<6){
        setStatus('Make Sure more than six digit ');
      }
      const respons= await fetch('/api/reset/password',{
          method:"POST",
          headers:{
            "Content-Type":"Application/json"
          },
          body:JSON.stringify(data)
      })
      if(respons.ok){
        setStatus('Password Changed Successfully');
        window.location.href='./';
      }
    }
  return (
<div>
    <Header/>
    <div className="w-[100%] max-w-[600px] m-auto mt-30 p-5">
      <h1 className="text-lg font-semibold flex gap-2 my-10"><MdPassword size={28}/>Set an New Password</h1>

      <label>New Password</label><br/>
      <input type="password" 
          value={data.password??null}
          onChange={(e)=>setData({...data,password:e.target.value})}
          placeholder=" Min 6 digit( Numbers and Letters )" 
          className="w-[100%] border-2 px-2 py-2 rounded-sm my-2 focus:border-black" 
           />
       <label>Confirm Password</label><br/>
      <input type="password" 
          placeholder="Min 6 digit( Numbers and Letters )"
          className="w-[100%] border-2 px-2 py-2 rounded-sm my-2 focus:border-black" 
           value={data.password1??null}
           onChange={(e)=>setData({...data,password1:e.target.value})}/>
          <p>{status}</p>
      <button
          className="w-[100%] border-2 px-3 py-2 rounded-md mt-1 bg-red-500 text-white"
          onClick={()=>handleChange()}>Change Password</button>
    </div>
    <NavBar/>

    </div>
  );
}