import { RouterProvider } from "react-router";
import { router } from "./router/router";


export function App() {
  // useEffect(() => {
  //   AOS.init({
  //     duration: 600,     
  //     once: false,     
  //     mirror: true,      
  //     anchorPlacement: 'top-bottom',
  //   });
  // }, []);

  return(
    <RouterProvider router={router} />
  )
}
