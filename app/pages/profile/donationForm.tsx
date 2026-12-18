'use client'
import { useState } from "react"
import { InputField } from "@/app/components/inputField"
import { MdClose } from "react-icons/md"
import { SelectOption } from "@/app/components/selectOption"


interface Donations{
  hospital:string|null,
  donation_type:any|null,
  donated_to:string|null,
  amount:number|null,
  donated_at:string|null,
  
}

export const DonationForm = ({ setDnForm = (_value: boolean) => {} }: { setDnForm?: (value: boolean) => void }) => {
  const [status,setStatus]=useState<string>('');
  const [donations,setDonation]=useState<Donations>({
  hospital:'',
  donation_type:'',
  donated_to:'',
  amount:450,
  donated_at:''}
)
  const handleSubmit=async()=>{
    
    if(!donations.hospital || !donations.donation_type || !donations.donated_to || !donations.amount || !donations.donated_at){
      setStatus('Please fill all the fields');
      return;
    }
      try {
        const response = await fetch('/api/donation',{
            method:'POST',
            headers:{
              'Content-Type':'application/json'
         },
        body:JSON.stringify(donations)
      });
      if(response.ok){
         const data = await response.json();
        setDnForm(false);
        window.location.reload();
      }else{
        setStatus('Adding Donations Failed');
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
          onClick={() => setDnForm(false)}>
          <MdClose size={20} color={'white'}/>
        </button>
        <h1 className="text-center text-xl font-bold">Add Record </h1>
        <InputField label={"Hospital/Place"} placeholder="Hospital/Dontation Place" type={"text"} value={donations.hospital ?? ''} onChange={(e)=>{setDonation({...donations,hospital:e.target.value})}} />
         <SelectOption disable={false} label={"Donation Type:"} options={['Blood','Plasma','Platelets']} value={donations.donation_type ?? ''} onChange={(e)=>{setDonation({...donations,donation_type:e.target.value})}}/>
         <InputField label={"Donated To"} placeholder={"Name of The Receiver"} type="text"  value={donations.donated_to ?? ''} onChange={(e)=>{setDonation({...donations,donated_to:e.target.value})}}/>
         <InputField label={"Amount : ML (MilliLiter)"} placeholder={"Amount)"} type={"number"} value={donations.amount?.toString() ?? ''} onChange={(e)=>{setDonation({...donations,amount:e.target.value === '' ? null : Number(e.target.value)})}}/>
        <InputField label={"Date"} type={"date"} value={donations.donated_at?? ''} placeholder="" onChange={(e)=>{setDonation({...donations,donated_at:e.target.value})}}/>
        <p>{status}</p>
        <button className=" w-full bg-red-500 text-white px-4 py-3.5 font-bold rounded hover:bg-red-600" onClick={() => handleSubmit()}>Save</button>
      </div>
      <div className=" fixed top-[0%] left-[0%] right-[0%] bottom-[0%] bg-black z-989 pb-10 opacity-78"> </div>

    </div>
   
   )
  }
            