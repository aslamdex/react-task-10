import { useState } from 'react';

function ProductQuantity() {
    const [quantity, setQuantity] = useState(1);

    const increment = () => {
        setQuantity((pre) => pre + 1);
    };

    const decrement = () => {
        setQuantity((pre) => (pre <= 1 ? 1 : pre - 1));
    };

    return (
        <div className='flex items-center justify-center py-16 px-5 bg-gray-50 dark:bg-gray-900'>

            <div className='flex items-center border border-gray-300 rounded-lg overflow-hidden w-fit bg-white shadow-md select-none'>

                <button onClick={decrement} disabled={quantity === 1}
                    className='w-12 h-16 flex items-center justify-center text-xl font-medium text-gray-700 bg-gray-100 hover:bg-gray-200  disabled:cursor-not-allowed transition-all duration-200'> - </button>

                <span className='px-8 py-4 text-xl font-bold text-gray-900 min-w-[80px] text-center'>{quantity}</span>

                <button onClick={increment} className='w-12 h-16 flex items-center justify-center text-xl font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-200'>+</button>

            </div>

        </div>
    );
}

export default ProductQuantity;