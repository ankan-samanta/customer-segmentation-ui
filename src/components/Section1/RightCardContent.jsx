import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
        <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h1 className='rounded-full h-12 w-12 flex justify-center items-center text-xl font-bold bg-white'>{props.id+1}</h1>
            <div>
            <p className='text-shadow-2xs text-lg leading-relaxed text-white mb-14'>{props.intro}</p>
            <div className='flex justify-between'>
                <button className='bg-blue-400 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button className='bg-blue-400 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent