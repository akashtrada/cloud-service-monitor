import Add from "@mui/icons-material/Add";
import FilterList from "@mui/icons-material/FilterList";
import {Box, Button, Chip} from "@mui/material";
import React, {useCallback} from "react";
import theme from "../../../base/plus/ThemePlus";
import {INCIDENT_SEVERITY_CONFIG, INCIDENT_STATUS_CONFIG} from "../../../base/plus/UiDataConfig";
import {TypeIncidentSeverity, TypeIncidentStatus} from "../../../base/types/TypesIncidents";
import {TypeIncidentFilters} from "../../../store/slices/sliceIncidentFilter";
import {usePageCtx} from "../../../nucleus/appCtx/AppHooks";
import RawFilterDialog from "../../../nucleus/raw/dialog/RawFilterDialog";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import {clearAllFilters, replaceFilters, selectIncidenceFilters} from "../../../store/slices/incidenceSlice";

type UiIncidentFilterBarProps = {
  services: string[];
};

export default React.memo(function UiIncidentFilterBar(props: UiIncidentFilterBarProps)
{
  const {services} = props;
  const dispatch = useAppDispatch();
  const pageCtx = usePageCtx();
  const filters = useAppSelector(selectIncidenceFilters) as TypeIncidentFilters;

  const handleApplyFilters = useCallback((newFilters: TypeIncidentFilters) =>
  {
    dispatch(replaceFilters(newFilters));
    pageCtx.clearDialog();
  }, [dispatch, pageCtx]);

  const handleOpenFilter = useCallback(() =>
  {
    pageCtx.showDialog(
      <RawFilterDialog
        open={true}
        services={services}
        currentFilters={filters}
        onApply={handleApplyFilters}
        onCancel={() => pageCtx.clearDialog()}
      />
    );
  }, [pageCtx, filters, services, handleApplyFilters]);

  const filterCount = [filters.severity, filters.status, filters.service].filter(Boolean).length;
  const severityConfig = filters.severity
    ? INCIDENT_SEVERITY_CONFIG[filters.severity as TypeIncidentSeverity]
    : null;
  const statusConfig = filters.status
    ? INCIDENT_STATUS_CONFIG[filters.status as TypeIncidentStatus]
    : null;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "4px",
          color: theme.palette.text.secondary
        }}
      >
        <FilterList fontSize="small" />
        <span
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600
          }}
        >Filters:</span>
      </Box>

      {severityConfig && (
        <Chip
          label={severityConfig.label}
          size="small"
          onDelete={() =>
          {
            const {severity: _s, ...rest} = filters;
            dispatch(replaceFilters(rest));
          }}
          sx={{
            backgroundColor: `${severityConfig.dotColor}18`,
            color: severityConfig.dotColor,
            fontWeight: 600,
            fontSize: "0.75rem",
            borderRadius: "16px",
            border: `1px solid ${severityConfig.dotColor}40`,
            "& .MuiChip-deleteIcon": {
              color: severityConfig.dotColor,
              fontSize: "16px",
              "&:hover": {color: severityConfig.dotColor}
            }
          }}
        />
      )}

      {statusConfig && (
        <Chip
          label={statusConfig.label}
          size="small"
          onDelete={() =>
          {
            const {status: _s, ...rest} = filters;
            dispatch(replaceFilters(rest));
          }}
          sx={{
            backgroundColor: `${statusConfig.dotColor}18`,
            color: statusConfig.dotColor,
            fontWeight: 600,
            fontSize: "0.75rem",
            borderRadius: "16px",
            border: `1px solid ${statusConfig.dotColor}40`,
            "& .MuiChip-deleteIcon": {
              color: statusConfig.dotColor,
              fontSize: "16px",
              "&:hover": {color: statusConfig.dotColor}
            }
          }}
        />
      )}

      {filters.service && (
        <Chip
          label={filters.service}
          size="small"
          onDelete={() =>
          {
            const {
              service,
              ...rest
            } = filters;
            dispatch(replaceFilters(rest));
          }}
          sx={{
            backgroundColor: `${("#6c757d")}18`,
            color: "#6c757d",
            fontWeight: 600,
            fontSize: "0.75rem",
            borderRadius: "16px",
            border: `1px solid ${("#6c757d")}40`,
            "& .MuiChip-deleteIcon": {
              color: "#6c757d",
              fontSize: "16px",
              "&:hover": {color: "#6c757d"}
            }
          }}
        />
      )}

      {filterCount > 1 && (
        <Button
          size="small"
          variant="outlined"
          onClick={() => dispatch(clearAllFilters())}
          sx={{
            textTransform: "none",
            fontSize: "0.75rem",
            fontWeight: 600,
            borderRadius: "8px",
            borderColor: theme.common.borderColor,
            color: theme.palette.text.secondary,
            padding: "2px 10px",
            minHeight: "24px",
            "&:hover": {
              borderColor: theme.palette.text.primary,
              backgroundColor: "transparent"
            }
          }}
        >
          Clear All
        </Button>
      )}

      <Button
        size="small"
        variant="outlined"
        startIcon={<Add fontSize="small" />}
        onClick={handleOpenFilter}
        sx={{
          textTransform: "none",
          fontSize: "0.75rem",
          fontWeight: 600,
          borderRadius: "8px",
          borderColor: theme.common.borderColor,
          color: theme.palette.text.secondary,
          padding: "2px 10px",
          minHeight: "24px",
          marginLeft: "auto",
          "&:hover": {
            borderColor: theme.palette.text.primary,
            backgroundColor: "transparent"
          }
        }}
      >
        Add Filter
      </Button>
    </Box>
  );
});
