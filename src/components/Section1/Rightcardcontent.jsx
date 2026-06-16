import React from 'react'

const Rightcardcontent = (props) => {
  return (
    <div className='absolute left-0 top-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='h-10 w-10 bg-white rounded-full flex justify-center align-center 
            text-2xl font-semibold'>{props.id+1}</h2>
        <div>
            <p className='leading-snug text-left text-white mb-6'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod ullam consequatur ducimus nulla ipsum odit?</p>
        <div className='flex'>
            <button style={{backgroundColor:props.color}} className='text-white px-4 py-2 rounded-4xl'>{props.tag}</button>
            <button className='text-white px-3 py-2 rounded-4xl'><i className="ri-arrow-right-line"></i></button>
        </div>
        </div>
    </div>
  )
}

export default Rightcardcontent
