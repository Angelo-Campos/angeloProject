import { section } from "framer-motion/client";
import {  Menu, Tv, TvMinimalPlay } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Contact(){
    return(
        <>
        
        <section className="w-full h-[auto] mt-[100px]" data-aos="fade-right">
            <div className="container-section flex flex-col w-[90%] mx-auto h-auto gap-4 items-center justify-center mb-[100px]">
                <h1 className="text-[2.1rem] tracking-[2px] md:text-[3rem] lg:text-[4rem] font-black flex items-center justify-center gap-4 dark:text-[#E5E5E5]"><TvMinimalPlay className="text-red-600" size={42} strokeWidth={1.9} />Our best animes</h1>
                <span className="text-[1.3rem] font-black md:text[1.6rem] lg:text-[2rem] dark:text-[#E5E5E5]">You have a lot of animes to watch</span>
              
            </div>
        </section>
        <Form/>
        </>
    )
} 


export function Form(){
    const [animes, setAnimes] = useState([]);
    useEffect(()=>{
        fetch('https://api.jikan.moe/v4/anime')
        .then((res)=>res.json())
        .then((data)=>{
            setAnimes(data.data);
        })
         
    },[])
    return(
        <section w-full h-auto>
            <div className="cntainer-section place-items-center w-[90%] mx-auto  h-auto grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 ">
                {animes.map((anime, index)=>(
                    <div key={anime.mal_id} className="h-[700px]   w-[100%] max-w-[550px] rounded-[20px] overflow-hidden items-center flex flex-col shadow-2xl shadow-grey-400 lg:w-[100%] dark:border dark:border-white dark:shadow-xl dark:shadow-[darkgrey]" data-aos="fade-up">
                        <div className="img h-[70%] w-full  relative">
                         <button className="absolute text-white p-[10px] bg-red-600 right-[30px] top-[30px] rounded-[10px] transition-all duration-600 cursor-pointer hover:scale-120  hover:bg-transparent hover:text-grey"><Tv size={32} strokeWidth={2} /></button>
                        <img className="w-full  h-full shadow-2xl " src={anime.images.jpg.image_url} alt="" />
                        </div>
                        <div className="text h-[30%] items-center justify-center flex text-center w-full flex flex-col">
                        <h3 className="text-[1.3rem] overflow-hidden flex items-center  h-[50%] md:py-[10%] md:text-[1.4rem] lg:text-[1.6rem] font-bold tracking-[5px] dark:text-[#E5E5E5]">{anime.title}</h3>
                        <div className="container-button h-[50%] items-center flex justify-center">
                         <Link className="text-white py-[10px] px-[70px] rounded-[15px] bg-red-900 text-[1.2rem]" to={`/contact/${index}`}>
                       Watch Now
                        </Link>
                        </div>
                        </div>
                    </div>
                )

                
                )}
            </div>
        </section>
    )
}