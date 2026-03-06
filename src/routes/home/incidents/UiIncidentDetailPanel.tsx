import AccessTime from "@mui/icons-material/AccessTime";
import Check from "@mui/icons-material/Check";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
import Close from "@mui/icons-material/Close";
import PersonOutline from "@mui/icons-material/PersonOutline";
import {Box, Button, CircularProgress, Divider, IconButton, TextField, Typography} from "@mui/material";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {formatTimeAgo} from "../../../base/plus/StringPlus";
import theme from "../../../base/plus/ThemePlus";
import {INCIDENT_SEVERITY_CONFIG, INCIDENT_STATUS_CONFIG} from "../../../base/plus/UiDataConfig";
import {TypeIncidentItem} from "../../../base/types/TypesIncidents";
import {useIncidentActionPolicy, usePageCtx} from "../../../nucleus/appCtx/AppHooks";
import RawConfirmationDialog from "../../../nucleus/raw/dialog/RawConfirmationDialog";
import RawIndicator from "../../../nucleus/raw/RawIndicator";

// ── Note save states ────────────────────────────────────────

type NoteSaveState = "saved" | "unsaved" | "saving";

function useAutoSaveNotes(
  initial: string,
  onSave: (value: string) => void
)
{
  const [text, setText] = useState(initial);
  const [saveState, setSaveState] = useState<NoteSaveState>("saved");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savingRef = useRef(false);
  const pendingRef = useRef(false);
  const latestTextRef = useRef(initial);

  useEffect(() =>
  {
    setText(initial);
    latestTextRef.current = initial;
    setSaveState("saved");
  }, [initial]);

  const doSave = useCallback((value: string) =>
  {
    savingRef.current = true;
    setSaveState("saving");
    onSave(value);
    savingRef.current = false;
    if(pendingRef.current)
    {
      pendingRef.current = false;
      setSaveState("unsaved");
    }
    else
    {
      setSaveState("saved");
    }
  }, [onSave]);

  const handleChange = useCallback((value: string) =>
  {
    setText(value);
    latestTextRef.current = value;

    if(savingRef.current)
    {
      pendingRef.current = true;
    }

    setSaveState("unsaved");

    if(timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() =>
    {
      doSave(value);
    }, 1500);
  }, [doSave]);

  useEffect(() =>
  {
    return () =>
    {
      if(timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return {text, saveState, handleChange};
}

// ── Save status indicator ──────────────────────────────────

const SaveStatusIndicator = React.memo(({state}: {state: NoteSaveState}) =>
{
  switch(state)
  {
    case "saved":
      return (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            color: theme.palette.success.main
          }}
        >
          <Check sx={{fontSize: 14}} />
          <Typography sx={{fontSize: "0.75rem"}}>Saved</Typography>
        </Box>
      );
    case "unsaved":
      return (
        <Typography
          sx={{
            fontSize: "0.75rem",
            color: theme.palette.warning.main
          }}
        >
          Unsaved changes
        </Typography>
      );
    case "saving":
      return (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            color: theme.palette.text.secondary
          }}
        >
          <CircularProgress size={12} />
          <Typography sx={{fontSize: "0.75rem"}}>Saving…</Typography>
        </Box>
      );
  }
});
SaveStatusIndicator.displayName = "SaveStatusIndicator";

// ── Property row ────────────────────────────────────────────

const PropertyRow = React.memo(({
  label,
  children
}: {label: string; children: React.ReactNode}) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      minHeight: 32
    }}
  >
    <Typography
      sx={{
        fontSize: "0.8125rem",
        color: theme.palette.text.secondary,
        width: 90,
        flexShrink: 0,
        fontWeight: 500
      }}
    >
      {label}:
    </Typography>
    <Box sx={{flex: 1}}>{children}</Box>
  </Box>
));
PropertyRow.displayName = "PropertyRow";

// ── Main Component ──────────────────────────────────────────

type UiIncidentDetailPanelProps = {
  incident: TypeIncidentItem;
  onClose: () => void;
  onSaveNotes: (incident: TypeIncidentItem, notes: string) => void;
  onAcknowledge: (incident: TypeIncidentItem) => void;
  onResolve: (incident: TypeIncidentItem) => void;
};

export default React.memo(function UiIncidentDetailPanel(props: UiIncidentDetailPanelProps)
{
  const {
    incident,
    onClose,
    onSaveNotes,
    onAcknowledge,
    onResolve
  } = props;

  const pageCtx = usePageCtx();
  const {canResolve} = useIncidentActionPolicy();
  const statusConfig = INCIDENT_STATUS_CONFIG[incident.status];
  const severityConfig = INCIDENT_SEVERITY_CONFIG[incident.severity];
  const serviceDotColor = "#6c757d";

  const handleNoteSave = useCallback((value: string) => onSaveNotes(incident, value),
    [incident, onSaveNotes]);

  const {text: noteText, saveState, handleChange} = useAutoSaveNotes(
    incident.notes ?? "",
    handleNoteSave
  );

  const handleAcknowledge = useCallback(() =>
  {
    onAcknowledge(incident);
  }, [incident, onAcknowledge]);

  const handleResolve = useCallback(() =>
  {
    pageCtx.showDialog(
      <RawConfirmationDialog
        open={true}
        title="Resolve Incident"
        message="Are you sure you want to resolve this incident? This action cannot be undone."
        incident={incident}
        approveLabel="Resolve"
        approveColor={theme.common.indicatorHealthy}
        onApprove={() =>
        {
          onResolve(incident);
          pageCtx.clearDialog();
        }}
        onCancel={() => pageCtx.clearDialog()}
      />
    );
  }, [incident, onResolve, pageCtx]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        height: "100%"
      }}
    >

      {/* Header: ID + Status + Close */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}
      >
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 700,
            color: theme.palette.text.primary
          }}
        >
          {incident.id}
        </Typography>
        <RawIndicator
          dotColor={statusConfig.dotColor}
          label={statusConfig.label}
          labelColor={statusConfig.labelColor}
          dotSize={8}
          labelFontSize={12}
          variant="default"
        />
        <IconButton
          size="small"
          onClick={onClose}
          sx={{marginLeft: "auto"}}
        >
          <Close fontSize="small" />
        </IconButton>
      </Box>

      {/* Title */}
      <Typography
        sx={{
          fontSize: "1.125rem",
          fontWeight: 700,
          color: theme.palette.text.primary
        }}
      >
        {incident.title}
      </Typography>

      {/* Properties */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "4px"
        }}
      >
        <PropertyRow label="Service">
          <RawIndicator
            dotColor={serviceDotColor}
            label={incident.serviceName}
            labelColor={serviceDotColor}
            dotSize={8}
            labelFontSize={13}
            variant="default"
          />
        </PropertyRow>

        <PropertyRow label="Severity">
          <RawIndicator
            dotColor={severityConfig.dotColor}
            label={severityConfig.label}
            labelColor={severityConfig.labelColor}
            dotSize={8}
            labelFontSize={13}
            variant="default"
          />
        </PropertyRow>

        <PropertyRow label="Assigned to">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <PersonOutline
              sx={{
                fontSize: 16,
                color: theme.palette.text.secondary
              }}
            />
            <Typography sx={{fontSize: "0.8125rem"}}>{incident.assignee}</Typography>
          </Box>
        </PropertyRow>

        <PropertyRow label="Created">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <AccessTime
              sx={{
                fontSize: 16,
                color: theme.palette.text.secondary
              }}
            />
            <Typography sx={{fontSize: "0.8125rem"}}>{formatTimeAgo(incident.createdAt)}</Typography>
          </Box>
        </PropertyRow>

        {incident.updatedAt !== undefined && (
          <PropertyRow label="Updated">
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <AccessTime
                sx={{
                  fontSize: 16,
                  color: theme.palette.text.secondary
                }}
              />
              <Typography sx={{fontSize: "0.8125rem"}}>{formatTimeAgo(incident.updatedAt)}</Typography>
            </Box>
          </PropertyRow>
        )}
      </Box>

      <Divider />

      {/* Description */}
      <Box>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 700,
            marginBottom: "6px"
          }}
        >
          Description
        </Typography>
        <Typography
          sx={{
            fontSize: "0.8125rem",
            color: theme.palette.text.secondary,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          {incident.description || "No description provided."}
        </Typography>
      </Box>

      {/* Notes */}
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "6px"
          }}
        >
          <Typography
            sx={{
              fontSize: "0.875rem",
              fontWeight: 700
            }}
          >
            Notes
          </Typography>
          <SaveStatusIndicator state={saveState} />
        </Box>
        <TextField
          multiline
          minRows={3}
          maxRows={5}
          fullWidth
          placeholder="Add notes…"
          value={noteText}
          onChange={(e) => handleChange(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              fontSize: "0.8125rem",
              borderRadius: "8px",
              "& fieldset": {
                borderColor: theme.common.borderColor
              }
            }
          }}
        />
      </Box>

      {/* Action buttons */}
      <Box
        sx={{
          display: "flex",
          gap: "12px",
          marginTop: "auto",
          paddingTop: "8px"
        }}
      >
        <Button
          variant="outlined"
          startIcon={<CheckCircleOutline sx={{fontSize: 16}} />}
          onClick={handleAcknowledge}
          disabled={incident.status === "acknowledged" || incident.status === "resolved"}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600,
            fontSize: "0.8125rem",
            borderColor: theme.palette.primary.main,
            color: theme.palette.primary.main,
            "&:hover": {
              borderColor: theme.palette.primary.dark,
              backgroundColor: "transparent"
            }
          }}
        >
          Acknowledge
        </Button>
        <Button
          variant="contained"
          onClick={handleResolve}
          disabled={incident.status === "resolved" || !canResolve}
          sx={{
            textTransform: "none",
            borderRadius: "8px",
            fontWeight: 600,
            fontSize: "0.8125rem",
            backgroundColor: theme.palette.primary.main,
            "&:hover": {
              backgroundColor: theme.palette.primary.dark
            }
          }}
        >
          Resolve
        </Button>
      </Box>
    </Box>
  );
});
