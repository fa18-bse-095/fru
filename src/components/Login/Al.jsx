

import kit from "../../assets/berries.jpg"

import Register from "./Register";


const bgStyle={
    // backgroundImage :`url(${kit})`,
    // backgroundPosition: "center",
    // backgroundSize:"cover",
    // backgroundRepeat: "no-repeat",
    // width:"100%"
    backgroundImage :`url(${kit})`,
    backgroundPosition: 'center',
    backgroundSize :"cover",
    backgroundRepeat:'no-repeat',
    width:'100%',
    

};

const Al = () => {
  return (
    <>
        <div style={bgStyle} className=' container text-white h-[100vh] flex justify-center items-center'>
        <Register/>
        <br />
       
        
        

        </div>
    </>
  )
}

export default Al