import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaBars, FaShoppingCart, FaTimes } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import ho from '../../assets/leaf.png';
import ResponsiveMenu from './ResponsiveMenu';

const NavbarMenu = [
  { id: 1, title: 'Home', link: '/' },
  { id: 2, title: 'Products', link: '/products' },
  { id: 3, title: 'About', link: '/about' },
  { id: 5, title: 'Contact', link: '/contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <>
      <nav>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="container flex justify-between items-center py-4 md:pt-4"
        >
          {/* Logo section */}
          <div className="text-2xl flex items-center gap-2 uppercase font-bold md:gap-1">
            <p className="text-primary">FK Fruit</p>
            <p className="text-secondary">Store</p>
            <img src={ho} className=' w-20 h-10' alt="" />
            {/* <FaLeaf className="text-green-500" /> */}
          </div>


          {/* Menu section */}
          <div className="hidden md:block">
            <ul className="flex items-center md:gap-1 lg:gap-6 text-gray-600">
              {NavbarMenu.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.link}
                    className="inline-block py-1 px-3 hover:text-primary hover:shadow-[0_2px_0_-1px] font-semibold"
                  >
                    {item.title}
                  </NavLink>
                </li>
              ))}
              <button
                className="relative text-2xl hover:bg-primary hover:text-white rounded-full p-2 hover:shadow-[0_1px] duration-500"
                onClick={addToCart}
              >
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </ul>
          </div>
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)}>
              {open ? <FaTimes size={30} /> : <FaBars size={30} />}
            </button>
          </div>
        </motion.div>
      </nav>
      <ResponsiveMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;