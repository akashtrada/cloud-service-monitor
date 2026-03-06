// ============================================================
// RawButton — Wrapper around MUI Button / IconButton with variant support
// ============================================================

import React from "react";
import {Button, IconButton} from "@mui/material";
import {EnumIconStrip} from "../../base/types/TypesIcon";
import IconStrip from "../atom/icon/IconStrip";
import RawTooltip from "./RawTooltip";

export type RawButtonVariant = "outlined" | "contained" | "text";

type RawButtonProps = {
  children?: React.ReactNode;
  icon?: EnumIconStrip;
  label?: string;
  variant?: RawButtonVariant;
  color?: string;
  bgcolor?: string;
  size?: "small" | "medium" | "large";
  tooltip?: string;
  disabled?: boolean;
  onClick?: () => void;
};

export default function RawButton(props: RawButtonProps)
{
  const {
    children,
    icon,
    label,
    variant = "text",
    color = "#1B3A5C",
    bgcolor,
    size = "small",
    tooltip,
    disabled = false,
    onClick
  } = props;

  const sxByVariant = (() =>
  {
    switch(variant)
    {
      case "contained":
        return {
          backgroundColor: bgcolor ?? color,
          color: bgcolor ? color : "#FFFFFF",
          "&:hover": {
            backgroundColor: bgcolor ?? color,
            opacity: 0.85
          }
        };
      case "outlined":
        return {
          border: `1px solid ${color}`,
          color: color,
          backgroundColor: "transparent",
          "&:hover": {
            backgroundColor: `${color}10`
          }
        };
      case "text":
      default:
        return {
          color: color,
          backgroundColor: "transparent",
          "&:hover": {
            backgroundColor: `${color}10`
          }
        };
    }
  })();

  const button = label
    ? (
      <Button
        size={size}
        disabled={disabled}
        onClick={onClick}
        startIcon={icon ? <IconStrip icon={icon} fontSize="18px" /> : undefined}
        sx={{
          textTransform: "none",
          fontWeight: 500,
          fontSize: "0.8125rem",
          borderRadius: "6px",
          ...sxByVariant
        }}
      >
        {label}
      </Button>
    )
    : (
      <IconButton
        size={size}
        disabled={disabled}
        onClick={onClick}
        sx={{
          borderRadius: "6px",
          ...sxByVariant
        }}
      >
        {icon ? <IconStrip icon={icon} fontSize="20px" /> : children}
      </IconButton>
    );

  if(tooltip)
  {
    return (
      <RawTooltip title={tooltip} placement="top">
        {button}
      </RawTooltip>
    );
  }

  return button;
}
