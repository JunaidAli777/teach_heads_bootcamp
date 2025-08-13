import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';

const Products = ({ products, cartProps }) => {

    const {
        cart,
        addToCart,
        updateQuantity,
    } = cartProps;

    const getCartQuantiy = (productId) => {
        const cartItem = cart.find(item => item.id === productId);
        return cartItem ? cartItem.quantity : 0;
    }

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    const handleQuantityChange = (productId, newQuantity) => {
        updateQuantity(productId, newQuantity);
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8"> Our Products</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => {
                    const cartQuantity = getCartQuantiy(product.id);

                    return (
                        <div key={product.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-68 object-cover rounded-lg mb-4"
                            />
                            <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                            <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>

                            {cartQuantity === 0 ? (
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="cursor-pointer w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                                    Add to Cart
                                </button>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center space-x-3">
                                        <button
                                            onClick={() => { handleQuantityChange(product.id, cartQuantity - 1) }}
                                            className="cursor-pointer p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                                            <FontAwesomeIcon icon={faMinus} />
                                        </button>
                                        <span className="px-4 py-2 bg-gray-50 rounded-lg font-semibold min-w-[60px] text-center">
                                            {cartQuantity}
                                        </span>
                                        <button
                                            onClick={() => { handleQuantityChange(product.id, cartQuantity + 1) }}
                                            className="cursor-pointer p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                                            <FontAwesomeIcon icon={faPlus} />
                                        </button>
                                    </div>
                                    <p className="text-center text-sm text-gray-600">In Cart</p>
                                </div>
                            )}
                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default Products
