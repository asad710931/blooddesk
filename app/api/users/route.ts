'use client'
import { useEffect, useState } from "react";
import Link from "next/link";
import { BiSolidDonateBlood, BiUserPlus } from "react-icons/bi";
import { InputField } from '../../components/inputField';
import { MdPassword, MdPhone } from 'react-icons/md';
import { SelectOption } from '../../components/selectOption';
import { FaUser, FaUserPlus } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { getUserLocation } from "@/app/components/geo";

interface SignUpProps {
    name: string;
    contact_number: string;
    blood_group: string;
    password: string;
    confirm_password: string;
    city: string;
    state: string;
    country: string;
    latitude: number | null;
    longitude: number | null;
}

export const SingUp = () => {
    const router = useRouter();

    const [formData, setFormData] = useState<SignUpProps>({
        name: '',
        contact_number: '',
        blood_group: '',
        password: '',
        confirm_password: '',
        city: '',
        state: '',
        country: '',
        latitude: null,
        longitude: null,
    });
    const [checked, setChecked] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userIp, setUserIp] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        fetch("https://api.ipify.org/?format=json")
            .then(response => response.json())
            .then(data => {
                setUserIp(data.ip);
            })
            .catch(err => console.error('Error fetching IP:', err));
    }, []);

    // Use an HTTPS endpoint so deployed sites (Vercel/HTTPS) don't block it
    const getGeoLocation = async (ip: string | null) => {
        if (!ip) return null;
        try {
            const geoUrl = await fetch(`https://ipwho.is{ip}`);
            const getGeoInfo = await geoUrl.json();

            if (!getGeoInfo.success) return null;

            return {
                city: getGeoInfo.city || '',
                state: getGeoInfo.region || '',
                country: getGeoInfo.country || ''
            };
        } catch (err) {
            console.error('Geo fetch error:', err);
            return null;
        }
    };

    const signUpHandler = async () => {
        // 1. Validate inputs FIRST before running async GPS/API calls
        if (!formData.name || !formData.contact_number || !formData.blood_group || !formData.password) {
            setError('Please fill in all required fields');
            return;
        }
        if (formData.contact_number.length < 9 || formData.contact_number.length > 16) {
            setError("Contact Number can't be less than 9 digits");
            return;
        }
        if (formData.password !== formData.confirm_password) {
            setError('Passwords do not match');
            return;
        }
        if (formData.password.length < 6 || formData.confirm_password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }
        if (!/[a-zA-Z]/.test(formData.password) || !/[0-9]/.test(formData.password)) {
            setError('Password must contain at least one letter and one number');
            return;
        }

        setLoading(true);
        setError("Please wait...");

        // 2. Build a fresh payload object locally so we don't rely on stale state
        let updatedPayload: SignUpProps = { ...formData };

        try {
            // Ensure we have an IP even if the user clicked Sign Up very quickly
            let currentIp = userIp;
            if (!currentIp) {
                const ipRes = await fetch("https://api.ipify.org/?format=json");
                const ipJson = await ipRes.json();
                currentIp = ipJson.ip;
                setUserIp(currentIp);
            }

            // Fetch GPS coordinates and IP geolocation
            const location = await getUserLocation();
            const geoData = await getGeoLocation(currentIp);

            updatedPayload = {
                ...updatedPayload,
                latitude: location.latitude,
                longitude: location.longitude,
                city: geoData?.city ?? '',
                state: geoData?.state ?? '',
                country: geoData?.country ?? '',
            };

            // Update React state once with all combined values
            setFormData(updatedPayload);
        } catch (err: any) {
            setError(err.message || "Failed to retrieve location.");
            setLoading(false);
            return; // Stop submission if location is strictly required
        }

        // 3. Submit updatedPayload directly instead of stale formData
        try {
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedPayload),
            });
            const data = await response.json();

            if (response.ok) {
                setError('Account Created');
                window.location.reload();
            } else {
                setError(data.message || 'Signup failed');
            }
        } catch (err) {
            console.error('Error adding user:', err);
            setError('Number already in use');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='w-full'>
            <BiUserPlus size={100} color='red' className='m-auto mb-0' />
            <h1 className='text-2xl font-bold text-center mb-1'>Create Your Account</h1>
            <div className='w-full'>
                <InputField label={" Full Name"} icon={<FaUser size={20} />} value={formData.name} type="text" placeholder="Write Your Full name" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                <InputField label={" Contact Number"} icon={<MdPhone size={20} />} value={formData.contact_number} type="tel" placeholder="+8801234567890" onChange={(e) => setFormData({ ...formData, contact_number: e.target.value })} />
                <SelectOption disable={false} label={" Blood Group"} icon={<BiSolidDonateBlood size={20} />} value={formData.blood_group} options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']} onChange={(e) => setFormData({ ...formData, blood_group: e.target.value })} />
                <InputField label={" Password"} icon={<MdPassword size={20} />} value={formData.password} type="password" placeholder="Enter your password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                <InputField label={" Confirm Password"} icon={<MdPassword size={20} />} value={formData.confirm_password} type="password" placeholder="Confirm your password" onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })} />
                <div className="flex items-center mb-4">
                    <input type="checkbox" name="terms" id="terms" className="mr-2" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
                    <label htmlFor="terms">
                        I have read and agree to the <Link href="info" className="text-blue-500 hover:underline">Instructions</Link>
                    </label>
                </div>
                <span className="text-red-500 text-sm">{error}</span>
                <button
                    className={`w-[100%] ${!checked || loading ? 'bg-red-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'} p-2 py-2.5 mt-5 rounded-sm text-white font-medium flex items-center justify-center gap-2`}
                    onClick={signUpHandler}
                    disabled={!checked || loading}
                >
                    <FaUserPlus size={15} /> {loading ? 'Creating Account...' : 'Sign Up'}
                </button>
            </div>
        </div>
    );
};
