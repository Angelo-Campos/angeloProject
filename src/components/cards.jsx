import micard1 from '../assets/imagenRoja1.png'
import micard2 from '../assets/imagenRoja2.png'
import micard3 from '../assets/imagenRoja3.png'
import gif1 from '../assets/guts.gif'
import gif2 from '../assets/nakoshi.gif'
import gif3 from '../assets/miyamoto.gif'



const elements = [
  {id:1, img: gif1, title:'Step 01', subtitle:'壁打ちミーティング', text:'60分の壁打ちセッションを通して、あなたの考えや構想をじっくりヒアリング＆整理します。'},
  {id:2, img: gif2, title:'Step 02', subtitle:'コンセプト設計', text:'あなたの想いを“言語化”し、ブランドの軸をつくります。。'},
  {id:3, img: gif3, title:'Step 03', subtitle:'デザインラフ作成', text:'コンセプトに基づき、ロゴ/名刺/Webサイト(キービジュアル)。'},
]


export default function Cards(){
    return( 
        <section className='w-full h-auto'  >
            <div className="container-section w-[90%] mx-auto h-auto mt-[50px]  flex flex-col gap-7 items-center lg:flex-row lg:justify-around lg:gap-3" data-aos="fade-up">
                {elements.map((element)=>(
                    <div key={element.id} className='h-[450px] dark:bg-[#1E1E1E] dark:border-[#D1D1D1] w-[100%] border transition-all duration-500 ease-in-out cursor-pointer hover:-translate-y-6 hover:shadow-2xl hover:shadow-red-100 flex flex-col dark:shadow-[darkgrey] dark:shadow-2xl rounded-[30px] lg:w-[33%] max-w-[600px] '
                    >
                    <img className='h-[60%] w-[100%] border rounded-[30px]' src={element.img} alt="" />
                    <div className="text-card flex flex-col  justify-center text-left h-[40%] w-full pl-[30px] gap-3 overflow-hidden">
                    <h1 className=' font-bold text-[1.3rem] text-[#8B0000] dark:text-[#D1D1D1]'>{element.title}</h1>
                    <span className='font-black text-[1.5rem] dark:text-[#D1D1D1]'>{element.subtitle}</span>
                    <p className='text-[1 rem] font-bold dark:text-[#D1D1D1]'>{element.text}</p>
                    </div>
                    </div>
                ))}
            </div>
        </section>
    )
}