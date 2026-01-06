import { useState } from 'react';

function ShowText() {

    const [showMessage, setShowMessage] = useState(false);


    const toggleMessage = () => {
        setShowMessage(!showMessage);
    };

    return (
        <div className='flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100 '>

            <div className='bg-white rounded-2xl p-10 w-full max-w-md text-center border border-gray-100'>

                <h2 className='text-4xl font-bold mb-8 tracking-tight'>Show / Hide Text</h2>



                <button onClick={toggleMessage} className={`px-12 py-5 text-xl font-semibold text-black rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300
                
                ${showMessage ? 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700' : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'
                    }
                `}>

                    {showMessage ? 'Hide Message' : 'Show Message'}
                </button>

                <div>
                    {showMessage && <h1>hi,aslam</h1>}
                </div>
                {/* short curcuit or condional rendering */}


            </div>

        </div>
    );
}

export default ShowText;



