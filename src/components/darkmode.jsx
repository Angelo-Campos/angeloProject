import { useEffect, useState } from 'react'



const DarkModeBtn = () => {

  

  const [dark, setDark] = useState(() => {



    return localStorage.getItem('theme') === 'dark'

  })





  useEffect(() => {

    if (dark) {

      document.documentElement.classList.add('dark')

      localStorage.setItem('theme', 'dark')

    } else {

      document.documentElement.classList.remove('dark')

      localStorage.setItem('theme', 'light')

    }

  }, [dark])



  return (

    <button

      onClick={() => setDark(!dark)}

      className="relative w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 transition-colors duration-500 shadow-inner"

    >

    

    Modo Noche

    </button>

  )

}

export default DarkModeBtn