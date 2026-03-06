import { Divider } from "@mui/material";
import { grey } from "@mui/material/colors";
import React, { CSSProperties } from "react";

type DividerVerticalProps = {
  bgcolor?: CSSProperties["borderColor"];
};

export function DividerVertical(props: DividerVerticalProps)
{
  return (
    <Divider
      orientation="vertical"
      sx={{
        height: "100%",
        bgcolor: props.bgcolor ?? grey[100]
      }}
    />
  );
}
