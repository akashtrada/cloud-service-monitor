import { ListItemText, Tooltip } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import React from "react";
import { TypeTooltip } from "../../base/types/TypesGlobal";
import theme from "../../base/plus/ThemePlus";

export type TypeTooltipPlacement =
  | "bottom-end"
  | "bottom-start"
  | "bottom"
  | "left-end"
  | "left-start"
  | "left"
  | "right-end"
  | "right-start"
  | "right"
  | "top-end"
  | "top-start"
  | "top";

type RawTooltipProps = {
  title?: TypeTooltip;
  placement?: TypeTooltipPlacement;
  bgcolor?: string;
  color?: string;
  children: React.ReactElement;
};

const darkTheme = createTheme({ palette: { mode: "dark" } });

export default function RawTooltip(props: RawTooltipProps)
{
  const { title, placement, bgcolor, color, children } = props;

  const tooltipContent = typeof title === "object"
    ? title.node
      ? title.node
      : (
        <ListItemText
          primary={title.primary}
          secondary={title.secondary}
          slotProps={{
            secondary: { color: darkTheme.palette.text.secondary }
          }}
        />
      )
    : typeof title === "string" && title.includes("\n")
      ? (
        <div>
          {title.split("\n").map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>
      )
      : title;

  return (
    <Tooltip
      title={tooltipContent}
      placement={placement}
      slotProps={{
        tooltip: {
          sx: {
            bgcolor: bgcolor ?? theme.common.bgcolorTooltip,
            color: color,
            boxShadow: "none"
          }
        }
      }}
    >
      {children}
    </Tooltip>
  );
}
