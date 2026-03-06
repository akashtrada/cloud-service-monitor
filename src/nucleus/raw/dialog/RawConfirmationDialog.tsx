import Close from "@mui/icons-material/Close";
import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography} from "@mui/material";
import React from "react";
import {STR_DIALOG_CANCEL} from "../../../base/plus/DialogPlus";
import theme from "../../../base/plus/ThemePlus";
import {TypeIncidentItem} from "../../../base/types/TypesIncidents";

type RawConfirmationDialogProps = {
  open: boolean;
  title: string;
  message: string;
  incident: TypeIncidentItem;
  approveLabel: string;
  approveColor?: string;
  onApprove: () => void;
  onCancel: () => void;
};

export default React.memo(function RawConfirmationDialog(props: RawConfirmationDialogProps)
{
  const {
    open,
    title,
    message,
    incident,
    approveLabel,
    approveColor = theme.palette.error.main,
    onApprove,
    onCancel
  } = props;

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          padding: "8px"
        }
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 700,
          fontSize: "1.1rem",
          paddingBottom: "4px"
        }}
      >
        {title}
        <IconButton size="small" onClick={onCancel}>
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{paddingTop: "8px !important"}}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            color: theme.palette.text.secondary,
            marginBottom: "16px"
          }}
        >
          {message}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            border: `1px solid ${theme.common.borderColor}`,
            borderRadius: "8px",
            padding: "10px 16px"
          }}
        >
          <Typography
            sx={{
              fontSize: "0.875rem",
              fontWeight: 600
            }}
          >
            {incident.id}
          </Typography>
          <Typography
            sx={{
              fontSize: "0.875rem",
              color: theme.palette.text.primary
            }}
          >
            {incident.title}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginLeft: "auto"
            }}
          >

            <Typography
              sx={{
                fontSize: "0.875rem",
                fontWeight: 500
              }}
            >
              {incident.serviceName}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{padding: "8px 24px 16px"}}>
        <Button
          onClick={onCancel}
          variant="outlined"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            color: theme.palette.text.primary,
            borderColor: theme.common.borderColor,
            fontWeight: 600,
            "&:hover": {
              borderColor: theme.palette.text.secondary,
              backgroundColor: "transparent"
            }
          }}
        >
          {STR_DIALOG_CANCEL}
        </Button>
        <Button
          onClick={onApprove}
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600,
            backgroundColor: approveColor,
            "&:hover": {
              backgroundColor: approveColor,
              opacity: 0.9
            }
          }}
        >
          {approveLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
});
