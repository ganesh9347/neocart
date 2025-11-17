import React,{ useContext} from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title.jsx';

const CartTotal = () => {

    const {delivery_fee,getCartAmount} = useContext(ShopContext);


  return (
    <div className="w-full max-w-md px-4 py-6 bg-white rounded-lg shadow-md">
      <div className="text-2xl mb-3">
        <Title text1={'CART'} text2={' TOTAL'} />
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between">
            <p className="text-gray-600">Subtotal</p>
            <p className="font-medium">RS {getCartAmount()}</p>
      </div>
      </div>
      <div className="flex justify-between mt-4">
        <p className="text-gray-600">Delivery Fee</p>
        </div>
        <p className="font-medium">RS {delivery_fee}</p>
      <hr className="my-4" />
      <div className="flex justify-between text-lg">
        <b>Total</b>
        <b>{getCartAmount() === 0? 0 : getCartAmount() + delivery_fee}</b>
      </div>
    </div>
  )
}

export default CartTotal
