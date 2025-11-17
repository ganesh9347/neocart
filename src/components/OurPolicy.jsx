import React from 'react'
import {assets} from '../assets/assets/frontend_assets/assets'

const OurPolicy = () => {
  return (
    <div className="flex flex-row sm:flex-grow justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700">
      <div>
        <img src={assets.exchange_icon} alt="exchange icon" className="w-10 mx-auto mb-4"/>
        <p className="font-semibold">Easy Exchange</p>
        <p className="text-gray-400">We offer hassel free exchange</p>
      </div>
      <div>
        <img src={assets.exchange_icon} alt="exchange icon" className="w-10 mx-auto mb-4"/>
        <p className="font-semibold">7 days Return policy</p>
        <p className="text-gray-400">you can return within 7 days</p>
      </div>
      <div>
        <img src={assets.exchange_icon} alt="exchange icon" className="w-10 mx-auto mb-4"/>
        <p className="font-semibold">Best Customer support</p>
        <p className="text-gray-400">we provide 24/7 customer support</p>
      </div>
    </div>
  )
}

export default OurPolicy
