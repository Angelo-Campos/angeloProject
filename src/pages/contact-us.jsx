
import video1 from "../assets/video.mp4";

import { motion } from "framer-motion";




export default function ContactUs(){
    useEffect(() => {
        const audio = new Audio('/audio.m4a');
        audio.volume = 0;
        audio.play().catch(e => console.log("Haz clic en la página para que suene"));

        return () => audio.pause(); 
    }, []);
    return(
            

        <>
           
    <section className="h-auto w-full ">
        <div className="container-section w-[100%] h-auto mx-auto relative flex items-center justify-center">
            
            <video autoPlay loop  playsInline className="object-cover w-full h-[100vh]" src={video1}>
                
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black/20 z-10"></div>
            <div className="texto absolute z-20 text-center flex flex-col gap-4">
                <span className="text-transparent [text-shadow:_2px_2px_4px_rgb(0_0_0_/_40%)] bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-200  text-[2rem] md:text-[1.7rem] lg:text-[3rem] font-bold z-20 drop-shadow-sm">リーは見て発見する</span>
                <h1 className="text-transparent [text-shadow:_2px_2px_4px_rgb(0_0_0_/_40%)] bg-clip-text bg-gradient-to-r from-gray-100 via-gray-400 to-gray-200 text-[2rem] lg:text-[5rem] font-bold z-20 drop-shadow-sm md:text-[3rem]">私たちのアドバイザーに連絡してください</h1>
            </div>
        </div>
    </section>
    <Carrusel/>
    <Form/>
    </>
    )
}


import logo1 from "../assets/icono1.png"
import logo2 from "../assets/icono2.png"
import logo3 from "../assets/icono3.png"
import logo4 from "../assets/icono4.png"
import logo5 from "../assets/icono5.png"
import { audio, div, img, section } from "framer-motion/client";
import { useEffect } from "react";
import { CarruselAnimation } from "../animations/carruselAnimation";
const logos = [
  {id:1, src: logo1, alt: 'html' },
  {id:2, src: logo2, alt: 'React' },
  {id:3, src: logo3, alt: 'Tailwind' },
  {id:4, src: logo4, alt: 'Tailwind' },
  {id:5, src: logo5, alt: 'Tailwind' },
  

  
];

export function Carrusel(){
    return(
        <section className="w-full h-auto mt-[100px] ">
            <div className="container-section w-[90%] mx-auto  ">
                <CarruselAnimation speed={15} className="w-[60%] mx-auto flex items-center justify-center  py-[20px] h-auto lg:h-[300px]">
                {logos.map((logo)=>(
                    <div className="w-[100px]  bg-white flex items-center justify-center shrink-0 h-[100px]  rounded-full shadow-white shadow-2xl md:w-[150px] md:h-[150px] lg:w-[150px] lg:h-[150px] "  key={logo.id}>
                        <img className="w-[50%] h-[50%] " src={logo.src} alt={logo.alt} />
                    </div>
                ))}
                </CarruselAnimation>
            </div>
        </section>
    )
}


export function Form(){
    return(
        <section className="w-full h-auto mt-[100px] ">
            <div className="container-section w-full h-auto text-center ">
                <div className="title flex flex-col items-center justify-center gap-5">
                <span className="text-[2rem] font-bold dark:text-[#E5E5E5]">Contact Us</span>
                <h2 className="text-[4rem] font-black dark:text-[#E5E5E5]">Let's talk about <br />Your Project</h2>
               <p className="text-[1.3rem] font-bold dark:text-[#E5E5E5]">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio autem sapiente <br />Lorem ipsum dolor sit amet.</p>
               </div>
               <div className="form mt-[100px] w-[90%] lg:w-[70%] mx-auto border min-h-[500px] rounded-[20px] grid grid-cols-1 lg:grid-cols-2 gap-4 p-8 dark:border dark:border-white">
    <input 
        className="border h-[45px] px-4 w-full rounded dark:text-[#E5E5E5] rounded-[20px]" 
        type="text" 
        placeholder="First Name" 
    />
    <input 
        className="border h-[45px] px-4 w-full rounded dark:text-[#E5E5E5] rounded-[20px]" 
        type="text" 
        placeholder="Last Name" 
    />
    <input 
        className="border h-[45px] px-4 w-full rounded dark:text-[#E5E5E5] rounded-[20px]" 
        type="text" 
        placeholder="Email Address" 
    />
    <input 
        className="border h-[45px] px-4 w-full rounded dark:text-[#E5E5E5] rounded-[20px]" 
        type="text" 
        placeholder="Phone Number" 
    />
    <div className="last col-span-1 lg:col-span-2">
        <textarea 
            className="border w-full h-[150px] p-4 rounded resize-none" 
            placeholder="Your Message"
        ></textarea>
    </div>
    <button className="col-span-1 lg:col-span-2 bg-black text-white py-3 rounded-[20px] font-semibold hover:bg-gray-800 transition-colors dark:bg-red-900">
        Send Message
    </button>
</div>
               
            </div>
        </section>
    )
}