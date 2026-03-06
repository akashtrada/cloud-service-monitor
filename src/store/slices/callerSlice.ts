import {createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";
import {TypeUserRole} from "../../base/types/TypesGlobal";
import type {RootState} from "../rootReducer";

const ROLE_STORAGE_KEY = "userRole";
const VALID_ROLES: TypeUserRole[] = ["admin", "operator", "viewer"];

function readRoleFromStorage(): TypeUserRole
{
  const stored = localStorage.getItem(ROLE_STORAGE_KEY);
  if(stored && (VALID_ROLES as string[]).includes(stored)) return stored as TypeUserRole;
  return "viewer";
}

interface CallerState
{
  role: TypeUserRole;
}

const initialState: CallerState = {
  role: readRoleFromStorage()
};

const callerSlice = createSlice({
  name: "caller",
  initialState,
  reducers: {
    setCallerRole(state, action: PayloadAction<TypeUserRole>)
    {
      state.role = action.payload;
      localStorage.setItem(ROLE_STORAGE_KEY, action.payload);
    }
  }
});

export const {setCallerRole} = callerSlice.actions;
export const selectCallerRole = (state: RootState) => state.caller.role;
export default callerSlice.reducer;