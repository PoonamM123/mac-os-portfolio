import { WindowControler } from "#components";
import { socials } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper"

const Contact=()=>{
    return <>
        <div id="window-header">
            <WindowControler target="contact"/>
            <h2>Contact Me</h2>
        </div>
        <div className="p-5 space-y-5">
            <img 
                src="/images/adrian.jpg" 
                alt="poonam" 
                className="rounded-full w-20"
            />
            <h3>lets connect</h3>
            <p>Connect with me With Links</p>
            <ul>
                {
                    socials.map(({id, text,bg,link,icon})=>(
                        <li key={id} style={{backgroundColor:bg}}>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                <img src={icon} alt={text} className="size-5"/>
                                <p>{text}</p>
                            </a>
                        </li>
                    ))
                }
            </ul>
        </div>
    </>
}
const WindowContact=WindowWrapper(Contact,"contact");
export default WindowContact;