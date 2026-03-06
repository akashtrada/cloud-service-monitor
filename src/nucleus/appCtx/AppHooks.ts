import {useEffect, useMemo} from "react";
import {useState} from "react";
import {HOME_TABS, TypeHomeTab} from "../../base/plus/ConstantPlus";
import {ISize} from "../../base/types/TypesGlobal";
import {useAppSelector} from "../../store/hooks";
import {selectCallerRole} from "../../store/slices/callerSlice";

export {usePageCtx} from "./CtxPage";

// Returns the tabs visible for the current role.
// Viewer: only "services". Admin/Operator: all tabs.
export function useVisibleTabs(): TypeHomeTab[]
{
  const role = useAppSelector(selectCallerRole);
  return useMemo(() =>
  {
    if(role === "viewer") return HOME_TABS.filter((t) => t !== "incidents");
    return HOME_TABS;
  }, [role]);
}

// Returns whether incident actions should be shown and which ones.
export function useIncidentActionPolicy()
{
  const role = useAppSelector(selectCallerRole);
  return useMemo(() => ({
    canAcknowledge: role === "admin" || role === "operator",
    canAssign: role === "admin" || role === "operator",
    canResolve: role === "admin",
    showActions: role !== "viewer"
  }), [role]);
}


export function useWinSize(): ISize
{
const [size, setSize] = useState<ISize>({
width: window.innerWidth,
height: window.innerHeight
});

useEffect(() =>
{
const handleResize = () => setSize({
width: window.innerWidth,
height: window.innerHeight
});

window.addEventListener("resize", handleResize);

return () =>
{
window.removeEventListener("resize", handleResize);
};
}, []);

return size;
}
