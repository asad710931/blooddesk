'use client'
import NavBar from "@/app/components/nav"
import { BiMessage, BiPhone,BiLoader,BiRefresh, BiUser, BiArrowFromBottom, BiArrowToBottom} from "react-icons/bi";
import { Header } from "@/app/components/header";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RequestForm } from "./messagForm";
import Recived from "./receive";
import Send from "./send";
import { FaArrowRightArrowLeft } from "react-icons/fa6";

interface BloodRequest{
  message:string,
  request_from:string,
  contact_number:string,
  blood_group:string,
  location:string,
  needby:string,
}
export default function Message() {
   const [user, setUser] = useState<{ isLoggedIn: boolean; data: any }>({ isLoggedIn: false, data: {} });
   const [loading,setLoading]=useState<boolean>(false);
   const [dnForm,setForm]=useState<boolean>(false);
   const [requestView,setRequestView] = useState<string>('receive');
   const router = useRouter();
   useEffect(()=>{
      try {
        setLoading(true);
        fetch('/api/users/user').then((type)=>type.json()).then((user)=>{
          setUser(user);setLoading(false)}).catch((err)=>{console.error("Error fetching user data:", err);});
         } catch (error) {
        
      }
   },[])

         const handleReload=()=>{
         window.location.reload()

         }
      const handleRequest=()=>{
            setForm(true);
         }

	return (
      
		// <main className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
      // <Header/>
      //       <div className="flex justify-between bg-white items-center mb-0 p-8 shadow-md fixed w-full top-[60px] py-3 max-w-[full] left-[50%] translate-x-[-50%] z-8">
      //           <h1 className="text-xl font-bold text-gray-500 flex gap-2"><BiMessage color="gray"  size={30}/> All Requests</h1>
      //          <button className="" onClick={()=>handleReload()}><BiRefresh size={30} color="black"/></button>
      //       </div>
      //     {user.isLoggedIn? (
      //       <div className="w-[100%] max-w-[760px] m-auto bg-white">
      //        <div className="mt-0 p-1 fixed left-[50%] translate-x-[-50%] bg-gray-300 rounded-lg top-33">
      //          <div className=" flex z-7 gap-3  bg-gray-200">
      //           <button className={`${requestView==='send'?'bg-red-500 text-white':'bg-white text-black'}  px-8 py-2  flex gap-3 items-center rounded-lg`} onClick={()=>setRequestView('send')}><BiArrowFromBottom/>Send</button>
      //          <FaArrowRightArrowLeft  className="flex self-center"/>
      //           <button className={`${requestView==='recived'?'bg-red-500 text-white':'bg-white text-black'}  px-8 py-2  flex gap-3 items-center rounded-lg`} onClick={()=>setRequestView('recived')}><BiArrowToBottom/>Recived</button>
      //          </div>
      //       </div>
      //       <div className="mt-40"></div>
		//      {requestView==='send'?(<Send/>):(<Recived/>)}
      //       <div className="bg-green-500 fixed p-1  bottom-30 right-[5%] rounded-md shadow-lg" onClick={()=>handleRequest()}>
      //       <button className="flex" ><BiMessage size={40} color={'white'} /></button> 
      //      </div>
      //     {dnForm?(<RequestForm setForm={setForm}/>):''}

      //     <div className='mb-90'></div>
      //      </div>):(
      //     <div className="w-full flex flex-col justify-center items-center gap-2 mt-0">
      //             <BiUser size={55}/>
      //             <h1>Please Log In to Send or Receive Requests</h1>
      //             <button onClick={()=>router.push('/pages/account/')} className='flex items-center gap-2 text-sm px-10 py-3 bg-red-500 p-2 rounded-sm text-white font-medium font-bold hover:bg-red-600 cursor-pointer'><BiUser size={15}/><p className="font-bold">Log In</p></button>
      //       </div>)}
         
		//  <NavBar/>
		// </main>
<main className='flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100'>
  <Header />

  {/* Fixed Top Bar */}
  <div className='flex justify-between bg-white dark:bg-slate-900 border-b border-transparent dark:border-slate-800 items-center mb-0 p-8 shadow-md fixed w-full top-[60px] py-3 max-w-[full] left-[50%] translate-x-[-50%] z-8'>
    <h1 className='text-xl font-bold text-gray-500 dark:text-slate-300 flex items-center gap-2'>
      <BiMessage className='text-gray-500 dark:text-slate-400' size={30} /> All Requests
    </h1>
    <button
      className='text-black dark:text-white hover:opacity-80 transition-opacity'
      onClick={() => handleReload()}
    >
      <BiRefresh size={30} />
    </button>
  </div>
{!loading?(
      <div className='w-[100%] max-w-[760px]'>

  {user.isLoggedIn ? (
    <div className='w-[100%] max-w-[760px] m-auto bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-xl'>
      
      {/* Fixed Send / Received Toggle Switcher */}
      <div className='mt-0 p-1 fixed left-[50%] translate-x-[-50%] bg-gray-300 dark:bg-slate-800 border border-transparent dark:border-slate-700 rounded-lg top-33 z-10 shadow-sm'>
        <div className='flex z-7 gap-3 bg-gray-200 dark:bg-slate-800 rounded-lg'>
          <button
            className={`${
              requestView === 'send'
                ? 'bg-red-500 text-white'
                : 'bg-white dark:bg-slate-900 text-black dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700'
            } px-8 py-2 flex gap-3 items-center rounded-lg transition-colors`}
            onClick={() => setRequestView('send')}
          >
            <BiArrowFromBottom />
            Send
          </button>

          <FaArrowRightArrowLeft className='flex self-center text-slate-600 dark:text-slate-400' />

          <button
            className={`${
              requestView === 'receive'
                ? 'bg-red-500 text-white'
                : 'bg-white dark:bg-slate-900 text-black dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700'
            } px-8 py-2 flex gap-3 items-center rounded-lg transition-colors`}
            onClick={() => setRequestView('receive')}
          >
            <BiArrowToBottom />
            Recived
          </button>
        </div>
      </div>

      <div className='mt-40'></div>

      {requestView === 'send' ? <Send /> : <Recived />}

      {/* Floating Green Action Button */}
      <div
        className='bg-green-500 hover:bg-green-600 fixed p-1 bottom-30 right-[5%] rounded-md shadow-lg cursor-pointer transition-colors'
        onClick={() => handleRequest()}
      >
        <button className='flex'>
          <BiMessage size={40} color={'white'} />
        </button>
      </div>

      {dnForm ? <RequestForm setForm={setForm} /> : ''}

      <div className='mb-90'></div>
    </div>
  ) : (
    /* Logged Out State */
    <div className='w-full flex flex-col justify-center items-center py-15 px-5 gap-3 mt-0 text-slate-800 dark:text-slate-200'>
      <BiUser size={55} className='text-slate-600 dark:text-slate-400' />
      <h1 className='font-semibold text-lg text-center'>
        Please Log In to Send or Receive Requests
      </h1>
      <button
        onClick={() => router.push('/pages/account/')}
        className='flex items-center gap-2 text-sm px-10 py-3 bg-red-500 p-2 rounded-sm text-white font-bold hover:bg-red-600 cursor-pointer transition-colors'
      >
        <BiUser size={15} />
        <p className='font-bold'>Log In</p>
      </button>
    </div>
  )}</div>):( 
  <div className="flex items-center justify-center space-x-1.5 py-4">
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-bounce" />
    </div>)}

  <NavBar />
</main>


	
	);
}
