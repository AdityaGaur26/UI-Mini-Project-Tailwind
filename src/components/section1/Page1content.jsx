import React from 'react'
import Leftcontent from './Leftcontent'
import Rightconntent from './Rightcontent'

const page1content = () => {
  return (
    <div className='bg-amber-100 h-[90vh] flex py-6 px-16 gap-10'>
        <Leftcontent/>
        <Rightconntent/>
    </div>
  )
}

export default page1content