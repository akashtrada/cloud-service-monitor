import {Box} from "@mui/material";
import React from "react";
import TableActions from "./TableActions";
import TableFilterBar from "./TableFilterBar";

export default function IncidenceFilterHeader()
{
  return (
    <Box
      sx={{
        width: "100%",
        height: "60px",
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row"
        },
        flexShrink: 0,
        padding: "0 16px"
      }}
    >
      <TableFilterBar />
      <TableActions />
    </Box>
  );
}
