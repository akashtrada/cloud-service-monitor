import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import {TypeServiceCardItem} from "../../base/types/TypesService";
import type {RootState} from "../rootReducer";

interface ServicesState
{
  overview: TypeServiceCardItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ServicesState = {
  overview: [],
  loading: false,
  error: null
};

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    setServicesOverview(state, action: PayloadAction<TypeServiceCardItem[]>)
    {
      state.overview = action.payload;
    },
    setServicesLoading(state, action: PayloadAction<boolean>)
    {
      state.loading = action.payload;
    },
    setServicesError(state, action: PayloadAction<string | null>)
    {
      state.error = action.payload;
    }
  }
});

export const {setServicesOverview, setServicesLoading, setServicesError} = servicesSlice.actions;

export const selectServicesOverview = (state: RootState) => state.services.overview;
export const selectServicesLoading = (state: RootState) => state.services.loading;
export const selectServicesError = (state: RootState) => state.services.error;

export default servicesSlice.reducer;
