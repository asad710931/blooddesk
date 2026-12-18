'use client'
import { useState } from "react"
import { BiDownArrow, BiRightArrow } from "react-icons/bi"
interface infoHeader{
    title:String,
    list:any|[]

}
export const InfoView = ({title,list=[]}:infoHeader) => {
    const [view,setView]=useState('none')

    const handleView=()=>{
        if(view=='none'){
            setView('block');
        }else{
            setView('none')
        }
    }
  return (
    <div className="mt-2">
        <div className="p-2.5 px-3 text-white bg-slate-800 dark:bg-white dark:text-slate-800
         flex justify-between items-center rounded-md shadow-sm"
          onClick={handleView}
         >
          <h1 className="text-md font-bold">{title}</h1>
          <BiDownArrow/>
        </div>
        <div>
            <ul style={{display:view}} className="transition-all duration-300" >
            {list.map((li:any,index:number)=>(
                    <li className="flex my-3 text-sm" key={index}><span className="mr-3">{index+1}. </span>{li.category} {li.requirement}</li>
                
            ))}
            </ul>
        </div>
    </div>
   
   )
  }
            