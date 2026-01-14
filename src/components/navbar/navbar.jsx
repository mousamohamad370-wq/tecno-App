import { Link } from "react-router-dom";
import useWindowSize from "../../utils/useWindowSize";
import Mobailmenu from "./mobail-menu/mobail-menu";
import Desktopmenu from "./desktob-menu/desktob-menu";
import{AiOutlineClose} from "react-icons/ai"
import { RxHamburgerMenu } from "react-icons/rx";
import { useState ,useEffect} from "react";



function Navbar(){
    const {width}=useWindowSize()
    const[isMenuOpened,setisMenuOpened]=useState(false)
    const OpenMenu=()=>{
        setisMenuOpened(true);

    };
      const CloseMenu=()=>{
        setisMenuOpened(false);
    };
useEffect(()=>{
if (width>800){
    CloseMenu()
}
},[width]
)


    return(
        <div>
    <div className="navbar">
        <div className="navbar__left-side">
            <Link to="/">
           <div className="navbar__left-side__logo">
            <span className="navbar__left-side__logo__text">
               DEVRABIC <b>ECOM</b> STORE </span>
                </div> </Link>
        </div>




                <div className="navbar__right-side">
                    {width <800 ?(
                        isMenuOpened ?(
                        <AiOutlineClose onClick={CloseMenu}/>

                         ):( 
                   < RxHamburgerMenu onClick={OpenMenu}/>
                    )
                    ) :(
                    <Desktopmenu/>
                    )}
                </div>

    </div>
    {isMenuOpened && <Mobailmenu/>}
    </div>)

}
export default Navbar;