import React from 'react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-full relative w-80 bg-amber-100 rounded-4xl overflow-hidden shrink-0'>
        <img src={props.img} alt=""  className='h-full w-full object-cover'/>
        <Rightcardcontent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default Rightcard