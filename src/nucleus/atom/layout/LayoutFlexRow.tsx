import { Box } from "@mui/material";
import { Property } from "csstype";
import { MouseEventHandler } from "react";
import React from "react";
import { px } from "../../../base/plus/StringPlus";
import { CssBackgroundColor } from "../../../base/plus/ThemePlus";

type LayoutFlexRowProps = {
  children: React.ReactNode;
  bgcolor?: CssBackgroundColor;
  mt?: string | number;
  mb?: string | number;
  ml?: string | number;
  mr?: string | number;
  padding?: Property.Padding;
  pt?: string | number;
  pb?: string | number;
  pl?: string | number;
  pr?: string | number;
  border?: Property.Border;
  borderRadius?: Property.BorderRadius;
  flexGrow?: number;
  flexShrink?: number;
  alignItems?: Property.AlignItems;
  justifyContent?: Property.JustifyContent;
  width?: Property.Width;
  height?: Property.Height;
  maxWidth?: Property.MaxWidth;
  maxHeight?: Property.MaxHeight;
  minHeight?: Property.MinHeight;
  overflowX?: Property.OverflowX;
  overflowY?: Property.OverflowY;
  cursorPointer?: boolean;
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onMouseLeave?: MouseEventHandler<HTMLDivElement>;
  onClick?: MouseEventHandler<HTMLDivElement>;
  onContextMenu?: MouseEventHandler<HTMLDivElement>;
  flex?: Property.Flex;
  gap?: string | number;
};

export default function LayoutFlexRow(props: LayoutFlexRowProps)
{
  return (
    <Box
      onClick={props.onClick}
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      onContextMenu={props.onContextMenu}
      sx={{
        display: "flex",
        position: "relative",
        flexDirection: "row",
        flexShrink: props.flexShrink ?? 0,
        flexGrow: props.flexGrow,
        overflowX: props.overflowX ?? "hidden",
        overflowY: props.overflowY ?? "hidden",
        bgcolor: props.bgcolor,
        mt: props.mt ?? px(0),
        mb: props.mb ?? px(0),
        ml: props.ml ?? px(0),
        mr: props.mr ?? px(0),
        width: props.width,
        height: props.height,
        maxWidth: props.maxWidth,
        maxHeight: props.maxHeight,
        minHeight: props.minHeight,
        padding: props.padding,
        pt: props.pt,
        pb: props.pb,
        pl: props.pl,
        pr: props.pr,
        border: props.border,
        borderRadius: props.borderRadius,
        cursor: props.cursorPointer ? "pointer" : undefined,
        alignItems: props.alignItems ?? "center",
        justifyContent: props.justifyContent ?? "center",
        flex: props.flex,
        gap: props.gap
      }}
    >
      {props.children}
    </Box>
  );
}
