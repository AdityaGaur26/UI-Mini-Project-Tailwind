import React from 'react'

const footer = () => {
  return (
    <footer className='bg-sky-950 text-white py-10'>

        <div className='max-w-5xl mx-auto px-5 text-center'>

          <h2 className='text-2xl font-bold mb-3'>

            Aditya Builds

          </h2>

          <p className='text-gray-300 mb-5'>

            Learning Full-Stack & DSA in public.

          </p>

          <div className='flex justify-center gap-5 mb-5'>

            <a href="">GitHub</a>

            <a href="">LinkedIn</a>

            <a href="">YouTube</a>

          </div>

          <p className='text-sm text-gray-400'>

            © {new Date().getFullYear()} Aditya Gaur. All rights reserved.

          </p>

        </div>

      </footer>
  )
}

export default footer