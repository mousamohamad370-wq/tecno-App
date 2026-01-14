import { Link ,useLocation} from "react-router-dom";
import { isCartSelected,isStoreSelected } from "../../../utils/checkRoutes";
function Mobailmenu(){
      const Loc= useLocation ()
    return(<div className="mobail-menu">
        
        <div className="mobail-menu__content">
             <Link to="/"
        className={`mobail-menu__content__item 
        ${isStoreSelected(Loc.pathname)&& "mobail-menu__content__item--selected"} `}>
            
            Store
            </Link>
         <Link to="/cart"      className={`mobail-menu__content__item 
        ${isCartSelected(Loc.pathname)&& 
        "mobail-menu__content__item--selected"
        } `}>
            
            
            Cart
            
            </Link>
        
        
        
         <button className="navbar__right-side__btn">Login</button>
        </div>
    
    </div>
    

)
}
export default Mobailmenu;