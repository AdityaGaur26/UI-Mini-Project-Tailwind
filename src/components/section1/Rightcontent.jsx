import React from 'react'
import Rightcard from './Rightcard'

const rightcontent = (props) => {
  return (
    <div className='h-full w-2/3 p-4 flex flex-nowrap gap-10 overflow-x-auto scrollbar-none
 rounded-4xl'>
      {props.users.map(function(elem) {
        return <Rightcard img={elem.img} id={elem.id} tag={elem.tag}/>
      })}
    </div>
  )
}

export default rightcontent