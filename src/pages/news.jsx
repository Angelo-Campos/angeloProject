import { BookOpenText,  Search } from "lucide-react";
import { useEffect, useState } from "react"

import { Link } from "react-router-dom";


export  function Title(){
    return(
        <section className="w-full text-center h-auto mt-[100px] mx-auto flex flex-col gap-10">
            <div className="container flex gap-4 items-center justify-center h-auto  mx-auto" data-aos="fade-right">
                <button><BookOpenText className="text-[#721121]" size={40} strokeWidth={2}/></button>
            <h1 className=" text-[2rem] md:text-[2.5rem]  lg:text-[4rem] font-bold tracking-[10px] dark:text-[#E5E5E5] ">Anime news</h1>
           
            </div>
            
                
            <p data-aos="fade-right" className=" text-[1.5rem] md:text-[2rem] lg:text-[2.5rem] tracking-[5px] font-bold flex gap-4 justify-center items-center dark:text-[#E5E5E5]">You can find the latest news in this section</p>
            
        </section>
    )
}






export default function News(){
    const [news,setNews] = useState([]);
    useEffect(()=>{
        fetch('https://api.jikan.moe/v4/anime/21/news')
        .then((res)=>res.json())
        .then((data)=>{
            setNews(data.data);
        })
        .catch((err)=>{
            console.error('erro al consumir el api')
        })
    },[])
    return(
        <>
        <Title/>
        <section className="w-full h-auto mt-[100px]">
            <div className="container-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[90%] mx-auto place-items-center gap-7 ">
             {news.map((item,index)=>(
                <div key={index} className=" w-full max-w-[600px]  overflow-hidden h-[700px] lg:w-[100%] shadow-2xl shadow-black-100 overflow-hidden dark:shadow-xl dark:shadow-[darkgrey] dark:border dark:border-white flex flex-col gap-3" data-aos="fade-up">
                    <div className="img w-full h-[65%] shadow-2xl  shadow-[#E7ECEF] transition-all duration-300 cursor-pointer dark:shadow-none">

                    <img className="h-[100%] w-full " src={item.images?.jpg?.image_url} alt="" />

                    </div>
                    <div className="text w-full h-[35%] flex flex-col items-center justify-center text-center gap-4">
                        <h2 className="font-black lg:text-[1.2rem] text-[#212922] dark:text-[#E5E5E5]">{item.title}</h2>
                        <p className="font-bold lg:text-[1.1rem] text-[#212922] h-[50%] overflow-hidden dark:text-[#E5E5E5]">{item.excerpt}</p>
                      <Link to={`/news/${index}`}>
                         <button className="rounded-[20px] border px-[30px] py-[10px] bg-gray-50 transition-all ease-in-out duration-500 cursor-pointer hover:shadow-2xl shadow-2xl  hover:shadpw-[#270722] hover:text-white hover:bg-[#721121] mb-[20px] text-[1.3rem] tracking-[8px] dark:bg-red-900 dark:text-[#E5E5E5]">Learn more</button></Link>
                    </div>
                </div>
             ))}
            </div>
            </section>
            </>
    )
}

