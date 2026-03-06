import { Box, Divider } from "@mui/material";
import React, { CSSProperties } from "react";
import { px } from "../../../base/plus/StringPlus";
import theme from "../../../base/plus/ThemePlus";

type DividerHorizontalProps = {
  borderColor?: CSSProperties["borderColor"];
  kind?: "thin" | "thick";
};

export function DividerHorizontal(props: DividerHorizontalProps)
{
  const { kind = "thin", borderColor } = props;
  const { gapHalf, sizeDivider, bgcolorDefault, borderColor: themeBorderColor } = theme.common;

  const height = kind === "thick" ? px(gapHalf) : px(sizeDivider);

  return (
    <Box sx={{ width: "100%", height }}>
      <Divider
        orientation="horizontal"
        variant="fullWidth"
        sx={{
          border: kind === "thick" ? "none" : undefined,
          width: "100%",
          height,
          bgcolor: borderColor ?? (kind === "thick" ? bgcolorDefault : themeBorderColor),
          borderColor: borderColor ?? themeBorderColor
        }}
      />
    </Box>
  );
}
