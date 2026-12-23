'use client';
import { BiInfoCircle } from 'react-icons/bi';
import { FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';
import { Header } from '../../components/header';
import NavBar from '../../components/nav';
import { InfoView } from './infoView';
import { useState } from 'react';
import { bloodGroupCompatibility,infoheadingList } from './data/bloodinfo';


export default function infoPage() {
const [language,setLanguage]=useState<'en' | 'bn'>('en');
const [pageTitle,setPageTitle]=useState('Health and Safety Instructions');
const handleLanguageChange=(lang:'en' | 'bn')=>{
    setLanguage(lang);
    if(lang==='en'){
        setPageTitle('Health and Safety Instructions');
    }else{
        setPageTitle('স্বাস্থ্য ও নিরাপত্তা নির্দেশাবলী');
    }
}

    return (
        // <main className='w-full h-[100%] bg-gray-100'>
        //     <Header/>
        //     <div className='w-[100%] max-w-[800px] m-auto my-20 px-6 py-5 bg-white rounded-xl shadow-lg'>
        //             <FaArrowLeft className='mb-4 bg-gray-200 text-white p-2 rounded-full' size={35} color='gray' title='Back' onClick={()=>window.history.back()} />

        //         <div className='flex gap-0 mb-4 rouded-md overflow-hidden fixed top-25 right-0 right-3 max-w-[800px] m-auto z-10 bg-white p-0 rounded-sm shadow-md'>
        //              <button className={`px-4 py-1  ${language==='en' ? 'bg-red-700 text-white' : 'bg-gray-600 text-gray-200'}`} onClick={()=>handleLanguageChange('en')}>English</button>
        //              <button className={`px-4 py-1  ${language==='bn' ? 'bg-red-700 text-white' : 'bg-gray-600 text-gray-200'}`} onClick={()=>handleLanguageChange('bn')}>বাংলা</button>
        //         </div>

        //         <h1 className='text-xl font-bold mb-4 flex gap-2 items-center'><BiInfoCircle size={30} />{pageTitle}</h1>
                
                
        //         <InfoView title={infoheadingList[0][language].title} 
        //            list={infoheadingList[0][language].list}/> 
        //         <InfoView title={infoheadingList[1][language].title}
        //              list={infoheadingList[1][language].list }/>

        //         <div className='mt-2'>
        //             <div className="p-2.5 px-3 text-white bg-gray-600
        //  flex justify-between items-center rounded-md shadow-sm">
        //     <h2 className="text-md font-bold">{infoheadingList[2][language].title}</h2></div>
        //             <table className='w-full border-collapse border border-gray-300 my-4'>
        //                 <thead>
        //                     <tr className='bg-gray-200'>
        //                         <th className='border border-gray-300 px-4 py-2'>{language==='en' ? 'Recipient Blood Type' : 'প্রাপকের রক্তের ধরন'}</th>
        //                         <th className='border border-gray-300 px-4 py-2'>{language==='en' ? 'Compatible Donor Blood Types' : 'সামঞ্জস্যপূর্ণ দাতা রক্তের ধরন'}</th>
        //                     </tr>

        //                 </thead>
        //                 <tbody>
        //                     {Object.entries(bloodGroupCompatibility).map(([recipient, compatibility]) => (
        //                         <tr key={recipient}>
        //                             <td className='border border-gray-300 px-4 py-2'>{recipient}</td>
        //                             <td className='border border-gray-300 px-4 py-2'>{compatibility.canReceiveFrom.join(', ')}</td>
        //                         </tr>
        //                     ))}
        //                 </tbody>
        //             </table>
        //             <h2 className="text-sm text-red-600 mt-2">
        //                 {language==='en' ? 'This is a general guideline and individual cases may vary.' : 'এটি একটি সাধারণ নির্দেশ এবং ব্যক্তিগত কেসগুলি ভিন্ন হতে পারে।'}
        //             </h2>
        //             <strong className='text-md text-red-500'>{language==='en' ? 'Always consult with a healthcare professional before donating blood.' : 'রক্তদানের আগে স্বাস্থ্যসেবা প্রতিনিধির সাথে আলোচনা করুন।'}</strong>
        //          <h2 className="text-sm text-red-600 mt-2 flex justify-center items-center gap-1 font-semibold">
        //             Design and Developed by <button>Mo Asad</button> 
        //             </h2>
        //         </div>
        //     </div>
        //                     <div className='mb-20'></div>

        //     <NavBar/>
        // </main>

        <main className='w-full min-h-screen h-[100%] bg-gray-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100'>
  <Header />

  <div className='w-[100%] max-w-[800px] m-auto my-20 px-6 py-5 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-xl shadow-lg'>
    {/* Back Arrow Button */}
    <FaArrowLeft
      className='mb-4 bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-slate-200 hover:bg-gray-300 dark:hover:bg-slate-700 p-2 rounded-full cursor-pointer transition-colors'
      size={35}
      title='Back'
      onClick={() => window.history.back()}
    />

    {/* Fixed Language Switcher */}
    <div className='flex gap-0 mb-4 rounded-md overflow-hidden fixed top-25 right-3 max-w-[800px] m-auto z-10 bg-white dark:bg-slate-900 border border-transparent dark:border-slate-700 p-0 shadow-md'>
      <button
        className={`px-4 py-1 cursor-pointer transition-colors ${
          language === 'en'
            ? 'bg-red-700 text-white'
            : 'bg-gray-600 dark:bg-slate-800 text-gray-200 dark:text-slate-300 hover:bg-gray-500 dark:hover:bg-slate-700'
        }`}
        onClick={() => handleLanguageChange('en')}
      >
        English
      </button>
      <button
        className={`px-4 py-1 cursor-pointer transition-colors ${
          language === 'bn'
            ? 'bg-red-700 text-white'
            : 'bg-gray-600 dark:bg-slate-800 text-gray-200 dark:text-slate-300 hover:bg-gray-500 dark:hover:bg-slate-700'
        }`}
        onClick={() => handleLanguageChange('bn')}
      >
        বাংলা
      </button>
    </div>

    {/* Page Title */}
    <h1 className='text-xl font-bold mb-4 flex gap-2 items-center text-slate-900 dark:text-white'>
      <BiInfoCircle size={30} className='text-red-600 dark:text-red-500' />
      {pageTitle}
    </h1>

    <InfoView
      title={infoheadingList[0][language].title}
      list={infoheadingList[0][language].list}
    />
    <InfoView
      title={infoheadingList[1][language].title}
      list={infoheadingList[1][language].list}
    />

    {/* Blood Group Compatibility Section */}
    <div className='mt-2'>
      <div className='p-2.5 px-3 text-white bg-gray-600 dark:bg-slate-800 border border-transparent dark:border-slate-700 flex justify-between items-center rounded-md shadow-sm'>
        <h2 className='text-md font-bold'>{infoheadingList[2][language].title}</h2>
      </div>

      <table className='w-full border-collapse border border-gray-300 dark:border-slate-700 my-4 text-slate-800 dark:text-slate-200'>
        <thead>
          <tr className='bg-gray-200 dark:bg-slate-800 text-slate-900 dark:text-white'>
            <th className='border border-gray-300 dark:border-slate-700 px-4 py-2 text-left'>
              {language === 'en' ? 'Recipient Blood Type' : 'প্রাপকের রক্তের ধরন'}
            </th>
            <th className='border border-gray-300 dark:border-slate-700 px-4 py-2 text-left'>
              {language === 'en' ? 'Compatible Donor Blood Types' : 'সামঞ্জস্যপূর্ণ দাতা রক্তের ধরন'}
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(bloodGroupCompatibility).map(([recipient, compatibility]) => (
            <tr
              key={recipient}
              className='hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors'
            >
              <td className='border border-gray-300 dark:border-slate-700 px-4 py-2 font-semibold'>
                {recipient}
              </td>
              <td className='border border-gray-300 dark:border-slate-700 px-4 py-2'>
                {compatibility.canReceiveFrom.join(', ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className='text-sm text-red-600 dark:text-red-400 mt-2'>
        {language === 'en'
          ? 'This is a general guideline and individual cases may vary.'
          : 'এটি একটি সাধারণ নির্দেশ এবং ব্যক্তিগত কেসগুলি ভিন্ন হতে পারে।'}
      </h2>

      <strong className='text-md text-red-500 dark:text-red-400 block mt-1'>
        {language === 'en'
          ? 'Always consult with a healthcare professional before donating blood.'
          : 'রক্তদানের আগে স্বাস্থ্যসেবা প্রতিনিধির সাথে আলোচনা করুন।'}
      </strong>

      <h2 className='text-sm text-red-600 dark:text-red-400 mt-3 flex justify-center items-center gap-1 font-semibold'>
        Design and Developed by <button className='underline hover:opacity-80'>NoCom</button>
      </h2>
    </div>
  </div>

  <div className='mb-40'></div>

  <NavBar />
</main>

    )
}
