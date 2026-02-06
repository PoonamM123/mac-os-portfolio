import dayjs from "dayjs";
import { navIcons, navLinks } from "#constants";
import useWindowStore from "#store/window";
const Navbar = () => {
    const {openWindow}=useWindowStore();
    return <>
        <nav>
            <div>
                <img src="/images/logo.svg" alt="" />
                <p className="font-bold">Poonam Portfolio</p>
                <ul>
                    {
                        navLinks.map(({id,name,type})=>(
                            <li key={id} onClick={()=>openWindow(type)}>
                                <p>{name}</p>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <div>
                {
                    navIcons.map((icon)=>(
                        <img key={icon.id} src={icon.img} alt="icons" />
                    ))
                }
                <time>{dayjs().format('ddd MMM D h:mm A')}</time>
            </div>
        </nav>
    </>
}
export default Navbar;