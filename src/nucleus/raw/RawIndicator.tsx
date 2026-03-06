import {Box, Typography} from "@mui/material";
import React from "react";
import {px} from "../../base/plus/StringPlus";
import {gapQuarter} from "../../base/plus/ThemePlus";
import LayoutFlexRow from "../atom/layout/LayoutFlexRow";
import RawTooltip from "./RawTooltip";

type TypeIndicatorVariant = "default" | "contained";

export type RawIndicatorProps = {
  dotColor: string;
  label: string;
  labelColor?: string;
  tooltip?: string;
  dotSize?: number;
  labelFontSize?: number;
  variant?: TypeIndicatorVariant;
};

export default function RawIndicator(props: RawIndicatorProps)
{
  const {
    dotColor,
    label,
    labelColor,
    tooltip,
    dotSize = 10,
    labelFontSize = 12,
    variant = "default"
  } = props;

  const isContained = variant === "contained";

  const content = isContained
    ? (
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: px(gapQuarter),
          backgroundColor: `${dotColor}18`,
          border: `1px solid ${dotColor}40`,
          borderRadius: "16px",
          padding: "2px 10px"
        }}
      >
        <Box
          sx={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            backgroundColor: dotColor,
            flexShrink: 0
          }}
        />
        <Typography
          sx={{
            fontSize: labelFontSize,
            color: dotColor,
            fontWeight: 600,
            whiteSpace: "nowrap"
          }}
        >
          {label}
        </Typography>
      </Box>
    )
    : (
      <LayoutFlexRow
        alignItems="center"
        justifyContent="center"
        gap={px(gapQuarter)}
      >
        <Box
          sx={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            backgroundColor: dotColor,
            flexShrink: 0
          }}
        />
        <Typography
          sx={{
            fontSize: labelFontSize,
            color: labelColor,
            fontWeight: 500,
            whiteSpace: "nowrap"
          }}
        >
          {label}
        </Typography>
      </LayoutFlexRow>
    );

  if(tooltip)
  {
    return (
      <RawTooltip title={tooltip} placement="top">
        {content}
      </RawTooltip>
    );
  }

  return content;
}
