import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import MoreVert from "@mui/icons-material/MoreVert";
import {Box, Drawer, IconButton, Menu, MenuItem, Typography} from "@mui/material";
import {ColDef} from "ag-grid-community";
import React, {useCallback, useMemo, useState} from "react";
import {INCIDENTS_PAGE_SIZE} from "../../../base/plus/ConstantPlus";
import {formatTimeAgo} from "../../../base/plus/StringPlus";
import theme from "../../../base/plus/ThemePlus";
import {INCIDENT_STATUS_CONFIG} from "../../../base/plus/UiDataConfig";
import {INCIDENT_SEVERITY_CONFIG} from "../../../base/plus/UiDataConfig";
import {TypeIncidentItem} from "../../../base/types/TypesIncidents";
import {useIncidentActionPolicy, usePageCtx} from "../../../nucleus/appCtx/AppHooks";
import LayoutFlexCol from "../../../nucleus/atom/layout/LayoutFlexCol";
import RawConfirmationDialog from "../../../nucleus/raw/dialog/RawConfirmationDialog";
import RawDataGrid from "../../../nucleus/raw/RawDataGrid";
import RawIndicator from "../../../nucleus/raw/RawIndicator";
import {useAppDispatch} from "../../../store/hooks";
import {setIncidenceCurrentPage} from "../../../store/slices/incidenceSlice";
import {useAcknowledgeIncident, useAssignToMe, useFilteredIncidenceRows, useIncidenceCurrentPage, useIncidenceLoading, useIncidencesLoader, useResolveIncident, useUpdateIncidentNotes} from "./srvc/SrvcIncidents";
import UiIncidentDetailPanel from "./UiIncidentDetailPanel";

//region no rows overlay

const NoIncidentsOverlay = React.memo(() => (
  <Box sx={{display: "flex", flexDirection: "column", alignItems: "center", gap: "8px"}}>
    <Typography sx={{fontSize: "1.125rem", fontWeight: 700, color: theme.palette.text.primary}}>
      No incidents found
    </Typography>
    <Typography sx={{fontSize: "0.875rem", color: theme.palette.text.secondary}}>
      There are currently no incidents to display
    </Typography>
  </Box>
));
NoIncidentsOverlay.displayName = "NoIncidentsOverlay";

//endregion

//region detail drawer

// Context so cell renderers can open the drawer without prop drilling
const IncidentDetailCtx = React.createContext<(incident: TypeIncidentItem) => void>(() => {});

//endregion

//region cell renderers

const TitleCellRenderer = React.memo(({value, data}: {value: string; data: TypeIncidentItem}) =>
{
  const openDetail = React.useContext(IncidentDetailCtx);
  return (
    <Typography
      sx={{
        fontSize: "0.8125rem",
        cursor: "pointer",
        color: theme.palette.primary.main,
        "&:hover": {textDecoration: "underline"}
      }}
      onClick={() => openDetail(data)}
    >
      {value}
    </Typography>
  );
});
TitleCellRenderer.displayName = "TitleCellRenderer";

const SeverityCellRenderer = React.memo(({value}: {value: TypeIncidentItem["severity"]}) =>
{
  const config = value ? INCIDENT_SEVERITY_CONFIG[value] : undefined;
  if(!config) return null;
  return (
    <RawIndicator
      dotColor={config.dotColor}
      label={config.label}
      labelColor={config.labelColor}
      dotSize={8}
      labelFontSize={12}
      variant="contained"
    />
  );
});
SeverityCellRenderer.displayName = "SeverityCellRenderer";

const StatusCellRenderer = React.memo(({value}: {value: TypeIncidentItem["status"]}) =>
{
  const config = value ? INCIDENT_STATUS_CONFIG[value] : undefined;
  if(!config) return null;
  return (
    <RawIndicator
      dotColor={config.dotColor}
      label={config.label}
      labelColor={config.labelColor}
      dotSize={8}
      labelFontSize={12}
      variant="contained"
    />
  );
});
StatusCellRenderer.displayName = "StatusCellRenderer";

const ServiceCellRenderer = React.memo(({value}: {value: string}) =>
{
  if(!value) return null;
  return <span>{value}</span>;
});
ServiceCellRenderer.displayName = "ServiceCellRenderer";

const CreatedAtCellRenderer = React.memo(({value}: {value: number}) =>
{
  return <span>{formatTimeAgo(value)}</span>;
});
CreatedAtCellRenderer.displayName = "CreatedAtCellRenderer";

//endregion

//region action menu

function IncidentActionsMenu(props: {
  incident: TypeIncidentItem;
  anchorEl: HTMLElement;
  onClose: () => void;
})
{
  const {
    incident,
    anchorEl,
    onClose
  } = props;
  const pageCtx = usePageCtx();
  const {canAcknowledge, canAssign, canResolve} = useIncidentActionPolicy();
  const acknowledge = useAcknowledgeIncident();
  const assignToMe = useAssignToMe();
  const resolve = useResolveIncident();

  const handleAcknowledge = useCallback(() =>
  {
    onClose();
    acknowledge(incident);
    pageCtx.showSuccessToast(`Incident ${incident.id} acknowledged`);
  }, [onClose, acknowledge, incident, pageCtx]);

  const handleAssignToMe = useCallback(() =>
  {
    onClose();
    assignToMe(incident);
    pageCtx.showSuccessToast(`Incident ${incident.id} assigned to you`);
  }, [onClose, assignToMe, incident, pageCtx]);

  const handleResolve = useCallback(() =>
  {
    onClose();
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
          resolve(incident);
          pageCtx.clearDialog();
          pageCtx.showSuccessToast(`Incident ${incident.id} resolved`);
        }}
        onCancel={() => pageCtx.clearDialog()}
      />
    );
  }, [onClose, pageCtx, incident, resolve]);

  return (
    <Menu
      open={true}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right"
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right"
      }}
    >
      {canAcknowledge && (
        <MenuItem onClick={handleAcknowledge} disabled={incident.status === "acknowledged"}>
          Acknowledge
        </MenuItem>
      )}
      {canAssign && (
        <MenuItem onClick={handleAssignToMe}>
          Assign to Me
        </MenuItem>
      )}
      {canResolve && (
        <MenuItem onClick={handleResolve} disabled={incident.status === "resolved"}>
          Resolve
        </MenuItem>
      )}
    </Menu>
  );
}

const ActionCellRenderer = React.memo(({data}: {data: TypeIncidentItem}) =>
{
  const pageCtx = usePageCtx();
  const {showActions} = useIncidentActionPolicy();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  if(!showActions) return null;

  const handleClick = (e: React.MouseEvent<HTMLElement>) =>
  {
    e.stopPropagation();
    const el = e.currentTarget;
    setAnchorEl(el);
    pageCtx.showMenu(el,
      <IncidentActionsMenu
        incident={data}
        anchorEl={el}
        onClose={() =>
        {
          setAnchorEl(null);
          pageCtx.clearMenu();
        }}
      />
    );
  };

  return (
    <IconButton size="small" onClick={handleClick} aria-label="incident actions">
      <MoreVert fontSize="small" />
    </IconButton>
  );
});
ActionCellRenderer.displayName = "ActionCellRenderer";

//endregion

function useIncidentColumnDefs(): ColDef<TypeIncidentItem>[]
{
  const {showActions} = useIncidentActionPolicy();

  return useMemo<ColDef<TypeIncidentItem>[]>(() =>
  {
    const cols: ColDef<TypeIncidentItem>[] = [
      {
        headerName: "ID",
        field: "id",
        width: 120,
        minWidth: 100
      },
      {
        headerName: "Title",
        field: "title",
        flex: 5,
        minWidth: 260,
        cellRenderer: TitleCellRenderer
      },
      {
        headerName: "Service",
        field: "serviceName",
        width: 130,
        minWidth: 110,
        cellRenderer: ServiceCellRenderer
      },
      {
        headerName: "Severity",
        field: "severity",
        width: 130,
        minWidth: 110,
        cellRenderer: SeverityCellRenderer
      },
      {
        headerName: "Status",
        field: "status",
        width: 150,
        minWidth: 130,
        cellRenderer: StatusCellRenderer
      }
    ];

    if(showActions)
    {
      cols.push({
        headerName: "Actions",
        field: undefined,
        width: 80,
        minWidth: 60,
        sortable: false,
        resizable: false,
        cellRenderer: ActionCellRenderer
      });
    }

    return cols;
  }, [showActions]);
}

function IncidentPaginationFooter(props: {totalCount: number; totalPages: number})
{
  const {totalCount, totalPages} = props;
  const currentPage = useIncidenceCurrentPage();
  const dispatch = useAppDispatch();

  const startItem = totalCount === 0 ? 0 : (currentPage - 1) * INCIDENTS_PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * INCIDENTS_PAGE_SIZE, totalCount);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 16px",
        borderTop: `1px solid ${theme.common.borderColor}`,
        backgroundColor: "#f8f9fa",
        flexShrink: 0
      }}
    >
      <Typography
        sx={{
          fontSize: "0.8125rem",
          color: theme.palette.text.secondary
        }}
      >
        {totalCount > 0 ? `${startItem}–${endItem} of ${totalCount} incidents` : ""}
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "4px"
        }}
      >
        <IconButton
          size="small"
          onClick={() => dispatch(setIncidenceCurrentPage(currentPage - 1))}
          disabled={currentPage <= 1}
        >
          <ChevronLeft fontSize="small" />
        </IconButton>
        <Typography
          sx={{
            fontSize: "0.8125rem",
            minWidth: "80px",
            textAlign: "center"
          }}
        >
          Page {currentPage} of {totalPages}
        </Typography>
        <IconButton
          size="small"
          onClick={() => dispatch(setIncidenceCurrentPage(currentPage + 1))}
          disabled={currentPage >= totalPages}
        >
          <ChevronRight fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}

export default React.memo(function UiIncidentTable()
{
  const columnDefs = useIncidentColumnDefs();
  const filteredRows = useFilteredIncidenceRows();
  const currentPage = useIncidenceCurrentPage();
  useIncidencesLoader();
  const loading = useIncidenceLoading();

  const [detailIncident, setDetailIncident] = useState<TypeIncidentItem | null>(null);

  const acknowledge = useAcknowledgeIncident();
  const resolve = useResolveIncident();
  const updateNotes = useUpdateIncidentNotes();

  const totalCount = filteredRows.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / INCIDENTS_PAGE_SIZE));
  const pageRows = useMemo(() =>
  {
    const start = (currentPage - 1) * INCIDENTS_PAGE_SIZE;
    return filteredRows.slice(start, start + INCIDENTS_PAGE_SIZE);
  }, [filteredRows, currentPage]);

  // Keep detail panel in sync when redux updates the incident (e.g. status change)
  const syncedDetailIncident = useMemo(() =>
  {
    if(!detailIncident) return null;
    return filteredRows.find((r) => r.id === detailIncident.id) ?? detailIncident;
  }, [detailIncident, filteredRows]);

  return (
    <IncidentDetailCtx.Provider value={setDetailIncident}>
      <LayoutFlexCol
        width="100%"
        flexGrow={1}
        alignItems="stretch"
        overflowY="hidden"
        overflowX="auto"
      >
        <Box sx={{flexGrow: 1, overflow: "hidden"}}>
          <RawDataGrid<TypeIncidentItem>
            rowData={pageRows}
            columnDefs={columnDefs}
            pagination={false}
            noRowsOverlayComponent={NoIncidentsOverlay}
            loading={loading}
          />
        </Box>
        <IncidentPaginationFooter totalCount={totalCount} totalPages={totalPages} />
      </LayoutFlexCol>

      <Drawer
        anchor="right"
        open={!!syncedDetailIncident}
        onClose={() => setDetailIncident(null)}
        PaperProps={{
          sx: {
            width: 400,
            padding: "24px",
            overflowY: "auto"
          }
        }}
      >
        {syncedDetailIncident && (
          <UiIncidentDetailPanel
            incident={syncedDetailIncident}
            onClose={() => setDetailIncident(null)}
            onSaveNotes={updateNotes}
            onAcknowledge={acknowledge}
            onResolve={resolve}
          />
        )}
      </Drawer>
    </IncidentDetailCtx.Provider>
  );
});
