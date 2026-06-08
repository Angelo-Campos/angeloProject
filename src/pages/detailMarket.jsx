
import { useEffect, useState } from "react";
import { useParams,Link } from "react-router-dom";


export function MarketDetail(){
  const {id} = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetch('https://api.mangadex.org/manga?limit=20&includes[]=cover_art')
    .then((res)=>res.json())
    .then((data)=>{
        const selectedManga = data.data[id];
        setArticle(selectedManga);
        setLoading(false);
    })
  },[id]);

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
    const title = article.attributes?.title?.en || article.attributes?.title?.["ja-ro"] || "Manga sin título";
  

  const description = article.attributes?.description?.en || "Sin descripción disponible.";


  const coverRelationship = article.relationships?.find(rel => rel.type === "cover_art");
  const coverFileName = coverRelationship?.attributes?.fileName;

  const coverUrl = coverFileName 
    ? `https://uploads.mangadex.org/covers/${article.id}/${coverFileName}`
    : "https://via.placeholder.com/400x600?text=Sin+Portada";

    return(
       <section className="w-full min-h-screen pt-[120px] pb-12 px-6 md:px-12 bg-white dark:bg-[#212922] text-black dark:text-[#E5E5E5]">
          <div className="max-w-[900px] mx-auto flex flex-col gap-8">
              
              <Link to='/market' className="text-[#721121] dark:text-red-400 font-bold hover:underline inline-block">
                 ← Volver a ver más mangas
              </Link>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                  
                  {/* Contenedor de la Imagen de Portada */}
                  <div className="w-full shadow-2xl rounded-xl overflow-hidden md:col-span-1">
                      <img 
                          className="w-full h-[550px] object-cover" 
                          src={coverUrl} 
                          alt={title} 
                      />
                  </div>

                  {/* Contenedor de los Textos */}
                  <div className="md:col-span-2 flex flex-col gap-4 overflow-hidden">
                      <h1 className="text-3xl md:text-5xl font-black leading-tight text-[#212922] dark:text-white">
                          {title}
                      </h1>
                      
                      <div className="flex gap-2">
                          <span className="bg-gray-200 dark:bg-gray-700 text-xs font-bold px-3 py-1 rounded-full uppercase">
                              Status: {article.attributes?.status}
                          </span>
                          <span className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200 text-xs font-bold px-3 py-1 rounded-full uppercase">
                              Content: {article.attributes?.contentRating}
                          </span>
                      </div>

                      <hr className="border-gray-300 dark:border-gray-700 my-2" />

                      <h3 className="text-xl font-bold">Sinopsis</h3>
                      <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-h-[300px] overflow-y-auto pr-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                      {description}
                  </p>
                  </div>

              </div>
          </div>
      </section>
    )
}