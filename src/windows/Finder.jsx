import { WindowControler } from "#components"
import { locations } from "#constants"
import WindowWrapper from "#hoc/WindowWrapper"
import UseLocationStore from "#store/location"
import useWindowStore from "#store/window"
import { Search } from "lucide-react"

const Finder = () => {
    const{openWindow}=useWindowStore();
    const openItem=(item)=>{
        if(item.fileType==="pdf") return openWindow("resume");
        if(item.kind==="folder") return setActivation(item);
        if(["fig","url"].includes(item.fileType) && item.href) return window.open(item.href,"_blank");  
        openWindow(`${item.fileType}${item.kind}`,item);
        openWindow(`${item.imgfile}${item.kind}`,item);
    }
    const { activeLocation, setActivation } = UseLocationStore();
    const renderList = (items) => (
        items.map((item) => (
            <li key={item.id} onClick={() => setActivation(item)}>
                <img src={item.icon} className="w-4" alt={item.name} />
                <p className="text-sm font-medium truncate">{item.name}</p>
            </li>
        ))
    )
    return <>
        <div id="window-header">
            <WindowControler target="finder" />
            <Search className="icon" />
        </div>
        <div className="bg-white flex h-full">
            <div className="sidebar">
                <div>
                    <h3>Favorites</h3>
                    <ul>
                        { renderList(Object.values(locations)) }
                    </ul>
                    <h3>Work</h3>
                    <ul>
                        { renderList(Object.values(locations.work.children)) }
                    </ul>
                </div>
            </div>
            <ul className="content">
                {activeLocation?.children.map((item)=>(
                    <li
                        key={item.id}
                        className={item.position}
                        onClick={()=>openItem(item)}
                    >
                        <img src={item.icon} alt={item.name} />
                        <p>{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    </>
}
const WindowFinder = WindowWrapper(Finder, "finder")
export default WindowFinder;