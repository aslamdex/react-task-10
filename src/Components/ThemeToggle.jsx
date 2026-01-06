import React, { useState } from 'react'

function ThemeToggle() {

    const [ISon, SetISon] = useState(false);


    function toggle() {
        SetISon(!ISon)
    }

    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-900 dark:to-black">

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 max-w-md w-full text-center border border-gray-200 dark:border-gray-700">

                <h1 className='mb-2 font-bold text-xl'>Light:{ISon ? (
                    <span className="text-yellow-500 drop-shadow-lg animate-pulse "> ON 🔥</span>
                ) : (
                    <span className="text-blue-400 drop-shadow-lg"> OFF 🌙</span>)}</h1>

                <button onClick={toggle} className={`
        relative inline-flex items-center px-12 py-5 rounded-full text-2xl font-bold text-white shadow-2xl
        transform hover:scale-110 active:scale-95 transition-all duration-500
        focus:outline-none focus:ring-4
        ${ISon
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500 focus:ring-orange-300 hover:from-orange-600 hover:to-yellow-600'
                        : 'bg-gradient-to-r from-gray-600 to-blue-700 focus:ring-blue-300 hover:from-gray-700 hover:to-blue-800'
                    } `}>

                    <span
                        className={`absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg transition-all duration-500 ${ISon ? 'translate-x-20' : 'translate-x-0'
                            }`}
                    />
                    <span className="relative z-10 px-8">
                        Switch {ISon ? 'OFF' : 'ON'}
                    </span> </button>

                <div className=''>

                    {ISon && <h2 className="mt-10 text-yellow-400 text-2xl animate-ping"> ✨ Room is brightly lit! ✨</h2>}

                </div>

            </div>

        </div>
    )
}

export default ThemeToggle