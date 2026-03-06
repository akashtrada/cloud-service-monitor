import { Box } from "@mui/material";
import React from "react";
import { px } from "../../../base/plus/StringPlus";
import { CssBackgroundColor } from "../../../base/plus/ThemePlus";

type LayoutGapProps = {
  flexGrow?: number;
  bgcolor?: CssBackgroundColor;
  width?: string | number;
  height?: string | number;
  mt?: string | number;
  mb?: string | number;
  ml?: string | number;
  mr?: string | number;
  pt?: string | number;
  pb?: string | number;
  pl?: string | number;
  pr?: string | number;
};

export function LayoutGap(props: LayoutGapProps)
{
  return (
    <Box
      sx={{
        flexGrow: props.flexGrow,
        overflow: "hidden",
        width: props.width,
        height: props.height,
        bgcolor: props.bgcolor,
        mt: props.mt ?? px(0),
        mb: props.mb ?? px(0),
        ml: props.ml ?? px(0),
        mr: props.mr ?? px(0),
        pt: props.pt,
        pb: props.pb,
        pl: props.pl,
        pr: props.pr
      }}
    />
  );
}
