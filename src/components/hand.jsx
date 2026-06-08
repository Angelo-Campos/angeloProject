
import img1 from '../assets/hand.svg'

export default function Hand(){
    return(
        <section className='h-auto w-full mt-[100px]' data-aos="fade-down">
            <div className="container-section h-auto w-[90%] mx-auto items-start justify-center flex flex-col gap-10 lg:flex-row lg:justify-between lg:items-center">
                <div className="text mt-[50px] flex flex-col gap-1">
                    <span className='font-bold text-[1.7rem] lg:text-[2rem] tracking-[5px] dark:text-[#E5E5E5]'>そのアイディア、頭の中にしまっておくには、もったいない。</span> <br />
                    <span className='font-bold text-[1.7rem] lg:text-[2rem] tracking-[5px] dark:text-[#E5E5E5]'>今のあなたにできるのは、“カタチにする最初の一歩”。</span>
                </div>
                <div className="img w-full flex flex-col gap-7 items-end">
                    <img data-aos="fade-right" className='w-[200px] h-auto' src={img1} alt="" />
                    <button className='w-full bg-black py-[15px] rounded-[10px] lg:w-[400px] dark:text-[#E5E5E5] dark:bg-red-900'><span className='text-white text-[1.5rem] font-black tracking-wider'>/Idear</span > <span className='text-white text-[1.1rem] font-bold'>でカタチにする</span></button>
                </div>
            </div>
        </section>
    )
}