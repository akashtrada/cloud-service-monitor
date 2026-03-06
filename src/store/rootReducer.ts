import {combineReducers} from "@reduxjs/toolkit";
import callerReducer from "./slices/callerSlice";
import homeReducer from "./slices/homeSlice";
import incidenceReducer from "./slices/incidenceSlice";
import servicesReducer from "./slices/servicesSlice";

const rootReducer = combineReducers({
  home: homeReducer,
  caller: callerReducer,
  services: servicesReducer,
  incidence: incidenceReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
