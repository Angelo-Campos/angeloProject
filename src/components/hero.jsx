import miImagen from '../assets/mi-imagen.svg'
import miShape from '../assets/shape.png'
import Berserk from '../assets/berserk.gif'
export default function Hero(){
    return(
        <section className="w-full h-auto " data-aos="fade-down">
            <div className="container-section w-[90%] h-auto mt-[70px] mx-auto gap-12 flex flex-col items-center justify-center lg:flex-row lg:justify-between ">
                <div className="text-hero text-center flex flex-col items-center justify-start gap-7 lg:max-w-[50%] lg:text-left  lg:items-start">
                <h2 className="font-black text-[#A9A9A9] text-[1.9rem] md:text-[2.3rem] lg:text-[3.7rem] dark:text-[#E5E5E5]">あなたの情熱を次のレベルに引き上げる</h2>
                <p className="font-bold text-[0.9rem] md:text-[1.3rem] dark:text-[#E5E5E5]">あなたの毎日のアニメとマンガの摂取量。お気に入りのシリーズを一か所で探検し、発見し、最新情報を保ちましょう。</p>

                <button className="px-[20px] py-[10px] rounded-[10px] text-[1rem] bg-[#8B0000] text-white lg:text-[1.5rem] ">お問い合わせ</button>
                
                
                </div>
                <div class=" h-auto w-[60%] relative items-center justify-center flex flex-col lg:max-h-[800px]   mx-auto aspect-square">
                     
                    <img data-aos="fade-right" className='h-full w-full z-100 rounded-full object-cover shadow-2xl shadow-[darkgrey]' src={Berserk} alt="" />
                   
                </div>
            </div>
        </section>
    )
}
