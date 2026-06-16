import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Rightcard from './Rightcard'

const RightContent = (props) => {
console.log(props);

  return (
    <div id='right' className='h-full flex gap-6 p-6 w-2/3 overflow-x-auto'>
      {props.users.map(function(elem,idx){

        return <Rightcard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
      }
      )}
    </div>
  )
}

export default RightContent