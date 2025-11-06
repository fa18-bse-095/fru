import React from 'react'
import BannerImg from "../../assets/fruit2.png"
import { delay,motion } from 'framer-motion'
import { Fadleft, Fadright } from '../../utility/Animation'
import { IoMdDownload } from "react-icons/io";
import BannerImg2 from "../../assets/stra.jpg"

const bgStyle={
    backgroundImage :`url(${BannerImg2})`,
    backgroundPosition: "center",
    backgroundSize:"cover",
    backgroundRepeat: "no-repeat",
    width:"90%"
    

};

const Banner2 = () => {
  return (
    <section className=' '>
    <div style={bgStyle} className="container grid grid-cols-1 md:grid-cols-2 pt-0 text-white space-y-6 md:space-y-0 py-14  w-[100%] ">
        
        <div className=' text-black ' >
          <motion.div
        variants={Fadright(0.5)}
                initial="hidden"
                // whileInView={"visible"}
                whileInView={'visible'}
               
                
           className='mt-10 space-y-6 font-averia font-bold lg:max-w-[500px] ml-10 text-white   '>
            <h1 className=' mt-24 text-3xl uppercase pt-12 text-white'>Brand Info</h1>
            <p className=' text-md text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos neque porro facilis doloribus fugiat magnam. Sapiente error voluptatem fugit iure optio? Doloribus repellendus voluptate in. Provident saepe quia libero laudantium.</p>
            <div
              
                 className=' '>
                    <button className=' bg-primary text-white  p-2 rounded-lg hover:scale-110 duration-300  gap-2 w-[30%] flex items-center   '>   Download <IoMdDownload  className='text-xl' /> </button>
                </div>
            


          </motion.div>


        </div>
        <motion.div
        
        variants={Fadleft(0.9)}
        initial="hidden"
        whileInView={"visible"}
        transition={{type:"spring", stiffness:100}}
         className='  flex items-center justify-center  '>


          <img src={BannerImg} alt="" className=' w-[400px] md:max-w-[400px] h-full object-cover ' />
        </motion.div>

      </div>
      </section>
  )
}

export default Banner2