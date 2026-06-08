import { useEffect, useState } from "react";
// CORRECCIÓN: Se quitan las librerías rotas y se importa correctamente Link junto a useParams
import { useParams, Link } from "react-router-dom"; 

export function NewDetail(){

    const { id } = useParams();

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.jikan.moe/v4/anime/21/news')
        .then((res) => res.json())
        .then((data) => {
            const selectedArticle = data.data[id];
            setArticle(selectedArticle);
            setLoading(false);
        })
        .catch((err) => {
            console.error('error al traer el detalle', err);
            // CORRECCIÓN: Cambiado de FileSpreadsheetIcon a un booleano falso
            setLoading(false); 
        });
    }, [id]);
   
    if(loading){
        return(
            <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-[#212922]">
                <h2 className="text-2xl font-bold dark:text-white animate-pulse">Cargando artículo...</h2>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="w-full h-screen flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#212922] text-black dark:text-[#E5E5E5]">
                <h2 className="text-2xl font-bold">No se encontró la noticia</h2>
                <Link to="/news" className="text-[#721121] font-bold underline">Volver a Noticias</Link>
            </div>
        );
    }

    return (
        <section className="w-full min-h-screen pt-[120px] pb-12 px-6 md:px-12 bg-white dark:bg-[#212922] text-black dark:text-[#E5E5E5]">
            <div className="max-w-[800px] mx-auto flex flex-col gap-6">
                
                <Link to="/news" className="text-[#721121] dark:text-red-400 font-bold hover:underline mb-4 inline-block">
                    ← Volver a noticias
                </Link>
                
                <h1 className="text-3xl md:text-5xl font-black leading-tight">
                    {article.title}
                </h1>
                
                <div className="w-full max-h-[500px] overflow-hidden rounded-xl shadow-2xl my-4">
                    <img className="w-full h-full object-cover" src={article.images?.jpg?.image_url} alt={article.title} />
                </div>

                <p className="text-lg md:text-xl font-medium text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                    {article.excerpt}
                </p>

                <div className="mt-8 border-t border-gray-300 dark:border-gray-700 pt-6">
                    <a 
                        href={article.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-block rounded-[20px] bg-[#721121] text-white px-8 py-3 font-bold shadow-lg hover:bg-opacity-90 transition-all tracking-[2px]"
                    >
                        Leer nota completa en MyAnimeList
                    </a>
                </div>
            </div>
        </section>
    );
}