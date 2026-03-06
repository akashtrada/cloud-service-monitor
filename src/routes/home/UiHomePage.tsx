import {MenuItem, Select, Typography} from "@mui/material";
import React, {useEffect, useState} from "react";
import {HOME_TAB_LABELS, STR_HEADER_TITLE} from "../../base/plus/ConstantPlus";
import type {TypeHomeTab} from "../../base/plus/ConstantPlus";
import {px} from "../../base/plus/StringPlus";
import theme from "../../base/plus/ThemePlus";
import {TypeUserRole} from "../../base/types/TypesGlobal";
import {useVisibleTabs} from "../../nucleus/appCtx/AppHooks";
import LayoutFlexCol from "../../nucleus/atom/layout/LayoutFlexCol";
import PaneHeader from "../../nucleus/atom/pane/PaneHeader";
import RawButton from "../../nucleus/raw/RawButton";
import RawSwitch from "../../nucleus/raw/RawSwitch";
import type {TabName} from "../../nucleus/raw/RawTabList";
import RawTabList from "../../nucleus/raw/RawTabList";
import {useAppDispatch, useAppSelector} from "../../store/hooks";
import {selectCallerRole, setCallerRole} from "../../store/slices/callerSlice";
import {selectActiveTab, setActiveTab} from "../../store/slices/homeSlice";
import UiIncidents from "./incidents/UiIncidents";
import {useAutoRefresh} from "./services/hooks/useAutoRefresh";
import {useFetchServices, useServicesLoader} from "./services/srvc/SrvcServices";
import UiServices from "./services/UiServices";

export default function UiHomePage()
{
  return <RealUiHomePage />;
}

function RealUiHomePage()
{
  const dispatch = useAppDispatch();
  const selectedTab = useAppSelector(selectActiveTab);
  const role = useAppSelector(selectCallerRole);
  const visibleTabs = useVisibleTabs();
  const [autoRefresh, setAutoRefresh] = useState(false);

  const fetchServices = useFetchServices();
  useServicesLoader();
  useAutoRefresh(autoRefresh, fetchServices);

  // If the active tab is no longer visible for the current role, switch to first visible tab
  useEffect(() =>
  {
    if(!visibleTabs.includes(selectedTab as TypeHomeTab))
    {
      dispatch(setActiveTab(visibleTabs[0]));
    }
  }, [visibleTabs, selectedTab, dispatch]);

  function handleTabChange(tab: string)
  {
    dispatch(setActiveTab(tab as TypeHomeTab));
  }

  function handleRefresh()
  {
    fetchServices();
  }

  function handleRoleChange(newRole: TypeUserRole)
  {
    dispatch(setCallerRole(newRole));
  }

  const roleDropdown = (
    <Select
      value={role}
      onChange={(e) => handleRoleChange(e.target.value as TypeUserRole)}
      size="small"
      variant="outlined"
      sx={{
        color: theme.common.bgcolorDefault,
        fontSize: "0.8rem",
        fontWeight: 600,
        height: "32px",
        minWidth: "120px",
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: `${theme.common.bgcolorDefault}60`
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.common.bgcolorDefault
        },
        "& .MuiSelect-icon": {color: theme.common.bgcolorDefault},
        "& .MuiSelect-select": {paddingTop: "6px", paddingBottom: "6px"}
      }}
    >
      <MenuItem value="admin">
        <Typography fontSize="0.8rem" fontWeight={600}>Admin</Typography>
      </MenuItem>
      <MenuItem value="operator">
        <Typography fontSize="0.8rem" fontWeight={600}>Operator</Typography>
      </MenuItem>
      <MenuItem value="viewer">
        <Typography fontSize="0.8rem" fontWeight={600}>Viewer</Typography>
      </MenuItem>
    </Select>
  );

  const toolBarButtonStrip = [
    roleDropdown,
    <RawSwitch
      label={`Auto-refresh: ${autoRefresh ? "On" : "Off"}`}
      checked={autoRefresh}
      onChange={setAutoRefresh}
      labelPosition="left"
      labelColor={theme.common.bgcolorDefault}
      buttonSize="small"
    />,
    <RawButton
      icon="refresh"
      label="Refresh"
      variant="contained"
      bgcolor={theme.common.bgcolorDefault}
      color={theme.palette.primary.main}
      onClick={handleRefresh}
    />
  ];

  return (
    <LayoutFlexCol
      width="100%"
      height="100vh"
      alignItems="stretch"
      justifyContent="flex-start"
      bgcolor={theme.common.bgcolorDefault}
    >
      <PaneHeader
        primaryText={STR_HEADER_TITLE}
        icon="cloud"
        toolBarButtonStrip={toolBarButtonStrip}
      />

      <LayoutFlexCol
        pl={px(theme.common.gapStd)}
        pr={px(theme.common.gapStd)}
        pb={px(theme.common.gapStd)}
        flexGrow={1}
        flexShrink={1}
        minHeight="0"
        alignItems="stretch"
      >
        <RawTabList
          tabs={visibleTabs as TabName[]}
          selectedTab={selectedTab}
          onTabChange={handleTabChange}
          tabLabelMap={HOME_TAB_LABELS}
          tabContentMap={tabContentMap}
        />
      </LayoutFlexCol>

    </LayoutFlexCol>
  );
}

const tabContentMap: Record<TypeHomeTab, React.ReactNode | null> = {
  services: <UiServices />,
  incidents: <UiIncidents />
};