import { motion } from 'framer-motion';
import React from 'react';
import { FaShoppingCart } from "react-icons/fa";
import HeroPng from "../../assets/fruit-plate.png";
import Kp from "../../assets/leaf.png";
import { Fadleft, Fadright } from '../../utility/Animation';

const Hero = () => {
    

    return (
        <>
            <section>
                <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative  ">
                    <div className=' flex flex-col  justify-center py-14 md:py-0 relative z-10 '>
                        <div className=' text-center md:text-left space-y-2 lg:max-w-[400px]'>
                            <motion.h1
                                variants={Fadright(0)}
                                initial="hidden"
                                whileInView={"visible"}


                                className=' text-5xl  lg:text-6xl font-bold font-averia leading-relaxed md:leading-loose text-primary  '>Healthy
                                <br />
                                Fresh <span className=' text-secondary'>Fruits</span>
                            </motion.h1>
                            <motion.p
                                variants={Fadright(0.1)}
                                initial="hidden"
                                whileInView={"visible"}
                                className=' text-2xl capitalize font-bold font-averia '>order now for fresh healthy <br /> life</motion.p>
                            <motion.p
                                variants={Fadright(0.2)}
                                initial="hidden"
                                whileInView={"visible"}
                                className=' font-bold font-averia capitalize tracking-wider text-md text-gray-500 '>"Freshness in every bite, health in every choice! Your journey to vibrant living starts here, where nature’s sweetest gifts are handpicked just for you. Taste the goodness, embrace the freshness, and nourish your soul—one fruit at a time!"</motion.p>
                            <motion.div
                                variants={Fadright(0.3)}
                                initial="hidden"
                                whileInView={"visible"}
                                className=' flex justify-center'>
                                <button className=' bg-primary text-white  p-2 rounded-lg hover:scale-125 duration-300 flex items-center gap-2  '> <span><FaShoppingCart /></span> Order Now </button>
                            </motion.div>

                        </div>
                    </div>
                    <div className=' flex justify-center items-center'>
                        <motion.img
                            initial={{ opacity: 1, rotate: 360 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            transition={{
                                duration: 9, // Duration of one full cycle
                                delay: 0.5,
                                repeat: Infinity, // Repeats indefinitely
                                repeatType: "loop", // Loops seamlessly
                            }}



                            src={HeroPng} alt="" className=' w-[350px] md:w-[450px] drop-shadow' />
                    </div>
                    <div className=' absolute top-14 md:top-0 right-1/2 blur-sm opacity-100 rotate-[40deg] '>
                        <motion.img
                            variants={Fadleft}
                            initial={{ opacity: 1, y: -200, rotate: 70 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 10, delay: 0.1 }}

                            src={Kp} alt=""  className=' w-full md:max-w-[300px]  ' />
                    </div>

                </div>
            </section>
        </>
    )
}

export default Hero