
import { Star } from 'lucide-react'
import gif from '../assets/miGif.gif'
import gif2 from '../assets/miGif2.gif'

const messages = [
    {id:1, title:'.Q', text:'AIでもアイディア整理できますよね？', imagen:gif},
    {id:2, title:'.A', text:'はい。AIは情報整理やアイディアの拡張にはとても優れています。それっぽいアウトプットをすばやく出すのも得意です。しかし、実は“引き算”が苦手。本質を見抜いて“目的に合ったデザイン”を作ることは、デザイナーにしかできません。idearでは、あなたの想いの本質だけを残し、次に進めるための“伝わる形”に仕上げます。', imagen:gif2},
    {id:3, title:'.Q', text:'まだサービス名も決まっていない段階でも相談できますか？', imagen:gif},
    {id:4, title:'.A', text:'はい、大歓迎です！idearは、アイディアの“初期のモヤモヤした段階”こそサポートできるサービスです。名前・コンセプト・方向性など、まだ固まっていないことを一緒に壁打ちしながら整理していくので、何から始めればいいかわからない方にも安心してご利用いただけます。',imagen:gif2},
    {id:5, title:'.Q', text:'たった1回のセッションで本当にカタチになりますか？',imagen:gif},
    {id:6, title:'.A', text:'「完璧な完成品」ではなく、「動き出せるたたき台」をつくることがidearの目的です。壁打ちを通じて方向性を明確にし、そこから先につながるラフ（ロゴ／画面／コピーなど）を1〜3案ご提案します。一人では辿りつけなかった“最初の一歩”を、一緒にカタチにします。',imagen:gif},
]


export default function Faq(){
    return(
        <section className='w-full h-auto'  >
            {/* esta es al seccion del texto  */}
            <div className="container-section w-[90%] h-auto mx-auto mt-[100px]">
           <div className="container-text flex flex-col gap-3" data-aos="fade-right">
            <h2 className='font-bold text-[1.3rem] lg:tracking-[8px] flex items-center text-[#A9A9A9] gap-2 dark:text-[#E5E5E5]'><Star className='text-[#BCCCDC] dark:text-red-900'/>FAQ</h2>
            <span className='text-[1.2rem] font-bold text-[#A9A9A9] lg:text-[2rem] dark:text-[#E5E5E5]'>
                お客様からよく寄せられる質問
            </span>
           </div>

            {/* esta es la seccion de los gifs */}
                <div className="container-gif w-full h-auto justify-center  flex mt-[50px] flex gap-7 lg:hidden" data-aos="fade-right">
                <div className="circle-gif h-[140px] shadow-2xl w-[140px] flex items-end justify-center rounded-[50%] border overflow-hidden z-100 dark:hidden">
                <img className='h-[130px] w-[130px] ' src={gif} alt="" />
            </div>
            <div className="circle-gif h-[140px] shadow-2xl w-[140px] flex items-end justify-center rounded-[50%] border overflow-hidden z-100 dark:hidden">
                <img className='h-[130px]  w-[130px] scale-x-[-1]' src={gif2} alt="" />
            </div>
            </div>

         {/* esta sera la seccion de los mensajes */}

             <div className="container-messages mt-[100px] flex flex-col gap-2  items-center justify-center w-[100%]">
                {messages.map((message)=>(
                    <div 
      key={message.id} 
      className={`flex items-center flex-col  justify-center p-4 gap-7 w-full  ${message.title === '.A' ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                        <div data-aos="fade-down" className={`img md:w-[10%] overflow-hidden shadow-2xl shadow-red-200 dark:shadow-[#FFD700] border rounded-[50%] ${message.imagen === gif ? 'bg-red-400' : 'bg-green-400'} `}>
                            <img src= {message.imagen} className='hidden md:flex' alt="" />
                        </div>
                        <div  className={`w-full border dark:shadow-xl dark:shadow-zinc-500 flex flex-col items-start justify-center gap-1 p-2 md:w-[90%] rounded-[30px] lg:flex-row lg:items-center lg:justify-start lg:gap-7 lg:pl-4 dark:bg-[#FF3131] ${message.title === '.A' ? 'h-auto bg-gray-50 ' : 'h-[100px] bg-[#D1D1D133] dark:bg-red-900'}`} data-aos="fade-down">
                            <span className={`font-bold text-[1.5rem] dark:text-[#C0C0C0] ${message.title === ".A" ? 'text-red-500 max-w-[1000px]' : 'text-black '}` }>{message.title}</span>
                            <p className={`font-bold text-[1rem] lg:text-[1.2rem] dark:text-[#C0C0C0] ${message.title ==='.A' ? 'max-w-[600px] h-auto' : 'max-w-auto'}`}>{message.text}</p>.
                        </div>
                    </div>
                ))}
             </div>
        



            </div>
        </section>
    )
}