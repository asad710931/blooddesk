'use client'
export const DonorLoading = () => {
  return (
    <div className="flex justify-between items-center gap-4 animate-pulse p-4 bg-gray-100 rounded-lg shadow-sm mt-4 border border-blue-300">
          <div className="flex gap-4 items-center ">
                <div className="flex flex-col gap-2 justify-center">
                    <span className="w-35 h-5 bg-gray-400"></span>
                    <span className="w-20 h-4.5 bg-gray-400"></span>
                    <span className="w-30 h-4.5 bg-gray-400"></span>
                </div>
         </div>
       <div className="w-6 h-10 bg-gray-400 rounded-lg"></div>

    </div>
  );
};