
'use client'
import { BiMessage, BiPhone,BiLoader,BiRefresh, BiUser} from "react-icons/bi";
import { DataLoading} from '@/app/components/dataLoading';
import { useEffect, useState } from "react";
import MsgItem from "./msg";

interface BloodRequest{
  id:number;
  message:string;
  request_from:string;
  contact_number:string;
  blood_group:string;
  location:string;
  needby:string;
}


export default function Recived() {
    const [user, setUser] = useState<{ isLoggedIn: boolean; data: any }>({ isLoggedIn: false, data: {} });
   const [BloodRequest, setBloodRequest] = useState<BloodRequest[]>([]);
   const [loading,setLoading]=useState<Boolean>(true)
   useEffect(()=>{
      try {

        fetch('/api/users/user').then((type)=>type.json()).then((user)=>{setUser(user)}).catch((err)=>{console.error("Error fetching user data:", err);});
         
        fetch('/api/request')
            .then((response) => response.json())
            .then((data) => {
               setBloodRequest(data || []);
               setLoading(false)
            })
            .catch((error) =>{ 
               console.error('Error fetching blood request data:', error);
               setBloodRequest([]);
               setLoading(false);
            });
            console.log(BloodRequest)            
          
      } catch (error) {
        setBloodRequest([])
        
      }
   },[])
    return (
            <div className="w-[100%] max-w-[760px] m-auto bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 p-4 rounded-lg text-slate-800 dark:text-slate-100">
               {loading ? (
                  <div className="flex flex-col items-center justify-center ">
                     <DataLoading />
                     <DataLoading />
                     <DataLoading />
                     <DataLoading />
                  </div>
               ) : Array.isArray(BloodRequest) && BloodRequest.length > 0 ? (
                           <div className="mt-10">{BloodRequest.map((request, index) => (
                              <MsgItem key={request.id || index} request={request} username={user.data[0]?.name} />
                           ))}</div>
               ) : (
                  <div className="flex flex-col items-center justify-center mt-30 text-gray-500 dark:text-slate-400 p-4 rounded-lg text-center">
                     <BiMessage size={100} className="text-gray-400 dark:text-slate-600" />
                     <p className="text-lg font-bold mt-2 text-slate-800 dark:text-white">
                     No Request Records Found
                     </p>
                     <p className="text-gray-500 dark:text-slate-400">
                     You haven&apos;t received any requests yet.
                     </p>
                  </div>
               )}
            </div>

    );
}
