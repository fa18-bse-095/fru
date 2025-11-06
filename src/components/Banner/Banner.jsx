import React from 'react'
import BannerImg from "../../assets/fruits-splash.png"
import { delay,motion } from 'framer-motion'
import { Fadleft, Fadright } from '../../utility/Animation'

import Al from '../Login/Al'
import Banner2 from './Banner2'





const Banner = () => {
  return (
    <>
    <section className=' bg-secondary/20'>
      <div className="container grid grid-cols-1 md:grid-cols-2  text-white mb-6 ">
        <motion.div
        
        variants={Fadright(0.5)}
        initial="hidden"
        whileInView={"visible"}
        transition={{type:"spring", stiffness:100}}
         className='  flex items-center justify-center  '>


          <img src={BannerImg} alt="" className=' w-[300px] md:max-w-[400px] h-full object-cover ' />
        </motion.div>
        <div className=' text-black ' >
          <motion.div
        variants={Fadleft(0.4)}
                initial="hidden"
                whileInView={"visible"}
               
                
           className='mt-10 space-y-6 font-averia font-bold lg:max-w-[400px] p-2   '>
            <h1 className=' mt-0 text-3xl uppercase pt-12'>Brand Info</h1>
            <p className=' '>Welcome to Fruit Store, where freshness meets quality! We are passionate about bringing you the finest selection of fresh, organic, and delicious fruits sourced from trusted farms around the world. At Fruit Store, we believe in the power of nature to nourish the body and mind, and we are committed to delivering this goodness straight to your doorstep.</p>
            <div
              
                 className=' sm:flex items-center justify-center md:block '>
                    <button className=' bg-primary text-white  p-2 rounded-lg hover:scale-110 duration-300  gap-2 w-[30%]   '>  Click Me </button>
                </div>
            


          </motion.div>

        </div>

      </div>
     
      </section>
      <section>
        <Banner2/>
      </section>
      
    
    </>
  )
}

export default Banner