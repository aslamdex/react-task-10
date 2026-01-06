import { useState } from 'react'

function Input() {

    const [input, setInput] = useState('')

    function put(e) {
        setInput(e.target.value)
    }

    function reset() {
        setInput('')
    }



    return (
        <div className='flex flex-col items-center justify-center py-16 px-5  bg-gradient-to-br from-blue-70 to-indigo-100  '>

            <div className='bg-white rounded-3xl shadow-2xl p-14 max-w-md w-full text-center border border-blue-200'>

                <h1 className='text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-600 mb-10'>{input}, Guest ! 👋</h1>

                <input className='w-full px-8 py-4 text-xl border-2 border-blue-300 rounded-2xl focus:outline-non focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all shadow-lg' onChange={put} type="text" placeholder='type_here....!' />

                <button onClick={reset} className='mt-4 px-10 py-4 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white text-xl font-bold rounded-3xl shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 '>Reset</button>

            </div>

        </div>
    )
}

export default Input