import React from 'react'

const Career_box = ({Icon,name,description}) => {
   
  return (
    <div className='grid-col-1 md:grid-cols-none bg-white border border-gray-300 rounded-2xl md:w-[22vw] flex items-center flex-col p-3 '>
        <div className='bg-[#FF6B35]/15 rounded-2xl p-3 mb-4'><Icon className='text-[#FF6B35]' size={30}/></div>
        <p className='text-lg pb-6'>{name}</p>
        <p className='text-sm text-gray-400 text-center'>{description}</p>
    </div>
    
  )
}

export default Career_box