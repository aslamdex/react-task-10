import { useState } from 'react'

function Likein() {
    const [like, setLike] = useState(false)

    function liked() {
        setLike(like + 1)
    }
    return (
        <div className='flex flex-col items-center justify-center py-20 px-4 bg-gray-50 dark:bg-gray-900'>

            <div className='bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 max-w-md w-full text-center border border-gray-200 dark:border-gray-700'>

                <h2 className='text-6xl font-extrabold text-gray-800 dark:text-white'>{like}
                    <span className='ml-5 text-red-500 drop-shadow-2xl animate-pulse'>❤️</span>
                </h2>

                <button onClick={liked} className='group relative px-14 py-6 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white text-2xl font-bold rounded-2xl shadow-2xl transform hover:scale-110 active:scale-95 transition-all duration-300 overflow-hidden focus:outline-none focus:ring-4 focus:ring-red-400/50'>
                    <span className='relative z-10 flex items-center justify-center gap-4'>
                        <span className='text-4xl group-hover:animate-bounce'>❤️</span>
                        Like</span>

                    <span className='absolute inset-0 bg-white/30 rounded-full scale-0 group-active:scale-150 transition-transform duration-500'></span>

                </button>

            </div>

        </div>
    )
}

export default Likein
