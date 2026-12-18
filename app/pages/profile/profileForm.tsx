'use client'
import { useEffect, useState } from "react"
import { InputField } from "@/app/components/inputField";
import { SelectOption } from "@/app/components/selectOption";
import { MdClose } from "react-icons/md";

interface formData {
    name: string;
    contact_number: string;
    email: string | null;
    blood_group: string;
    gender: string;
    address: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    visibility: string | null;
    dob:string|null;
}

export const ProfileForm = ({ setproForm = (_value: boolean) => {} }: { setproForm?: (value: boolean) => void }) => {
  const [status,setStatus]=useState<string>('')
  const [visibility,setVisibility]=useState<string>('yes')
  const [formData, setFormData] = useState<formData>({
    name: '',
    contact_number: '',
    email: '',
    blood_group: '',
    gender: '',
    address: '',
    city:'',
    state: '',
    country: '',
    visibility:'',
    dob:'',
  });


  //reading data from logined user data to check and work with current user
    useEffect(() => {
      // fetch user data from the API and update the formData state
      fetch('/api/users/user')
        .then((response) => response.json())
        .then((data) => {
            setFormData(data.data[0] || {}); // Assuming the API returns an array of user data, we take the first element
        })
        .catch((error) => console.error('Error fetching user data:', error)); 
    },[])
 // updating data of current user  
    const updateUserData=async()=>{

      try {
        const response = await fetch('/api/users/user',{
            method:'POST',
            headers:{
              'Content-Type':'application/json'
         },
        body:JSON.stringify(formData)
      });
      if(response.ok){
         const data = await response.json();
         console.log('Update Successful');
         setStatus('Your Data Updated');
         setTimeout(()=>{setStatus('');},3000);
      }else{
        setStatus('! update failed');
        setTimeout(()=>{setStatus('');},3000);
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
          onClick={() => setproForm(false)}>
          <MdClose size={20} color={'white'}/>
        </button>
        <h1 className="text-center text-xl font-bold">Complete Profile</h1>
        <div className="right-10 pt-10 p-2">
               <div className='flex gap-0 items-center bg-gray-100 mb-4 rounded-xl border-1 border-gray-400 overflow-hidden fixed top-25 right-0 right-5 max-w-[800px] m-auto z-10 py-[2px] px-[2px]'>
                    <p className="mx-2 dark:text-slate-500"><b>Visible for donation :  </b></p>
                     <button className={`px-4 py-1 rounded-l-lg ${formData.visibility==='yes' ? 'bg-red-700 text-white' : 'bg-gray-600 text-gray-200'}`} onClick={(e) => {setFormData({...formData,visibility:'yes'})}}>Yes</button>
                     <button className={`px-4 py-1 rounded-r-lg ${formData.visibility==='no' ? 'bg-red-700 text-white' : 'bg-gray-600 text-gray-200'}`} onClick={(e) => {setFormData({...formData,visibility:'no'})}}>No</button>
                </div>
        </div>

        <InputField disable={false} type="text" placeholder="Full Name" label="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        <InputField disable={false} type="text" placeholder="Write Email Address" label="Email (Required for Password Reset)" value={formData.email ?? ""} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
         <InputField disable={true} type="text" placeholder="Contact Number" label="Phone" value={formData.contact_number} onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })}  />
        <SelectOption disable={false} label={" Blood Group"} options={['A+','A-','B+','B-','AB+','AB-','O+','O-']} value={formData.blood_group} onChange={(e:any) => setFormData({ ...formData, blood_group:e.target.value })} />      
        <SelectOption disable={false} label={"Gender"} options={['Male','Female']} value={formData.gender} onChange={(e:any) => setFormData({ ...formData,gender: e.target.value })} />       
        <InputField disable={false} type="date" placeholder="DOB" label="Date of Birth" value={(formData.dob ?? "").split('T')[0]} onChange={(e)=> setFormData({ ...formData, dob:e.target.value })}  />
        <InputField disable={false} type="text" placeholder="Address" label="Address" value={formData.address ?? ""} onChange={(e)=> setFormData({ ...formData, address:e.target.value })}  />
        <InputField disable={false} type="text" placeholder="City" label="City/Sub-dist" value={formData.city ?? ""} onChange={(e)=> setFormData({ ...formData, city:e.target.value })} />
        <InputField disable={false} type="text" placeholder="State/Region" label="State/Region" value={formData.state ?? ""} onChange={(e)=> setFormData({ ...formData, state:e.target.value })} />
        <InputField disable={false} type="text" placeholder="Country" label="Country" value={formData.country ?? ""} onChange={(e)=> setFormData({ ...formData, country:e.target.value })} />

       {/*.<InputField type={"file"} label="Upload Image" value={''} onChange={(e)=> setFormData({ ...formData, image:e.target.value })} /> */} 
        <p className="font-semibold py-2 px-1"> {status}</p>

        <button className=" w-full bg-red-500 text-white px-4 py-3.5 font-bold rounded hover:bg-red-600" onClick={() => updateUserData() }>Save</button>
      </div>
      <div className=" fixed top-[0%] left-[0%] right-[0%] bottom-[0%] bg-black z-989 pb-10 opacity-90"> </div>

    </div>
   
   )
  }
            