import {Box, Typography} from "@mui/material";
import React from "react";
import {SERVICE_STATUS_CONFIG} from "../../base/plus/UiDataConfig";
import {formatInfoLabel, formatTimeAgo, formatUptime} from "../../base/plus/StringPlus";
import {px} from "../../base/plus/StringPlus";
import {gapHalf} from "../../base/plus/ThemePlus";
import {TypeServiceCardItem} from "../../base/types/TypesService";
import {DividerHorizontal} from "../atom/layout/DividerHorizontal";
import LayoutFlexCol from "../atom/layout/LayoutFlexCol";
import LayoutFlexRow from "../atom/layout/LayoutFlexRow";
import RawIndicator from "./RawIndicator";

export type RawServiceCardProps = {
  service: TypeServiceCardItem;
};

export default function RawServiceCard({service}: RawServiceCardProps)
{
  const statusConfig = SERVICE_STATUS_CONFIG[service.status];

  return (
    <Box
      sx={{
        border: "1px solid #E0E0E0",
        borderRadius: "8px",
        boxShadow: "0 1px 4px 0 rgba(0,0,0,0.04)",
        overflow: "hidden",
        width: "100%"
      }}
    >
      <LayoutFlexCol
        width="100%"
        padding={px(gapHalf)}
        alignItems="stretch"
        gap={px(gapHalf)}
      >
        <CardHeader name={service.name} />
        <CardStatus statusConfig={statusConfig} />
        <CardUptime uptime={service.uptime} />
        <DividerHorizontal />
        <CardFooter
          incidents={service.incidents}
          lastCheckSeconds={service.lastCheckSeconds}
          incidentColor={statusConfig.labelColor}
        />
      </LayoutFlexCol>
    </Box>
  );
}

type StatusConfig = {
  dotColor: string;
  label: string;
  labelColor: string;
  tooltip: string;
};

function CardHeader({name}: {name: string})
{
  return (
    <LayoutFlexRow
      width="100%"
      alignItems="center"
      justifyContent="space-between"
    >
      <Typography
        variant="subtitle2"
        sx={{fontWeight: 600}}
      >
        {name}
      </Typography>
    </LayoutFlexRow>
  );
}

function CardStatus({statusConfig}: {statusConfig: StatusConfig})
{
  return (
    <RawIndicator
      dotColor={statusConfig.dotColor}
      label={statusConfig.label}
      labelColor={statusConfig.labelColor}
      tooltip={statusConfig.tooltip}
      dotSize={8}
      labelFontSize={11}
      variant="contained"
    />
  );
}

function CardUptime({uptime}: {uptime: number})
{
  return (
    <Typography
      variant="caption"
      sx={{
        color: "text.secondary",
        fontWeight: 500
      }}
    >
      {formatInfoLabel("uptime", formatUptime(uptime))}
    </Typography>
  );
}

function CardFooter({
  incidents,
  lastCheckSeconds,
  incidentColor
}: {
  incidents: number;
  lastCheckSeconds: number;
  incidentColor: string;
})
{
  return (
    <LayoutFlexCol
      alignItems="stretch"
      gap={px(gapHalf)}
    >
      <Typography
        variant="caption"
        sx={{fontWeight: 500}}
      >
        {"incidents: "}
        <Typography
          component="span"
          variant="caption"
          sx={{
            color: incidentColor,
            fontWeight: 600
          }}
        >
          {String(incidents)}
        </Typography>
      </Typography>

      <Typography
        variant="caption"
        sx={{
          color: "text.secondary",
          fontWeight: 500
        }}
      >
        {formatInfoLabel("last check", formatTimeAgo(lastCheckSeconds))}
      </Typography>
    </LayoutFlexCol>
  );
}
