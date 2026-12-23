'use client'
import { useEffect, useState } from 'react';
import { Header } from '../../components/header';
import NavBar from '../../components/nav';
import { DonerList } from './DonorList';
import { DonorLoading } from './donorLoading';
import { InputField } from '@/app/components/inputField';
import { DonorInfo } from './donorPro';
import { BiDonateBlood } from 'react-icons/bi';
import Link from 'next/link';
import { Fa6, FaUserLargeSlash } from 'react-icons/fa6';


interface Donors {
    name: string;
    contact_number: string;
    city: string;
    state: string;
    country: string;
    blood_group: string;
    email:string;
    img_url:string;
    verify:string;
    created_at:Date;
}

interface geoloc{
    latitude:number;
    longitude:number;
}
export default function searchPage() {
    const [search,setSearch] = useState<string>('')
    const [filter,setFilter] = useState<string>('default')
    const [donorList,setDonorList]=useState<Donors[]>([])
    const [donor,setDonor]=useState<Donors | null>(null)
    const [loading,setLoading]=useState(true);
    const [proView,setproView]=useState(true);
    const [notify,setNotify] = useState(false)
    const [geoloc,setGeolog]=useState<geoloc | null>(null)

  let donorDataUrl='/api/users/123user@get';
  
        const getData=async(filterValue:any)=>{
        try {
            const response = await fetch(donorDataUrl,{
                method:'POST',
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({"filter":filterValue.toLowerCase(),lat:geoloc?.latitude,long:geoloc?.longitude})
            });
            if(response.ok){
              setFilter(filterValue);
              const data = (await response.json()) as Donors[];
              setDonorList(data.slice(0,500))
              console.log(donorList.length)
            }
        } catch (error) {
            console.error(error)
        }finally{
            //do something when data fully loaded
            setLoading(false)
        }
      }


    const notifyMsg=()=>{
      setNotify(true);
      setTimeout(()=>{
        setNotify(false)
      },5000)
    }

    useEffect(

        ()=>{
            fetch("https://api.ipify.org/?format=json")
             .then(response => response.json())
             .then(data => {
                fetch(`http://ip-api.com/json/${data.ip}`).then(d=>d.json()).then((data)=>{
                setGeolog({...geoloc,latitude:data.lat,longitude:data.lon})
                })
            }).catch(error => console.error('Error fetching IP:', error));
            getData(filter);
            notifyMsg()
            
            
        },[]);

    const getMatch=(user_input: string, datalist: Donors[]): Donors[] => {
        return datalist.filter((donor)=>{
            let userInput=user_input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            let regex= new RegExp(userInput,'\gi');
            return donor.name.match(regex)||donor.blood_group.match(regex)
        })
    }
    return (
        <main className='w-full h-full bg-gray-100 dark:bg-slate-950'>
            <Header/>
            {/* <div className='w-full m-auto rounded-xl px-5'>
                <div>
                  <div className='fixed w-[100%] max-w-[750] top-[50px] px-4 pt-5 pb-2 max-w-[800px] left-[50%] translate-x-[-50%] bg-white  z-99 shadow-md'>
                   <h1 className='text-2xl font-bold mb-0 flex items-center gap-2 mx-1'><BiDonateBlood color={'red'}/>Get Donors</h1>
                  <InputField
                   label=''
                   type={'text'}
                   value={search}
                   onChange={(e)=>{setSearch(e.target.value)}}
                   placeholder='Search by blood group or name' 
                   className='w-full p-3 bg-gray-300 rounded-md placeholder:text-14 focus:outline-none' 
                  />
                  <div className='flex justify-between items-center'>
                     <p className='text-black-400 text-md font-semibold'> {getMatch(search,donorList).length} Donors Found </p>
                     <div className=" flex gap-1 items-center">
                        <label className="text-md font-medium text-gray-700 mb-0 font-semibold">Filters:</label>
                        <select 
                          value={filter}
                          onChange={(e)=>getData(e.target.value)}
                          className="col-start-1 row-start-1 appearance-none w-full rounded-md  border-l-3 border-r-3 text-center border-gray-400 bg-gray-100 px-1 py-1 font-semibold pr-1 text-md text-gray-900 focus:border-gray-700 focus:outline-none focus:ring-0 focus:ring-gray-500/20">
                          <option value="default">Default</option>
                          <option value="nearest">Nearest</option>
                          <option value="all">Whole Country</option>
                          <option value="state">State/Region</option>
                        </select>
                    </div>
                  </div>              
                  </div>
                </div>
                <div className='max-w-[720px] m-auto gap-4 mt-60 z-90'>
                    {loading?(
                        <div>
                          <DonorLoading/>
                          <DonorLoading/>
                          <DonorLoading/>
                          <DonorLoading/>
                          <DonorLoading/>
                          <DonorLoading/>
                        </div>
                    ):<div>
                        { getMatch(search,donorList).length!==0? getMatch(search,donorList).map((donor,index)=>(                            
                            <DonerList key={index} {...donor} onClick={() => {setDonor({...donor});setproView(true)} }/>)):(
                                <div className='flex flex-col justify-center items-center'>
                                  <FaUserLargeSlash size={40} color='red'/>
                                  <h1 className='font-semibold text-lg'>No Donor Found</h1>
                                  <Link className='text-blue-500 text-center' href={'/pages/profile/'}>Please Create/complete Profile<br/> for better experiences.</Link>
                                </div>
                        )}
                        </div>
                    }
                    
    
                </div>
                  {proView && donor ? (
                    <div className='w-[360px] fixed left-[50%] translate-[-50%] top-[50%] z-999'> 
                    <button className='btn bg-red-400 p-3 text-bold b-radius-50 text-white relative top-[48px] rounded-tl-xl' onClick={()=>setproView(false)}>x</button> 
                    <DonorInfo {...donor} /> 
                    </div>):''}
                <div className='mt-40'></div>
            </div> */}
<div className='w-full m-auto rounded-xl px-5 text-slate-800 dark:text-slate-100'>
  <div>
    <div className='fixed w-[100%] max-w-[850px] top-[50px] px-4 pt-5 pb-2 max-w-[800px] left-[50%] translate-x-[-50%] bg-white dark:bg-slate-900 border-b border-transparent dark:border-slate-800 z-98 shadow-md rounded-lg'>
      <h1 className='text-2xl font-bold mb-0 flex items-center gap-2 mx-1 text-slate-900 dark:text-white'>
        <BiDonateBlood color={'red'} />
        Get Donors
      </h1>

      <InputField
        label=''
        type={'text'}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        placeholder='Search by blood group or name'
        className='w-full p-3 bg-gray-300 dark:bg-slate-800 text-slate-900 dark:text-white border border-transparent dark:border-slate-700 rounded-md placeholder:text-14 placeholder:text-gray-600 dark:placeholder:text-slate-400 focus:outline-none focus:border-slate-500 dark:focus:border-slate-500'
      />

      <div className='flex justify-between items-center mt-2'>
        <p className='text-slate-800 dark:text-slate-200 text-md font-semibold'>
          {getMatch(search, donorList).length} Donors Found
        </p>

        <div className='flex gap-1 items-center'>
          <label className='text-md font-medium text-gray-700 dark:text-slate-300 mb-0 font-semibold'>
            Filters:
          </label>
          <select
            value={filter}
            onChange={(e) => getData(e.target.value)}
            className='col-start-1 row-start-1 appearance-none w-full rounded-md border-l-3 border-r-3 text-center border-gray-400 dark:border-slate-600 bg-gray-100 dark:bg-slate-800 px-2 py-1 font-semibold pr-1 text-md text-gray-900 dark:text-white focus:border-gray-700 dark:focus:border-slate-400 focus:outline-none focus:ring-0 focus:ring-gray-500/20'
          >
            <option value='default' className='bg-white dark:bg-slate-800 text-gray-900 dark:text-white'>
              Default
            </option>
            <option value='nearest' className='bg-white dark:bg-slate-800 text-gray-900 dark:text-white'>
              Nearest
            </option>
            <option value='all' className='bg-white dark:bg-slate-800 text-gray-900 dark:text-white'>
              Whole Country
            </option>
            <option value='state' className='bg-white dark:bg-slate-800 text-gray-900 dark:text-white'>
              State/Region
            </option>
          </select>
        </div>
      </div>
    </div>
  </div>

  <div className='max-w-[820px] m-auto gap-4 mt-60 z-90'>
    {loading ? (
      <div>
        <DonorLoading />
        <DonorLoading />
        <DonorLoading />
        <DonorLoading />
        <DonorLoading />
        <DonorLoading />
      </div>
    ) : (
      <div>
        {getMatch(search, donorList).length !== 0 ? (
          getMatch(search, donorList).map((donor, index) => (
            <DonerList
              key={index}
              {...donor}
              onClick={() => {
                setDonor({ ...donor });
                setproView(true);
              }}
            />
          ))
        ) : (
          <div className=' flex flex-col justify-center py-25 items-center text-slate-800 dark:text-slate-200'>
            <FaUserLargeSlash size={40} color='red' />
            <h1 className='font-semibold text-lg mt-2 text-slate-900 dark:text-white'>
              No Donor Found
            </h1>
            <Link
              className='text-blue-500 dark:text-blue-400 hover:underline text-center'
              href={'/pages/profile/'}
            >
              Please Create/complete Profile
              <br /> for better experiences.
            </Link>
          </div>
        )}
      </div>
    )}
  </div>

  {proView && donor ? (
    <div className='w-[360px] fixed left-[50%] translate-[-50%] top-[50%] z-999'>
      <button
        className='btn bg-red-500 hover:bg-red-600 p-3 font-bold text-white relative top-[48px] rounded-tl-xl z-20 transition-colors'
        onClick={() => setproView(false)}
      >
        x
      </button>
      <DonorInfo {...donor} />
    </div>
  ) : (
    ''
  )}
{notify?(<div className="w-full fixed left-[50%] translate-x-[-50%] top-0 z-100 flex flex-col gap-3 opacity-[0.8]
 bg-slate-900 px-4 py-3  text-sm font-medium text-white shadow-lg dark:bg-slate-800 dark:border dark:border-slate-700">
 <div> 
    <button 
    type="button" 
    className="ml-2 text-slate-400 hover:text-white"
    aria-label="Close"
    onClick={()=>{setNotify(false)}}
    
  >
    ✕
  </button>
  <h1 className='text-lg '>Call Verified or Unverified Donors</h1>
   <p>
      ✅ Available donors based on your immediate requirements.</p>
  </div>


</div>):('')}

</div>

            <NavBar/>
     <div className='mb-30'></div>

        </main>
    )
}
