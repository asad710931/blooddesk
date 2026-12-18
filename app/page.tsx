
'use client';

import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}
function PushNotificationManager() {
  const [isSupported, setIsSupported] = useState(false)
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null
  )
  const [message, setMessage] = useState('')

  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true)
      registerServiceWorker()
    }
  }, [])

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register(
      new URL('../lib/service-worker.js', import.meta.url),
      {
        scope: '/',
        updateViaCache: 'none',
      }
    )
    const sub = await registration.pushManager.getSubscription()
    setSubscription(sub)
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
      ),
    })
    setSubscription(sub)
    const serializedSub = JSON.parse(JSON.stringify(sub))
    await subscribeUser(serializedSub)
  }

  async function unsubscribeFromPush() {
    await subscription?.unsubscribe()
    setSubscription(null)
    await unsubscribeUser()
  }

  async function sendTestNotification() {
    if (subscription) {
      await sendNotification(message)
      setMessage('')
    }
  }

  if (!isSupported) {
    return <p>Push notifications are not supported in this browser.</p>
  }

  return (
    <div>
      <h3>Push Notifications</h3>
      {subscription ? (
        <>
          <p>You are subscribed to push notifications.</p>
          <button onClick={unsubscribeFromPush}>Unsubscribe</button>
          <input
            type="text"
            placeholder="Enter notification message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={sendTestNotification}>Send Test</button>
        </>
      ) : (
        <>
          <p>You are not subscribed to push notifications.</p>
          <button onClick={subscribeToPush}>Subscribe</button>
        </>
      )}
    </div>
  )
}

function InstallPrompt() {
  const [isIOS, setIsIOS] = useState(false)
  const [isStandalone, setIsStandalone] = useState(false)

  useEffect(() => {
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
    )

    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches)
  }, [])

  if (isStandalone) {
    return null // Don't show install button if already installed
  }

  return (
    <div>
      <h3>Install App</h3>
      <button>Add to Home Screen</button>
      {isIOS && (
        <p>
          To install this app on your iOS device, tap the share button
          <span role="img" aria-label="share icon">
            {' '}
            ⎋{' '}
          </span>
          and then "Add to Home Screen"
          <span role="img" aria-label="plus icon">
            {' '}
            ➕{' '}
          </span>
          .
        </p>
      )}
    </div>
  )
}


//main website

import NavBar from "./components/nav";
import Image from "next/image";
import { BiInfoCircle } from "react-icons/bi";
import  Link from "next/link";
import {Header} from '@/app/components/header'
import { MdHome } from "react-icons/md";

import { Lottie } from "lottie-react";
import Business_plan from '@/public/animation/Business_plan.json'


export default function page() {
	const [user, setUser] = useState<{ loggedIn?: boolean; uuid?: string }>({});
    const [lo,setlo]=useState<number>()


	useEffect(()=>{
		fetch('api/auth').then((type)=>type.json()).then((user)=>{setUser(user)}).catch((err)=>{console.error("Error fetching user data:", err);});
	},[])
	return (
		<main className='w-[100%] m-auto py-5 bg-gray-100 text-slate-800 dark:text-white dark:bg-slate-950'>
			<Header icon={<MdHome size={30} color='red'/>}/>
		   <div className='w-[100%] max-w-[800px] m-auto mt-5 flwex flex-col gap-3 justify-center items-center py-0 px-5 h-180'>
				{/* <Image src="/bg.webp" alt="Blood Donation" width={220} height={220} className='m-auto mb-3'/> */}
				<div className="w-full max-w-90 m-auto mb-0">
					<Lottie  src={Business_plan} autoplay loop />
					</div>
				<h1 className='text-center text-2xl font-bold text-red-500'>Peace be upon you.</h1>
				<p className='text-center text-md font-medium '>Your one-stop solution for blood donation management</p>	
				<p className='text-center text-md font-medium'>Find donors, manage donations, and save lives.</p>	
				<p className='text-center text-md font-medium mt-3 flex gap-2 items-center justify-center'>Please read the guidelines. <Link href="pages/info/" className='text-blue-500 hover:underline'><BiInfoCircle size={30} color='green' /></Link></p>	
			    <div className='my-2'>
					{user.loggedIn ? (
						<Link href="./pages/profile/" className='w-[100%] bg-red-600 p-2 py-3 rounded-sm shadow-md text-white font-medium hover:bg-red-600 flex items-center justify-center'>
							Go to Profile
						</Link>
					) : (
						<Link href="./pages/account/" className='w-[100%] bg-red-600 p-2 py-3 rounded-sm shadow-md text-white font-medium hover:bg-red-600 flex items-center justify-center'>
							Ready to Donate?
						</Link>
					)}
				</div>
			</div>
		
			
		
		
		 <NavBar/>
			
		</main>
	
	);
}
