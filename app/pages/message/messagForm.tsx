'use client'
import { useState } from "react"
import { InputField } from "@/app/components/inputField"
import { MdClose } from "react-icons/md"
import { SelectOption } from "@/app/components/selectOption"


interface BloodRequest{
  message:string,
  request_from:string,
  contact_number:string,
  blood_group:string,
  location:string,
  needby:string,
}

export const RequestForm = ({ setForm = (_value: boolean) => {} }: { setForm?: (value: boolean) => void }) => {
  const [status,setStatus]=useState<string>('');
  const [BloodRequest,setBloodRequest]=useState<BloodRequest>({
  message:'',
  request_from:'',
  contact_number:'',
  blood_group:'',
  location:'',
  needby:'',
}
)
  const handleSubmit=async()=>{
    if(BloodRequest.blood_group===''||BloodRequest.message===''||BloodRequest.location===''||BloodRequest.needby===''){
      setStatus('Fill up All the Fields');
      return;
    }
      try {
        const response = await fetch('/api/request',{
            method:'POST',
            headers:{
              'Content-Type':'application/json'
         },
        body:JSON.stringify(BloodRequest)
      });
        if(response.ok){
          const data = await response.json();
           setForm(false);
           //window.location.reload();
         }else{
          setStatus('Sending Request Failed');
         }
      } catch (error) {
        setStatus('error occured ')
      }
  }
  
  return (
    <div>
       <div className="w-full max-w-[650px] bg-white dark:bg-slate-800 p-5 rounded-lg shadow-lg absolute z-990 top-[10%] left-[50%] translate-x-[-50%] overflow-y-auto my-4">
        <button 
          className="p-[10px] bg-red-600 rounded-full"
          onClick={() => setForm(false)}>
          <MdClose size={20} color={'white'}/>
        </button>
        <h1 className="text-center text-xl font-bold">Send A Request</h1>
        <p className="text-sm text-center ">( This Request will recieved by same Blood group ) </p>
        <InputField label={"Location"} placeholder="Type city or provice" type={"text"} value={BloodRequest.location ?? ''} onChange={(e)=>{setBloodRequest({...BloodRequest,location:e.target.value})}} />
         <SelectOption disable={false} label={" Request Blood Group"} options={['A+','A-','B+','B-','AB+','AB-','O+','O-']} value={BloodRequest.blood_group ?? ''} onChange={(e)=>{setBloodRequest({...BloodRequest,blood_group:e.target.value})}} />      

           <label className="block text-slate-700 dark:text-white font-bold mb-2 flex"> Write Mini Massage</label>
           <textarea id="request" className="border-2 dark:border-gray-100 w-full h-20 p-2 focus:border-2 border-black" placeholder="Need whole blood for pregnant patient at CMC" value={BloodRequest.message ?? ''} onChange={(e)=>{setBloodRequest({...BloodRequest,message:e.target.value})}}/>

         <InputField label={"Need By"} type={"date"} placeholder="" value={BloodRequest.needby ?? ''} onChange={(e)=>{setBloodRequest({...BloodRequest,needby:e.target.value})}}/>
        <p>{status}</p>
        <button className=" w-full bg-red-500 text-white px-4 py-3.5 font-bold rounded hover:bg-red-600" onClick={() => handleSubmit()}>Send Request</button>
      </div>
      <div className=" fixed top-[0%] left-[0%] right-[0%] bottom-[0%] bg-black z-989 pb-10 opacity-78"> </div>
    </div>
   )
  }
            