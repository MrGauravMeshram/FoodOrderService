import { createSlice, PayloadAction} from "@reduxjs/toolkit";
import HomeScreen from "../Screens/Home/HomeScreen";


interface StickyState {
    isSticky: boolean
}


const initialState: StickyState = {
  isSticky:false
}

const StickySlice = createSlice({
    name : "sticky",
    initialState,
      reducers :{
        setIsSticky :(state,action:PayloadAction<boolean>)=>{
            state.isSticky = action.payload;
        }
      }
})

export const {setIsSticky} = StickySlice.actions

export default StickySlice.reducer;