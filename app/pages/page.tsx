'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    router.push('/');
                     
  //  fetch("https://api.ipify.org/?format=json")
  // .then(response => response.json())
  // .then(data => {
  //    fetch(`http://ip-api.com/json/${data.ip}`).then(d=>d.json()).then((data)=>{
  //   setData(data);
  //  // alert(data)
  //    })
  // //  
  // })
  // .catch(error => console.error('Error fetching IP:', error));
  }, []);

return null;
//getUserIP();
 
  // return (
  //   // <div>
     
  //   //   <p>{data ? JSON.stringify(data) : null}</p>
  //   //   <p>{typeof data?.regionName === 'string' ? data.regionName : null}</p>
  //   //   <p>{typeof data?.city === 'string' ? data.city : null}</p>
  //   //   <p>{typeof data?.latitute === 'string' ? data.latitute : null}</p>
  //   // </div>
  // );
}