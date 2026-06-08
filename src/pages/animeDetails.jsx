

import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams , Link} from "react-router-dom"



export function AnimeDetails(){

    const {id} = useParams();

    const [anime,setAnimes] = useState(null);
    const [loading,setLoading] = useState(true);
    

    useEffect(()=>{
        fetch('https://api.jikan.moe/v4/anime')
        .then((res)=>res.json())
        .then((data)=>{
            const animeSeleccionado = data.data[id];
            setAnimes(animeSeleccionado);
            setLoading(false)
        })
        .catch((err)=>{
            console.error('error en la carga', err);
            setLoading(false)
        })
    },[id]);

    if (loading) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-[#212922] px-[20px]">
                <h2 className="text-2xl font-bold dark:text-white animate-pulse">Cargando anime...</h2>
            </div>
        );
    }

    if (!anime) {
        return (
            <div className="w-full h-screen flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#212922] text-black dark:text-[#E5E5E5]">
                <h2 className="text-2xl font-bold">No se encontró el anime</h2>
                <Link to="/" className="text-[#721121] font-bold underline">Volver al inicio</Link>
            </div>
        );}

        const title = anime.title_english || anime.title || "Anime sin título";
    const synopsis = anime.synopsis || "Sin sinopsis disponible.";
    const imageUrl = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url;


   return(
        <section className="w-full min-h-screen pt-[120px] pb-12 px-6 md:px-12 bg-white dark:bg-[#212922] text-black dark:text-[#E5E5E5]">
            <div className="max-w-[900px] mx-auto flex flex-col gap-8">
                
         
                <Link to="/" className="text-[#721121] dark:text-red-400 font-bold hover:underline inline-block">
                    ← Volver a la lista
                </Link>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
         
                    <div className="w-full shadow-2xl rounded-xl overflow-hidden md:col-span-1">
                        <img 
                            className="w-full h-auto object-cover" 
                            src={imageUrl} 
                            alt={title} 
                        />
                    </div>

          
                    <div className="md:col-span-2 flex flex-col gap-4">
                        <h1 className="text-3xl md:text-5xl font-black leading-tight text-[#212922] dark:text-white">
                            {title}
                        </h1>
   
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-gray-200 dark:bg-gray-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                                Tipo: {anime.type}
                            </span>
                            <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200 text-xs font-bold px-3 py-1 rounded-full">
                                <Star/> {anime.score || 'N/A'}
                            </span>
                            <span className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200 text-xs font-bold px-3 py-1 rounded-full uppercase">
                                Episodios: {anime.episodes || '??'}
                            </span>
                        </div>

                        <hr className="border-gray-300 dark:border-gray-700 my-2" />
                        <h3 className="text-xl font-bold">Sinopsis</h3>
                        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-h-[300px] overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            {synopsis}
                        </p>

                    </div>

                </div>
            </div>
        </section>
    )
}
    