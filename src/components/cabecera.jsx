import { BookOpen, Menu, Newspaper, Search, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom"; 
import DarkModeBtn from "./darkmode";

export default function Cabecera(){
    const location = useLocation();
    

        const [isOpen, setIsOpen] = useState(false);

    
  
  const esInicio = location.pathname === "/";
    return(
        
     <section className="w-full h-[100px]  ">
            <div className="container-header  w-[100%] px-[10%] shadow-2xl h-[100px] flex justify-between items-center mx-auto fixed z-1000 lg:px-[5%] bg-gray-100 dark:bg-[#1A1A1A] dark:shadow-xl dark:shadow-zinc-300">
                <Link to="/" className="no-underline">
          <h1 className="font-bold text-[2rem] text-black hover:text-red-600 transition-colors dark:text-[#E5E5E5]">
            /Idear
          </h1>
        </Link>
        <DarkModeBtn/>
                <button onClick={()=>setIsOpen(!isOpen)} className="text-[red] text-[2rem] lg:hidden"><Menu size={35} strokeWidth={1.75} /></button>
               
                    <div  className={`buttons  absolute top-[100px] h-[100vh] min-[0]:left-0 flex flex-col bg-black  min-[0]:w-full min-[0]:items-center min-[0]:text-center min-[0]:justify-center min-[0]:gap-16 min-[550px]:w-[70%] min-[550px]:left-auto min-[550px]:right-0 bg-gray-50 shadow-2xl lg:flex-row lg:static lg:bg-transparent lg:flex lg:h-auto lg:w-auto lg:shadow-none transition-all duration-500 ease-in-out lg:items-center  ${isOpen ?  'flex dark:shadow-2xl dark:shadow-white lg:dark:shadow-none opacity-100 pointer-events-auto dark:bg-[#1A1A1A]':'  opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'}` } >
                        <Link to="/cart">
                        <button className=" text-black w-full tracking-[3px]   min-[0]:text-[1.6rem] w-[95%] text-center mx-auto transition-all duration-600 ease-in-out   cursor-pointer hover:-translate-y-3 hover:text-red-900 hover:py-[20px] lg:text-[1rem] dark:text-[#E5E5E5] "><ShoppingCart /></button>
                       </Link>
                        <Link to="/news">
                        <button onClick={()=>setIsOpen(!isOpen)} className=" text-black tracking-[6px]  gap-2 min-[0]:text-[1.6rem] w-[95%] text-center mx-auto transition-all duration-600 ease-in-out cursor-pointer hover:-translate-y-6  hover:text-red-900 lg:text-[1rem] dark:text-[#E5E5E5] ">アニメ／マンガのニュース</button></Link>
                        <Link to="/contact">
                        
                        <button onClick={()=>setIsOpen(!isOpen)} className=" text-black  tracking-[6px] flex items-center gap-2 min-[0]:text-[1.6rem] w-[95%] text-center transition-all duration-600 ease-in-out cursor-pointer hover:-translate-y-6 hover:text-red-900 hover:py-[20px] lg:text-[1rem] dark:text-[#E5E5E5] ">アニメ</button>
                        </Link>
                        <Link to="/contact-us">
                        <button onClick={()=>setIsOpen(!isOpen)} className=" text-black tracking-[6px]  gap-2 min-[0]:text-[1.6rem] w-[95%] text-center mx-auto transition-all duration-600 ease-in-out cursor-pointer hover:-translate-y-6 hover:text-[red] lg:text-[1rem] hover:py-[20px] dark:text-[#E5E5E5] ">接触 </button></Link>
                <Link to="/market" className="">
            <button onClick={()=>setIsOpen(!isOpen)} className=" text-black tracking-[6px]  gap-2 min-[0]:text-[1.6rem]  text-center mx-auto transition-all duration-600 ease-in-out cursor-pointer hover:-translate-y-6 hover:text-[red] lg:text-[1rem] hover:py-[20px] dark:text-[#E5E5E5] ">
               漫画
            </button>
          </Link>
                
                </div>
            </div>
        </section>
    )
}