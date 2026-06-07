import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const leftcontent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
        <div className=''>
            <h2 className='text-6xl font-semibold mb-8 leading-17'>Prospective <br/><span className=' bg-[#efefef68] [word-spacing:0.2em] rounded-full'>customer</span><br /> segmentation</h2>
            <p className='text-[#00000086]'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos sapiente facere pariatur laborum quibusdam molestias temporibus tenetur dignissimos quae, eligendi esse doloribus dolorum velit culpa voluptate itaque aperiam qui optio!</p>
        </div>
        <div>
            <ArrowUpRight size={60} />

        </div>
    </div>
  )
}

export default leftcontent