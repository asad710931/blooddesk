import * as React from 'react';
import Link from 'next/link'
interface EmailTemplate{
    name:string;
    uuid:string;
}

export default function EmailTemplate({name="Guest",uuid=''}:EmailTemplate){
    return (
        <div className='p-10 text-gray-700'>
            <h1 className='text-sm font-semibold my-1'>Peace be with you, {name} !</h1>
            <p className='font-semibold my-1 '>Click the link below to set a new password!</p>
            <Link className='bg-red-500 p-2 text-white mt-5 rounded-sm'
             href={`http://192.168.0.131:3000/pages/reset/recovery?uuid=${uuid}`}>Change Password</Link>
        </div>
    )

}