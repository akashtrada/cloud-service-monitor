// ============================================================
// RawDataGrid — Reusable ag-Grid wrapper component
// ============================================================

import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry, ColDef, GridOptions } from "ag-grid-community";
import { Box, Skeleton } from "@mui/material";
import theme from "../../base/plus/ThemePlus";

ModuleRegistry.registerModules([AllCommunityModule]);

const GridLoadingOverlay = React.memo(() => (
  <Box sx={{width: "100%", px: "16px", display: "flex", flexDirection: "column", gap: "1px"}}>
    {Array.from({length: 8}).map((_, i) => (
      <Skeleton
        key={i}
        variant="rectangular"
        height={43}
        sx={{borderRadius: 0, transform: "none", bgcolor: i % 2 === 0 ? "#f5f5f5" : "#fff"}}
      />
    ))}
  </Box>
));
GridLoadingOverlay.displayName = "GridLoadingOverlay";

type RawDataGridProps<T> = {
  rowData: T[];
  columnDefs: ColDef<T>[];
  pagination?: boolean;
  paginationPageSize?: number;
  suppressPaginationPanel?: boolean;
  domLayout?: GridOptions["domLayout"];
  noRowsOverlayComponent?: React.ComponentType;
  loading?: boolean;
};

export default function RawDataGrid<T>(props: RawDataGridProps<T>)
{
  const {
    rowData,
    columnDefs,
    pagination = true,
    paginationPageSize = 10,
    suppressPaginationPanel = false,
    domLayout,
    noRowsOverlayComponent,
    loading = false
  } = props;

  const defaultColDef = useMemo<ColDef>(() => ({
    sortable: true,
    resizable: true,
    suppressMovable: true
  }), []);

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        position: "relative",
        border: `1px solid ${theme.common.borderColor}`,
        borderRadius: "6px",
        overflow: "hidden",
        "& .ag-header": {
          backgroundColor: "#F8F9FA",
          borderBottom: `1px solid ${theme.common.borderColor}`
        },
        "& .ag-header-cell-label": {
          fontWeight: 600,
          fontSize: "0.8125rem",
          color: theme.palette.text.secondary
        },
        "& .ag-cell": {
          display: "flex",
          alignItems: "center",
          fontSize: "0.8125rem"
        },
        "& .ag-row": {
          borderBottom: `1px solid ${theme.common.borderColor}`
        },
        "& .ag-paging-panel": {
          borderTop: `1px solid ${theme.common.borderColor}`,
          fontSize: "0.8125rem"
        }
      }}
    >
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={pagination}
        paginationPageSize={paginationPageSize}
        paginationPageSizeSelector={false}
        suppressPaginationPanel={suppressPaginationPanel}
        domLayout={domLayout}
        rowHeight={44}
        headerHeight={40}
        suppressCellFocus={true}
        noRowsOverlayComponent={noRowsOverlayComponent}
      />

      {loading && (
        <Box
          sx={{
            position: "absolute",
            top: 40,  // below header (headerHeight=40)
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "#fff",
            zIndex: 10
          }}
        >
          <GridLoadingOverlay />
        </Box>
      )}
    </Box>
  );
}
