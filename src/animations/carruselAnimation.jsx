
import { motion } from "framer-motion"

export function CarruselAnimation({children , speed = 12 , className=''}){
return (
        <div className={`w-full overflow-hidden relative ${className}`}>
            
       
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black via-black/70 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black via-black/70 to-transparent z-10 pointer-events-none"></div>

            <motion.div 
                className="flex flex-nowrap w-max gap-30 md:gap-50 lg:gap-80 items-center py-6 "
                style={{ transformOrigin: "left center" }} 
                animate={{ x: [0, "-33.33%"] }}
                whileHover={{ style: { animationPlayState: "paused" } }} 
                transition={{
                    ease: "linear",
                    duration: speed, 
                    repeat: Infinity,
                }}
            >
                {children}
                {children}
                {children}
            </motion.div>
        </div>
    );
}