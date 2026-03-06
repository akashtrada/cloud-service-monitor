import Close from "@mui/icons-material/Close";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, MenuItem, TextField} from "@mui/material";
import React, {useCallback, useState} from "react";
import {STR_DIALOG_CANCEL} from "../../../base/plus/DialogPlus";
import theme from "../../../base/plus/ThemePlus";
import {TypeIncidentSeverity} from "../../../base/types/TypesIncidents";
import {TypeIncidentItem} from "../../../base/types/TypesIncidents";

type  RawNewIncidentDialogProps = {
  open: boolean;
  services: string[];
  onCreate: (incident: TypeIncidentItem) => void;
  onCancel: () => void;
};

const SEVERITY_OPTIONS: TypeIncidentSeverity[] = ["critical", "high", "medium", "low"];

let incidentCounter = 200;

export default React.memo(function RawNewIncidentDialog(props: RawNewIncidentDialogProps)
{
  const {
    open,
    services,
    onCreate,
    onCancel
  } = props;

  const [title, setTitle] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [severity, setSeverity] = useState<TypeIncidentSeverity>("medium");

  const handleCreate = useCallback(() =>
  {
    if(!title.trim() || !serviceName) return;

    const incident: TypeIncidentItem = {
      id: `INC-${++incidentCounter}`,
      title: title.trim(),
      serviceName,
      severity,
      status: "open",
      assignee: "",
      description: "",
      notes: "",
      createdAt: 0
    };

    onCreate(incident);
    setTitle("");
    setServiceName("");
    setSeverity("medium");
  }, [title, serviceName, severity, onCreate]);

  const handleCancel = useCallback(() =>
  {
    setTitle("");
    setServiceName("");
    setSeverity("medium");
    onCancel();
  }, [onCancel]);

  const isValid = title.trim().length > 0 && serviceName.length > 0;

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
        New Incident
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
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
          size="small"
          autoFocus
        />

        <TextField
          label="Service"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          select
          fullWidth
          size="small"
        >
          {services.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </TextField>

        <TextField
          label="Severity"
          value={severity}
          onChange={(e) => setSeverity(e.target.value as TypeIncidentSeverity)}
          select
          fullWidth
          size="small"
        >
          {SEVERITY_OPTIONS.map((s) => (
            <MenuItem key={s} value={s} sx={{textTransform: "capitalize"}}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Status"
          value="Open"
          fullWidth
          size="small"
          disabled
        />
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
          onClick={handleCreate}
          variant="contained"
          disabled={!isValid}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600
          }}
        >
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
});
