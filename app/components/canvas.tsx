'use client';
import {useRef,useEffect} from 'react';
import { FcApproval } from "react-icons/fc";

interface chartCircleValue{
    bloodGivenDate:string,
    daysToWait?:any,
    markedColor?:string,
}
export default function CicleInfo({bloodGivenDate,daysToWait=56,markedColor='#f94144'}:chartCircleValue){
    const cnvRef=useRef<HTMLCanvasElement | null>(null);
    console.log(bloodGivenDate)
    let difPerMs = new Date().getTime() - new Date(bloodGivenDate).getTime()
    
    let days=Math.ceil(difPerMs/(1000*60*60*24));

    let wholeBlood = Number(daysToWait);
    let dayleft=wholeBlood-days
    let total = (Math.PI*2)/wholeBlood;
    let donorWait='To Wait';
    let daysText='Days';
    let Color1='#e83e3e';
    let Color2='#ddd8d8';
    let numx=35,disx=26;

    if (dayleft.toString().length===3){
      numx=29;disx=38;
    }
    if (dayleft.toString().length===1){
      numx=38;disx=15;
    }

    const drawCircleBar=()=>{
        if((dayleft<=0)||(dayleft>=daysToWait+1)||(bloodGivenDate==='')){
          donorWait="Eligable";daysText='';
          numx=39;
          days=daysToWait;
          Color1='#4CAF50';Color2='#e83e3e';
         }
        const canvas = cnvRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        let dpr = window.devicePixelRatio||1;
        const rect = canvas.getBoundingClientRect();

        canvas.width=rect.width*dpr;
        canvas.height=rect.width*dpr;

        canvas.style.width=`${rect.width}px`;
        canvas.style.height=`${rect.height}px`;


        ctx.scale(dpr,dpr)
        console.log(canvas.width,canvas.height)

        //writing text on canvas
        ctx.font='bold 21px "Trebuchet MS", sans-serif';
        ctx.fillStyle=Color1;
        ctx.textAlign='left',
        ctx.textBaseline='middle';
        ctx.fillText((dayleft<=0||dayleft>=daysToWait||bloodGivenDate==''?'100%':dayleft+'').toString(),numx,62);
       // ctx.save();
        //ctx.translate(160, 10);
// 4. Rotate (convert degrees to radians)
       //ctx.rotate((45 * Math.PI) / 90);
        ctx.font='bold 14px "Roboto", sans-serif';
        ctx.fillStyle="#ed3939";
        ctx.fillText(daysText,numx+disx,62);
        ctx.font='bold 14px "Trebuchet MS", sans-serif';
        ctx.fillStyle="#b6bab6";
        ctx.fillText(donorWait,40,83);
        ctx.restore();
        //make react on canvas

        //ctx.fillStyle="green";
        //ctx.fillRect(0,0,20,20)

        //circle
        ctx.beginPath();
        ctx.arc(65,65,50,0,2*Math.PI)
        ctx.strokeStyle="#e1dfdeba";
        ctx.strokeStyle=Color2;
        ctx.lineWidth=25;
        ctx.stroke()

        let angle=-2.5;
        ctx.beginPath();
        ctx.arc(65,65,50,angle,total*days+angle)
        ctx.strokeStyle="#5d9ee8";
        ctx.strokeStyle=markedColor;
        ctx.lineWidth=24;
        ctx.stroke();
    }

    drawCircleBar();

    return(
        <main>
            <div>
                <canvas
                 ref={cnvRef}
                 className='w-[130px] h-[130px]'
                />
            </div>
        </main>
    )

}