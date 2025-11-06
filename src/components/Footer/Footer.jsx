import React from "react";
import { FaLeaf, FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";
import { Fadup } from "../../utility/Animation";

const Footer = () => {
  return (
    <footer className="py-6 bg-primary/10 mt-2 lo">
      <motion.div
        variants={Fadup(0.1)}
        initial="hidden"
        whileInView="visible"
        className="container flex flex-col md:flex-row items-start justify-between gap-8"
      >
        {/* Brand Section */}
        <div className="flex flex-col items-start gap-2">
          <div className="flex gap-2 text-3xl items-center font-bold uppercase">
            <h1 className="text-primary">FK Fruit</h1>
            <p className="text-secondary">Store</p>
            <p className="text-green-600">
              <FaLeaf />
            </p>
          </div>
          <p className="text-black font-semibold font-averia max-w-xs mt-2">
            Delivering the freshest fruits straight to your doorstep. Eat healthy, live healthy!
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-black font-bold">Quick Links</h2>
          <ul className="text-black space-y-2">
            <li>
              <a href="/" className="hover:text-primary transition">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-primary transition">
                Products
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-primary transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl text-black font-bold">Contact Us</h2>
          <p className="text-black">
            Email: <a href="mailto:yasinahmad919@gmail.com" className="hover:text-primary transition">yasinahmad919@gmail.com</a>
          </p>
          <p className="text-black">Phone: +923411190506</p>
          <p className="text-black">Address: 123 Gumbad Maira Mingora Swat</p>
        </div>

        {/* Social Media Links */}
        <div>
          <h2 className="text-xl font-bold text-black">Follow Us</h2>
          <div className="flex items-center gap-4 mt-4 text-4xl bg-bltext-black  rounded-3xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="text-blue-500 hover:scale-125 duration-200 cursor-pointer" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="text-pink-600 hover:scale-125 duration-200 cursor-pointer" />
            </a>
            <a
              href="https://wa.me/923411190506"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 duration-200 cursor-pointer"
            >
              <FaWhatsapp className="text-green-600 " />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-sky-400 hover:scale-125 duration-200 cursor-pointer" />
            </a>
          </div>
        </div>
      </motion.div>

      
      <div className="mt-14 border-t border-black pt-2 pb-0 text-center text-black font-bold">
        <p>
          Fruit Store.| Designed with ❤️ by Yasin Ahmad.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

