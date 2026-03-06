import {Box, Skeleton, Typography} from "@mui/material";
import React from "react";
import {STR_SERVICES_HEALTH_OVERVIEW} from "../../../base/plus/ConstantPlus";
import {SERVICE_STATUS_INDICATORS} from "../../../base/plus/UiDataConfig";
import {px} from "../../../base/plus/StringPlus";
import theme, {gapStd} from "../../../base/plus/ThemePlus";
import LayoutFlexCol from "../../../nucleus/atom/layout/LayoutFlexCol";
import PaneFooter from "../../../nucleus/atom/pane/PaneFooter";
import RawServiceCard from "../../../nucleus/raw/RawServiceCard";
import {useAppSelector} from "../../../store/hooks";
import {selectLastUpdatedServiceTime} from "../../../store/slices/homeSlice";
import {useElapsedSeconds} from "./hooks/useElapsedSeconds";
import {useServicesLoading, useServicesOverview} from "./srvc/SrvcServices";

export default function UiServices()
{
  const lastUpdatedTime = useAppSelector(selectLastUpdatedServiceTime);
  const elapsedSeconds = useElapsedSeconds(lastUpdatedTime);

  return (
    <LayoutFlexCol
      width="100%"
      height="100%"
      flexGrow={1}
      alignItems="stretch"
      justifyContent="space-between"
    >
      <ServiceCardSection />

      <PaneFooter
        elapsedSeconds={elapsedSeconds}
        indicators={SERVICE_STATUS_INDICATORS}
      />
    </LayoutFlexCol>
  );
}

function ServiceCardSkeleton()
{
  return (
    <Box
      sx={{
        border: "1px solid #E0E0E0",
        borderRadius: "8px",
        overflow: "hidden",
        padding: px(gapStd),
        display: "flex",
        flexDirection: "column",
        gap: "10px"
      }}
    >
      <Skeleton variant="text" width="60%" height={20} />
      <Skeleton variant="rounded" width="40%" height={22} sx={{borderRadius: "12px"}} />
      <Skeleton variant="text" width="50%" height={16} />
      <Skeleton variant="text" width="1px" height={1} sx={{my: "2px"}} />
      <Skeleton variant="text" width="45%" height={16} />
      <Skeleton variant="text" width="55%" height={16} />
    </Box>
  );
}

function ServiceCardSection()
{
  const services = useServicesOverview();
  const loading = useServicesLoading();

  const gridSx = {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(auto-fill, minmax(240px, 1fr))"
    },
    gap: px(gapStd),
    width: "100%"
  };

  return (
    <LayoutFlexCol
      width="100%"
      padding={px(gapStd)}
      alignItems="stretch"
      justifyContent="flex-start"
      flexGrow={1}
      flexShrink={1}
      minHeight="0"
      overflowY="auto"
      gap={px(gapStd)}
    >
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 600,
          color: theme.palette.primary.main,
          lineHeight: 1.3
        }}
      >
        {STR_SERVICES_HEALTH_OVERVIEW}
      </Typography>

      <Box sx={gridSx}>
        {loading && services.length === 0
          ? Array.from({length: 8}).map((_, i) => <ServiceCardSkeleton key={i} />)
          : services.map((service, index) => (
            <RawServiceCard key={index} service={service} />
          ))
        }
      </Box>
    </LayoutFlexCol>
  );
}