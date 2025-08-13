import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMinus, faPlus, faCartShopping, faTrashCan } from '@fortawesome/free-solid-svg-icons';

const Cart = ({ cartProps }) => {

    const {
        cart,
        removeFromCart,
        updateQuantity,
        getTotalPrice
    } = cartProps;

    if (cart.length === 0) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-8 text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
                <div className='py-12'>
                    <FontAwesomeIcon icon={faCartShopping} className="text-6xl text-gray-400 mb-4" />
                    <p className="text-xl text-gray-500 mb-6">Your cart is empty</p>
                    <Link
                        to="/products"
                        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        )
    }
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>
            <div className="space-y-4">
                {cart.map(item => (
                    <div key={item.id} className="bg-white border rounded-lg p-4 flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 object-cover rounded"
                            />
                            <div>
                                <h3 className="font-semibold">{item.name}</h3>
                                <p className="text-gray-600">${item.price}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="cursor-pointer p-1 hover:bg-gray-100 rounded"
                                >
                                    <FontAwesomeIcon icon={faMinus} />
                                </button>
                                <span className="px-3 py-1 border rounded">{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="cursor-pointer p-1 hover:bg-gray-100 rounded"
                                >
                                    <FontAwesomeIcon icon={faPlus} />
                                </button>
                            </div>
                            <p className="font-semibold w-20 text-right">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="cursor-pointer p-2 text-red-500 hover:bg-red-50 rounded"
                            >
                                <FontAwesomeIcon icon={faTrashCan} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

             <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">
                        ${getTotalPrice().toFixed(2)}
                    </span>
                </div>
                <button className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    )
}

export default Cart
