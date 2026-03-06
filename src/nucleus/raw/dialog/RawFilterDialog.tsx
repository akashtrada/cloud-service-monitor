import Close from "@mui/icons-material/Close";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, TextField} from "@mui/material";
import React, {useCallback, useState} from "react";
import {STR_DIALOG_CANCEL} from "../../../base/plus/DialogPlus";
import theme from "../../../base/plus/ThemePlus";
import {TypeIncidentStatus} from "../../../base/types/TypesIncidents";
import {TypeIncidentSeverity} from "../../../base/types/TypesIncidents";
import {TypeIncidentFilters} from "../../../store/slices/sliceIncidentFilter";

type RawFilterDialogProps = {
  open: boolean;
  services: string[];
  currentFilters: TypeIncidentFilters;
  onApply: (filters: TypeIncidentFilters) => void;
  onCancel: () => void;
};

const SEVERITY_OPTIONS: TypeIncidentSeverity[] = ["critical", "high", "medium", "low"];
const STATUS_OPTIONS: TypeIncidentStatus[] = ["open", "acknowledged", "resolved"];

const SEVERITY_LABELS: Record<TypeIncidentSeverity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low"
};

const STATUS_LABELS: Record<TypeIncidentStatus, string> = {
  open: "Open",
  acknowledged: "Acknowledged",
  resolved: "Resolved"
};

export default React.memo(function RawFilterDialog(props: RawFilterDialogProps)
{
  const {
    open,
    services,
    currentFilters,
    onApply,
    onCancel
  } = props;

  const [severity, setSeverity] = useState<string>(currentFilters.severity ?? "");
  const [status, setStatus] = useState<string>(currentFilters.status ?? "");
  const [service, setService] = useState<string>(currentFilters.service ?? "");

  const handleApply = useCallback(() =>
  {
    const filters: TypeIncidentFilters = {};
    if(severity) filters.severity = severity as TypeIncidentSeverity;
    if(status) filters.status = status as TypeIncidentStatus;
    if(service) filters.service = service;
    onApply(filters);
  }, [severity, status, service, onApply]);

  const handleCancel = useCallback(() =>
  {
    setSeverity(currentFilters.severity ?? "");
    setStatus(currentFilters.status ?? "");
    setService(currentFilters.service ?? "");
    onCancel();
  }, [onCancel, currentFilters]);

  // Sync state when dialog opens with current filters
  React.useEffect(() =>
  {
    if(open)
    {
      setSeverity(currentFilters.severity ?? "");
      setStatus(currentFilters.status ?? "");
      setService(currentFilters.service ?? "");
    }
  }, [open, currentFilters]);

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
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
        Add Filter
        <IconButton size="small" onClick={handleCancel}>
          <Close fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent
        sx={{
          paddingTop: "12px !important",
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}
      >
        <TextField
          label="Severity"
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          select
          fullWidth
          size="small"
        >
          <MenuItem value="">None</MenuItem>
          {SEVERITY_OPTIONS.map((s) => (
            <MenuItem key={s} value={s}>{SEVERITY_LABELS[s]}</MenuItem>
          ))}
        </TextField>

        <TextField
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          select
          fullWidth
          size="small"
        >
          <MenuItem value="">None</MenuItem>
          {STATUS_OPTIONS.map((s) => (
            <MenuItem key={s} value={s}>{STATUS_LABELS[s]}</MenuItem>
          ))}
        </TextField>

        <TextField
          label="Service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          select
          fullWidth
          size="small"
        >
          <MenuItem value="">None</MenuItem>
          {services.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </TextField>
      </DialogContent>

      <DialogActions sx={{padding: "8px 24px 16px"}}>
        <Button
          onClick={handleCancel}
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
          onClick={handleApply}
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600
          }}
        >
          Set Filter
        </Button>
      </DialogActions>
    </Dialog>
  );
});
