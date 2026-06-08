import { BookOpenCheck, Section, ShoppingCart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function Market(){
const [mangas, setMangas] = useState([]);
     useEffect(() => {
    fetch('https://api.mangadex.org/manga?limit=20&includes[]=cover_art')
      .then((res) => res.json())
      .then((data) => {
        setMangas(data.data);
      })
      .catch((err) => console.error("Error en el fetch:", err));
  }, []); 
    return (
    <section className="w-full min-h-screen  pt-[120px] p-5 ">
        <Target />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center h-auto w-full  gap-10">
        {mangas.map((manga, index) => {
          const { id, attributes } = manga;
          const title = attributes.title.en || attributes.title["ja-ro"] || "Sin título";

          const coverRel = manga.relationships.find(rel => rel.type === 'cover_art');
          const fileName = coverRel?.attributes?.fileName;

          const coverUrl = fileName
            ? `https://uploads.mangadex.org/covers/${id}/${fileName}.256.jpg`
            : 'https://placehold.co/400x600?text=No+Cover';

          return (
            <div key={id} className="group card bg-white flex flex-col dark:bg-neutral-800 dark:border-white dark:border w-full max-w-[400px] h-auto rounded-[30px] overflow-hidden lg:max-w-[95%]  shadow-2xl dark:shadow-xl dark:shadow-[darkgrey]" data-aos="fade-up">
             
             <div className="img-card w-full h-auto relative overflow-hidden  ">
              
                 <img className="w-full h-[470px] transition-all ease-in-out duration-400 cursor-pointer hover:scale-110 " src={coverUrl} alt="" />
             </div>
            
          <div className="text flex flex-col  text-center max-h-[400px] w-full items-center justify-center gap-2  md:h-auto">
            <h2 className={` h-[100px] justify-center items-center flex overflow-hidden  text-[1.5rem] font-bold dark:text-[#E5E5E5] ${title.length > 45 ? 'text-[14px]' : 'text-[1.5rem]'}`}>{title}</h2>
            <span className="font-bold text-[1.3rem] tracking-[7px] h-[25%] dark:text-[#E5E5E5]">{attributes.status}</span>
            <span className="font-bold text-[1.7rem] h-[25%] dark:text-[#E5E5E5]">{attributes.year || 'N.A'}</span>
            <Link className="w-[300px] text-center text-white mb-[30px] rounded-[15px] bg-red-900 text-[1rem] tracking-[6px] py-[10px] px-[100px] border" to={`/market/${index}`}>
            Learn more
           </Link>
          </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}




export function Target(){
    return(
        <section className=" text-[2rem] lg:text-[3rem] font-black w-full text-center  tracking-[10px] mb-[40px]" data-aos="fade-right">
            <div className="container-section flex items-center gap-4 justify-center items-center ">
                
                <h2 className="items-center justify-center gap-2 md:flex dark:text-[#E5E5E5]"> <Star  className="  hidden md:flex lg:text-[4rem] text-[red]" />Nuestros mejores mangas</h2>
            </div>
        </section>
    )
}
