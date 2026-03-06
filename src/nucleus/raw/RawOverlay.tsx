// ============================================================
// RawOverlay — Slide-in overlay panel from right side
// ============================================================

import React, { useCallback } from "react";
import { Drawer, IconButton, Box } from "@mui/material";
import Close from "@mui/icons-material/Close";
import theme from "../../base/plus/ThemePlus";

type RawOverlayProps = {
  open: boolean;
  onClose: () => void;
  width?: number | string;
  children: React.ReactNode;
};

export default React.memo(function RawOverlay(props: RawOverlayProps)
{
  const { open, onClose, width = 420, children } = props;

  const handleClose = useCallback(() =>
  {
    onClose();
  }, [onClose]);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: width,
          maxWidth: "100vw",
          padding: "20px 24px",
          boxSizing: "border-box"
        }
      }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0,0,0,0.2)"
          }
        }
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "8px"
        }}
      >
        <IconButton size="small" onClick={handleClose}>
          <Close fontSize="small" />
        </IconButton>
      </Box>

      {children}
    </Drawer>
  );
});
