import React from 'react'
const ManyComponets = () => {
    return (
        <div className='grid grid-cols-3 ml-10 gap-6 '>
            <div className="p-6 w-[260px]">
                <h1 className='rounded-xl font-bold text-2xl mb-2 hover:bg-blue-600 '>General House Cleaning</h1>
                <p className="text-xl italic mb-4">Routine cleaning of living spaces,  including dusting, vacuuming, and surface
                cleaning</p>
                <div ><img className='rounded-full w-40 h-40 object-cover py-3 px-3' src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/2148465001.jpg" alt="" />

                </div>

            </div>
            
                <div className='p-6 w-[260px]'>
                    <h1 className=' font-bold text-xl mb-2 hover:bg-blue-600 rounded-xl py-5 px-5'>Deep Cleaning</h1>
                    <p className="text-xl italic mb-4">Routine cleaning of living spaces, including dusting, vacuuming, and surface cleaning</p>
                    <img className='rounded-full w-40 h-40 object-cover' src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/17830.jpg" alt="" />

                </div>
                <div className='w-[260px] p-6'>

                    <h1 className='font-bold text-xl mb-2 hover:bg-blue-600 rounded-xl py-2 px-2'>Move-In/Move-Out Cleaning</h1>
                    <p className="text-xl italic mb-4">Routine cleaning of living spaces, including dusting, vacuuming, and surface cleaning</p>
                    <img className='rounded-full w-40 h-40 object-cover' src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/2148818423.jpg" alt="" />
                </div>
            
        </div>

    )
}

export default ManyComponets
