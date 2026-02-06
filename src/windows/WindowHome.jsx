import gsap from "gsap";
import { locations } from "#constants"
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import Draggable from "gsap/Draggable";
import useWindowStore from "#store/window";
import UseLocationStore from "#store/location";
const WindowHome=()=>{
    const {setActivation}=UseLocationStore();
    const projects=locations.work?.children ?? [];
    const {openWindow}=useWindowStore();
    console.log(projects);
    const handleOpen=(project)=>{
        setActivation(project);
        openWindow("finder");
    }
    useGSAP(()=>{
        Draggable.create('.folder');
    },[])
    return <>
        <section id="home">
            <ul>
                {projects.map((project)=>(
                    <li key={project.id} className={clsx("group folder", project.windowPosition)} onClick={()=>handleOpen(project)} >
                        <img src={project.icon} alt={project.name} />
                        <p>{project.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    </>
}

export default WindowHome