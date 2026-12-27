'use client'
import { InputField } from '../../components/inputField';
import { MdPassword, MdPhone } from 'react-icons/md';
import { FaUserLock,FaLock } from "react-icons/fa";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/dist/client/components/navigation';
import Link from 'next/link';
import { getUserLocation,UserCoordinates } from "@/app/components/geo";
import { useGeoLocation } from '@bigdatacloudapi/react-reverse-geocode-client';

interface SignUpProps {
    contact_number: string;
    password: string;
    address:string;
    state:string|null;
    country:string;
    latitude: number | null;
    longitude: number | null;
}
export const LogIn=()=>{
    const [formData, setFormData] = useState<SignUpProps>({
        contact_number: '',
        password: '',
        address:'',
        state:'',
        country:'',
        latitude:null,
        longitude:null,
    });
    const router = useRouter();
    const [status, setStatus] = useState<string>();
    const [user, setUser] = useState<{ isLoggedIn: boolean; data: any }>({ isLoggedIn: true, data: {} });
    const [loading,setLoading]=useState<boolean>(false);
const handleLogin = async () => {
    if (!formData.contact_number || !formData.password) { 
        setStatus('Please fill in all required fields'); 
        return; 
    }
    setLoading(true);
    setStatus('');
    
    let currentLatitude: number | null = null;
    let currentLongitude: number | null = null;
    // 1. Get Coordinates
    try {
        const location = await getUserLocation();
        currentLatitude = location.latitude;
        currentLongitude = location.longitude;
    } catch (error: any) {
        console.warn("Location error:", error.message);
    }
    // 2. Fetch Street Address via Nominatim API (Only if coordinates exist)
    
    // Update state so the UI updates and displays it in <p>{formData.address}</p>
    setFormData(prev => ({
        ...prev,
        contact_number: formData.contact_number,
        password: formData.password,
    }));
    // 3. Assemble the exact payload using local variables to prevent React state lag
    const payload = {
        contact_number: formData.contact_number,
        password: formData.password,
        latitude: currentLatitude,
        longitude: currentLongitude,
    };
    // 4. Send to Backend
    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        if (response.ok) {
            const data = await response.json();
            console.log('Login successful:', data);
            setStatus("LogIn Successful");
            setUser({ isLoggedIn: true, data });
            router.push('/pages/profile/');
        } else {
            const errorData = await response.json();
            setStatus('Login failed: ' + errorData.message);
            if(errorData.message=="Many Requests"){
                router.push('/pages/no/');
            }
            setUser({ ...user, isLoggedIn: false });
        }
    } catch (error) {
        setStatus('An error occurred during login. Please try again.');
    } finally {
        setLoading(false);
    }
};
    return (
            <div className=''>              
                <FaUserLock size={100} color='red' className='m-auto'/>
                <h1 className='text-2xl font-bold text-center mb-5 mt-5'>Sign In</h1>
                <div className='w-full'>
                    <InputField label={" Phone Number"} icon={<MdPhone size={20} />} type="tel" placeholder="Enter your phone number" value={formData.contact_number} onChange={(e) => setFormData({...formData, contact_number: e.target.value})}/>
                    <InputField label={" Password"} icon={<MdPassword size={20} />} passwordField={true} type='password' placeholder="Enter your password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}/>
                    <span className='text-sm text-gray-500'>{status}</span>
                    <p>{formData.address}</p>
                    {!user.isLoggedIn? (<div className='flex gap-2 mt-4'> 
                        <p>Forgot Your Password ?</p>
                        <Link href="reset" className='text-blue-500'> Reset</Link></div>):
                    ''}
                    <p>{formData.state}</p>
                    <button onClick={handleLogin} className='w-[100%] bg-red-500 p-2 py-2 rounded-sm text-white font-medium hover:bg-red-600 flex items-center justify-center gap-2'><FaUserLock size={15}/> Log In</button>
                </div>
            </div>
    );
}
