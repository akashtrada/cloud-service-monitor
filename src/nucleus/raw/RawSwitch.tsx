// ============================================================
// RawSwitch — Toggle switch with configurable label position
// ============================================================

import {Switch, Typography} from "@mui/material";
import React from "react";
import LayoutFlexRow from "../atom/layout/LayoutFlexRow";

type RawSwitchProps = {
  label: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  btnColor?: string;
  labelColor?: string;
  labelPosition?: "left" | "right";
  buttonSize?: "small" | "medium";
  disabled?: boolean;
};

export default function RawSwitch(props: RawSwitchProps)
{
  const {
    label,
    checked,
    onChange,
    btnColor,
    labelColor,
    labelPosition = "left",
    buttonSize = "small",
    disabled
  } = props;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>)
  {
    onChange?.(event.target.checked);
  }

  const labelNode = (
    <Typography
      variant="caption"
      sx={{
        fontWeight: 500,
        fontSize: "0.8125rem",
        color: labelColor ?? "inherit",
        userSelect: "none",
        whiteSpace: "nowrap"
      }}
    >
      {label}
    </Typography>
  );

  const switchNode = (
    <Switch
      checked={checked}
      onChange={handleChange}
      disabled={disabled}
      size={buttonSize}
      sx={{
        "& .MuiSwitch-switchBase.Mui-checked": {
          color: btnColor
        },
        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
          backgroundColor: btnColor
        }
      }}
    />
  );

  return (
    <LayoutFlexRow alignItems="center" gap="2px">
      {labelPosition === "left" && labelNode}
      {switchNode}
      {labelPosition === "right" && labelNode}
    </LayoutFlexRow>
  );
}
