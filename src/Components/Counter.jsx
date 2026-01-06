import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    function add() {
        setCount(count + 1);
    }
    function minus() {
        setCount((C) => (C <= 0 ? 0 : C - 1));
    }
    function reset() {
        setCount(0);
    }
    return (

        <div className='flex flex-col items-center py-16 px-4 bg-gray-50 dark:bg-gray-900'>

            <div className='bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full  max-w-md border border-white/30 dark:border-gray-700/40'>

                <h1 className='text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400'>Count: {count}</h1>

                <div className='flex flex-col gap-7'>

                    <button onClick={add} className='py-5 px-8 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-800 text-white text-2xl font-bold rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300'>Add</button>

                    <button onClick={minus} className="py-5 px-8 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white text-2xl font-bold rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">Minus</button>

                    <button onClick={reset} className="py-5 px-8 bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-700 hover:to-gray-900 text-white text-2xl font-bold rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">Reset</button>

                </div>

            </div>


        </div>

    );
}
export default Counter;