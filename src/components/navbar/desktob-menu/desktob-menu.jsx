import { Link,useLocation } from "react-router-dom";
import { isCartSelected } from "../../../utils/checkRoutes";
import { isStoreSelected } from "../../../utils/checkRoutes";
function Desktopmenu(){
    const Loc= useLocation ()
    return(
    <>
        <Link to="/"
        className={`navbar__right-side__item 
        ${isStoreSelected(Loc.pathname)&& "navbar__right-side__item--selected"} `}>
            
            Store
            </Link>
         <Link to="/cart"      className={`navbar__right-side__item 
        ${isCartSelected(Loc.pathname)&& 
        "navbar__right-side__item--selected"
        } `}>
            
            
            Cart
            
            </Link>
        
        
        
         <button className="navbar__right-side__btn">Login</button>
    </>)
}
export default Desktopmenu;