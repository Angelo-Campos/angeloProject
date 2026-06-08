import { CircleCheckBig, Star } from "lucide-react"

const paragraphs = [{
    id:1, icon:<CircleCheckBig />,   text:'起業したばかりで、 ロゴや名刺、Webサイトなど会社の顔がまだ整っていない',
},
{
    id:2, icon:<CircleCheckBig />,  text:'想いをきちんと伝えられる“ブランドの軸”を持ちたい',
},
{
    id:3, icon:<CircleCheckBig />,  text:'限られた予算の中で、まずは信頼される形を整えたい',
},
{
    id:4, icon:<CircleCheckBig />,  text:'最初の一歩を、プロと一緒に確実に形にしたい',
},
]


export default function Recommend(){
    return(
        <section className="mt-[100px] w-full h-auto" >
            <div className="container-section w-[90%] flex flex-col mx-auto h-full lg:flex-row lg:justify-between  lg:items-center">
                <div className="title flex flex-col gap-6  lg:w-[25%] lg:h-[520px] lg:items-start lg:pl-4" data-aos="fade-right">
                <span className="font-bold text-[1.7rem] text-[#A9A9A9] flex items-center gap-2 lg:text-[1.7rem] dark:text-[#E5E5E5]"><Star className="text-[#BCCCDC] dark:text-red-900"/>Recommend</span>
                <h2 className="font-bold text-[1.3rem] text-[#A9A9A9] lg:text-[2rem] tracking-[5px] dark:text-[#E5E5E5]">こんな方におすすめ！</h2>
                </div>
                <div className="container-paragraphs flex flex-col gap-6 mt-[50px] lg:w-[75%] ">
                   {paragraphs.map((paragraph)=>(
                    <div key={paragraph.id} data-aos="fade-down" className="py-[50px] pl-[20px] w-full  flex items-center justify-start gap-2 rounded-[20px] bg-[#D1D1D133] dark:shadow-xl dark:shadow-[darkgrey]">
                        <i className="text-red-400 dark:text-red-900">{paragraph.icon}</i>
                        <p className="font-bold dark:text-[#848884]">{paragraph.text}</p>
                    </div>
                   ))}
                </div>
            </div>
        </section>
    )
}