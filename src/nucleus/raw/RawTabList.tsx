import {TabContext, TabList, TabPanel} from "@mui/lab";
import {Box, Tab} from "@mui/material";
import React, {useCallback} from "react";
import theme from "../../base/plus/ThemePlus";
import LayoutFlexCol from "../atom/layout/LayoutFlexCol";

export type TabName = string;

export type TypeRawTabMap = Record<TabName, React.ReactNode>;
export type TypeTabLabelMap = Record<TabName, string>;

type RawTabListProps = {
  tabs: TabName[];
  selectedTab: TabName;
  onTabChange: (tab: TabName) => void;
  tabLabelMap?: TypeTabLabelMap;
  tabContentMap?: TypeRawTabMap;
};

export default function RawTabList(props: RawTabListProps)
{
  const {
    tabs,
    selectedTab,
    onTabChange,
    tabLabelMap,
    tabContentMap
  } = props;

  const handleChange = useCallback((_event: React.SyntheticEvent, newValue: TabName) =>
  {
    onTabChange(newValue);
  }, [onTabChange]);

  return (
    <TabContext value={selectedTab}>
      <LayoutFlexCol
        width="100%"
        height="100%"
        alignItems="stretch"
        flexGrow={1}
      >
        <TabList
          onChange={handleChange}
          variant="standard"
          sx={{
            minHeight: 40,
            borderBottom: `1px solid ${theme.common.borderColor}`,
            "& .MuiTabs-indicator": {
              backgroundColor: theme.palette.primary.main,
              height: 3
            },
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 500,
              fontSize: "0.875rem",
              minHeight: 40,
              color: theme.palette.text.secondary,
              "&.Mui-selected": {
                color: theme.palette.primary.main,
                fontWeight: 600
              }
            }
          }}
        >
          {tabs.map(tab => (
            <Tab
              key={tab}
              label={tabLabelMap?.[tab] ?? tab}
              value={tab}
            />
          ))}
        </TabList>

        {tabContentMap && (
          <Box sx={{position: "relative", flexGrow: 1, minHeight: 0}}>
            {tabs.map(tab => (
              <TabPanel
                key={tab}
                value={tab}
                sx={{
                  padding: 0,
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  "&[hidden]": {
                    visibility: "hidden",
                    pointerEvents: "none"
                  }
                }}
              >
                {tabContentMap[tab]}
              </TabPanel>
            ))}
          </Box>
        )}
      </LayoutFlexCol>
    </TabContext>
  );
}
