import AccessTimeIcon from "@mui/icons-material/AccessTime";
import {Typography} from "@mui/material";
import React from "react";
import {px} from "../../../base/plus/StringPlus";
import theme from "../../../base/plus/ThemePlus";
import {gapHalf} from "../../../base/plus/ThemePlus";
import {gapStd} from "../../../base/plus/ThemePlus";
import {RawIndicatorProps} from "../../raw/RawIndicator";
import RawIndicator from "../../raw/RawIndicator";
import {DividerHorizontal} from "../layout/DividerHorizontal";
import LayoutFlexCol from "../layout/LayoutFlexCol";
import LayoutFlexRow from "../layout/LayoutFlexRow";

type PaneFooterProps = {
  elapsedSeconds?: number;
  indicators?: RawIndicatorProps[];
};

function formatElapsed(elapsedSeconds?: number): string
{
  if(elapsedSeconds === undefined) return "Never";
  if(elapsedSeconds < 60) return `${elapsedSeconds}s ago`;
  const minutes = Math.floor(elapsedSeconds / 60);
  if(minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}

export default function PaneFooter(props: PaneFooterProps)
{
  const {
    elapsedSeconds,
    indicators
  } = props;

  return (
    <LayoutFlexCol
      width="100%"
      alignItems="stretch"
    >
      <DividerHorizontal />

      <LayoutFlexRow
        width="100%"
        height={px(36)}
        alignItems="center"
        justifyContent="space-between"
        pl={px(gapStd)}
        pr={px(gapStd)}
      >
        {/* Left: Time icon + "Last updated:" + time */}
        <LayoutFlexRow
          alignItems="center"
          justifyContent="flex-start"
          gap={px(gapHalf)}
        >
          <AccessTimeIcon
            sx={{
              fontSize: 14,
              color: theme.palette.text.secondary
            }}
          />
          <Typography
            variant="caption"
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 500,
              whiteSpace: "nowrap"
            }}
          >
            Last updated: {formatElapsed(elapsedSeconds)}
          </Typography>
        </LayoutFlexRow>

        {/* Right: Indicator dots */}
        {indicators && indicators.length > 0 && (
          <LayoutFlexRow
            alignItems="center"
            justifyContent="flex-end"
            gap={px(gapStd)}
          >
            {
              indicators.map((indicator, index) => (
                <RawIndicator
                  key={index}
                  dotColor={indicator.dotColor}
                  label={indicator.label}
                  labelColor={indicator.labelColor}
                  tooltip={indicator.tooltip}
                />
              ))
            }
          </LayoutFlexRow>
        )}
      </LayoutFlexRow>
    </LayoutFlexCol>
  );
}