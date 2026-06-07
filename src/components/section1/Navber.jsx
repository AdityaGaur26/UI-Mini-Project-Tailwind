import React from 'react'
import { CornerDownRight } from 'lucide-react';


const navber = () => {
    return (
        <div className='flex items-center justify-between py-6 px-16 font-[<Arial>]'>
            <h4 className='bg-black text-white py-3 px-6 rounded-full [word-spacing:0.5em]'>TARGET AUDIENCE</h4>
            <button className='px-2 bg-[#efefef68] flex [word-spacing:0.2em] uppercase rounded-lg'><span className='pr-1'><CornerDownRight className='size={48}'/></span>digital Banking Platform</button>
        </div>
    )
}

export default navber
