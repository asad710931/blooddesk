"use client";
import { Lottie } from "lottie-react";
import Molecula from "@/public/animation/loading.json";
import Business_plan from '@/public/animation/Business_plan.json'

export  function LoadingPlayer() {
  return (
    <div className="w-full">
      <Lottie 
        loop={true} 
        autoplay={true}
        src={Molecula}
      />
    </div>
  );
}

export function imgPlayer() {
  return (
    <div className="w-full">
      <Lottie 
        loop={true} 
        autoplay={true}
        src={Business_plan}
      />
    </div>
  );
}