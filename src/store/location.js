import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { locations } from "#constants";

const DEFAULT_LOCATION = locations.work;

const UseLocationStore = create(immer((set) => ({
    activeLocation: DEFAULT_LOCATION,
    
    setActivation: (location=null) =>
        set((state)=>{
        state.activeLocation=location
    }),
     resetLocation: () =>
        set((state)=>{
        state.activeLocation=DEFAULT_LOCATION;
    }),
})))

export default UseLocationStore;