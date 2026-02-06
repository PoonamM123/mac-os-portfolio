import { WindowControler } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import useWindowStore from "#store/window";

const Img=()=>{
    const {windows}=useWindowStore();
    const data=windows.imgfile?.data;
    if(!data) return null;
    const {name,imageUrl}=data;

    return<>
        <div id="window-header">
            <WindowControler target="imgfile"/>
            <h2>{name}</h2>
        </div>
        <div className="p-5 space-y-6 bg-white">
            {
                imageUrl?(
                    <div className="w-full max-h-[60vh]">
                        <img src={imageUrl} alt={name} className="w-full max-h-[60vh] h-auto rounded object-contain"/>
                    </div>
                ):null
            }
        </div>
    </>
}
const WindowImg=WindowWrapper(Img,"imgfile");
export default WindowImg;