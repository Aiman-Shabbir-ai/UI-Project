import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
console.log(props);

  return (
    <div className=' flex px-8 h-[90vh] gap-10 items-center 
    justify-between pt-2'>
      <LeftContent />
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content
