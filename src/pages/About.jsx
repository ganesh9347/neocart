import React from 'react'
import Title from '../components/Title.jsx'
import { assets } from '../assets/assets/frontend_assets/assets';


const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={' US'} /> 
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className="w-full md:max-w-[450px]" src={assets.about_img} alt="about us" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>Neocart was born out of a passion for innovation and desaire to revolutipon</p>
          <p>Since our inciption, we've worked tiresless;y to curate diverse </p>
          <b className="text-gray-800">Our Mission</b>
          <p>Our mission at neocart is to empower customers with choice </p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={' CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10  md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <p>Quality Assurance</p>
          <p>We prioritize quality in every product we offer, ensuring that our customers receive only the best.</p>
        </div>
        <div className="border px-110  md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <p>Convenience</p>
          <p>Our user-friendly platform makes shopping easy and enjoyable, allowing customers to find what they need quickly.</p>
        </div>
        <div className="border px-110  md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <p>Exceptional service</p>
          <p>We are committed to providing outstanding customer service, ensuring that every shopping experience is positive.</p>
        </div>
      </div>

    </div>
  )
}

export default About
