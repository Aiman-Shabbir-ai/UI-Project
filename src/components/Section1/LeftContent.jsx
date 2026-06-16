import React from 'react'
import Herotext from './Herotext'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
      <div className='h-full flex flex-col w-1/3'>
        <Herotext />
        <Arrow />
    </div>
  )
}

export default LeftContent
