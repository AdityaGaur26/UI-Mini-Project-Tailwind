import { MoveRight } from 'lucide-react'


const Rightcardcontent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
            <h2 className='bg-white text-2xl font-bold rounded-full h-10 w-10 flex justify-center items-center'>{props.id}</h2>
            <div>
                <p className='text-lg leading-relaxed text-white mb-14'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laborum laudantium omnis iure illum quae facere.
                </p>
                <div className='flex items-center justify-between'>
                    <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                    <span className='flex items-center'><button className='bg-blue-600 text-white font-medium px-2 py-2 rounded-full'><MoveRight /></button></span>
                </div>
            </div>
        </div>
  )
}

export default Rightcardcontent