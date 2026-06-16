import React from 'react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-115 w-55 shrink-0 overflow-hidden relative rounded-4xl mt-0 '>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
    <Rightcardcontent tag={props.tag} color={props.color} id={props.id}/>
    </div>
  )
}

export default Rightcard 