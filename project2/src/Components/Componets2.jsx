import React from 'react'

const Componets2 = () => {
    return (
        <div className=' flex flex-wrap gap-6 p-10 justify-center
        '>
            <div className=' w-[300px] flex flex-col items-center  '>
                <h1 className='text-xl font-extrabold mb-2  rounded-2xl py-4 px-4  hover:bg-blue-600'>Post-Construction Cleaning</h1>
                <p className='text-center'>Routine cleaning of living spaces, including dusting,
                    vacuuming, and surface cleaning</p>
                <img className="w-[300px] h-[300px] object-cover rounded-xl mb-4" src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/9130.jpg" alt="" />
            </div>
                <div className="w-[300px] flex flex-col items-center" >
                    <h1 className='font-bold  text-xl mb-2   rounded-2xl py-2 px-2  hover:bg-blue-600'>Carpet and Upholstery <br />
                     Cleaning</h1>
                    <p className='text-center'>
                        Routine cleaning of living spaces, including dusting,
                        vacuuming, and surface cleaning
                        <img className='w-[300px] h-[300px] object-cover rounded-xl mb-4 ' src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/120025.jpg" alt="" />
                    </p>
                </div>
                <div className='w-[300px] flex flex-col items-center'>
                    <h1 className='font-bold mb-2   rounded-2xl py-4 px-4  hover:bg-blue-600'>Window Cleaning</h1>
                    <p className="text-center">Routine cleaning of living spaces, including dusting,
                        vacuuming, and surface cleaning</p>
                    <img className="w-[300px] h-[300px] object-cover rounded-xl mb-4" src="https://assets.nicepagecdn.com/11a8ddce/6400102/images/2150454484.jpg" alt="" />
                </div>
        </div>
    )

}



export default Componets2
