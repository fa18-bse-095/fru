

import React from 'react';
import { motion } from 'framer-motion';
import { Fadleft, Fadup } from '../../utility/Animation';
import Banner2 from '../Banner/Banner2';
import { FaShoppingCart } from 'react-icons/fa';
import Fruit1 from "../../assets/fruit/apple.png";
import Fruit2 from "../../assets/fruit/avocado.png";
import Fruit3 from "../../assets/fruit/cherry.png";
import Fruit4 from "../../assets/fruit/orange.png";
import Fruit5 from "../../assets/fruit/banana.webp";
import Fruit6 from "../../assets/fruit/peach.webp";
import Fruit7 from "../../assets/fruit/grapes.jpg";
import Fruit8 from "../../assets/fruit/pineapple.jpg";

const MenuData = [
  { id: 1, title: "Fresh Apple", price: "1kg: $300.pkr", img: Fruit1, delay: 0.3 },
  { id: 2, title: "Avocado", price: "1kg: 300.pkr", img: Fruit2, delay: 0.4 },
  { id: 3, title: "Cherry", price: " 1kg: 500.pkr", img: Fruit3, delay: 0.5 },
  { id: 4, title: "Orange", price: "1kg: 450.pkr", img: Fruit4, delay: 0.6 },
  { id: 5, title: "Banana", price: " 1 Dozen: 200.pkr", img: Fruit5, delay: 0.7 },
  { id: 6, title: "Grapes", price: "1kg: 350.pkr", img: Fruit6, delay: 0.8 },
  { id: 7, title: "Peach", price: "1kg: 250.pkr", img: Fruit7, delay: 0.9 },
  { id: 8, title: "Watermelon", price: " 1kg:80.pkr", img: Fruit8, delay: 1.0 },
];

const Menu = ({ addToCart }) => {
  return (
    <>
      <div className="container pt-12 pb-20">
        <motion.h1
          variants={Fadup(0)}
          initial="hidden"
          whileInView={"visible"}
          className="text-3xl font-bold uppercase text-center pb-10 text-primary"
        >
          Our Menu
        </motion.h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {MenuData.map((item) => (
            <motion.div
              key={item.id}
              variants={Fadleft(item.delay)}
              initial="hidden"
              whileInView={"visible"}
              whileHover={{ scale: 1.05 }}
              className="bg-primary/70 text-white rounded-3xl p-2 shadow-md flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-[60px] mb-2 scale-110 transform -translate-y-6"
              />
              <h1 className="text-lg font-semibold">{item.title}</h1>
              <p className="text-lg font-bold text-white">{item.price}</p>
              <button
                onClick={() => addToCart(item.title)}
                className="mt-4 bg-green-500 text-white py-1 px-3 rounded-lg flex items-center gap-2 hover:bg-green-600"
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <Banner2 />
    </>
  );
};

export default Menu;
