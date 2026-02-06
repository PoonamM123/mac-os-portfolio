
import gsap from "gsap"
import { Draggable } from "gsap/Draggable"
import SafariWindow from "#windows/Safari"
import { Navbar,Welcome,Dock} from "#components"
import { TerminalWindow ,ResumeWindow,Finder,WindowTest,WindowImg,WindowContact,WindowHome} from "#windows"

gsap.registerPlugin(Draggable)
function App() {
  return (
    <>
      <Navbar/>
      <Welcome/>
      <Dock/>
      <TerminalWindow/> 
      <SafariWindow/>
      <ResumeWindow/>
      <Finder/>
      <WindowTest/>
      <WindowImg/>
      <WindowContact/>
      <WindowHome/>
    </>
  )
}

export default App
