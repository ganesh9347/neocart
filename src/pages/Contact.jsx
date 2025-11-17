import React from 'react'
import { assets } from '../assets/assets/frontend_assets/assets';

const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <h1>Contact Us</h1>
        <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
          <img className="w-full md:max-w-[480px]" src={assets.contact_img} alt=""/>
          <div className="flex flex-col  justify-center items-start gap-6">
            <p className="font-semibold text-xl text-gray-600">Our store</p>
            <p className="text-gray-600">balapur x road <b />hyderabad 500097</p>
            <p className="text-gray-600">Email: Neocart@gmail.com</p>
            <p className="text-gray-600">Mobile: 9347573621</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
