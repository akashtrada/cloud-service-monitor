import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import {DEFAULT_HOME_TAB} from "../../base/plus/ConstantPlus";
import type {TypeHomeTab} from "../../base/plus/ConstantPlus";
import type {RootState} from "../rootReducer";

interface HomeState
{
  activeTab: TypeHomeTab;
  lastUpdatedServiceTime?: string;
}

const initialState: HomeState = {
  activeTab: DEFAULT_HOME_TAB
};

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<TypeHomeTab>)
    {
      state.activeTab = action.payload;
    },
    setLastUpdatedServiceTime(state, action: PayloadAction<string>)
    {
      state.lastUpdatedServiceTime = action.payload;
    }
  }
});

export const {setActiveTab, setLastUpdatedServiceTime} = homeSlice.actions;
export const selectActiveTab = (state: RootState) => state.home.activeTab;
export const selectLastUpdatedServiceTime = (state: RootState) => state.home.lastUpdatedServiceTime;
export default homeSlice.reducer;