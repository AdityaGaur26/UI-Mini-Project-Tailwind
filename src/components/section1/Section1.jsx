import React from 'react'
import Navber from './Navber'
import Page1content from './Page1content'

const section1 = (props) => {
  return (
    <div className='h-screen w-full'>
      <Navber/>
      <Page1content users={props.users}/>
    </div>
  )
}

export default section1