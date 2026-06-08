

export default function Cart(){
    return(
        <section className="w-full h-auto mt-[100px]">
            <div className="container-section w-[90%] h-auto mx-auto justify-center items-start flex flex-col">
                <div className="title">
                    <h1 className="text-[2rem] font-bold">Shopping cart</h1>
                </div>
                <div className="container-cart border border-black w-[70%] h-[500px] mt-[50px]">
                   <div className="title w-full h-[50px] border items-center flex">
                    <span className=" text-[1.5rem] pl-[20px]">
                        Cart Contents
                    </span>
                   </div>
                </div>
            </div>
        </section>
    )
}