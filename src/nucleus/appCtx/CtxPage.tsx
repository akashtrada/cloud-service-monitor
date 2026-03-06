// ============================================================
// CtxPage — Page context provider with snackbar & dialog
// ============================================================

import React, { createContext, useContext, useState, useCallback, SyntheticEvent } from "react";
import { Snackbar, SnackbarCloseReason } from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import ICtxPage, { IDialogMsg, TypeSnackbarSeverity } from "./ICtxPage";

// ─── Context ──────────────────────────────────────────────

const ctxPage = createContext({} as ICtxPage);

export function usePageCtx(): ICtxPage
{
  return useContext(ctxPage);
}

// ─── Provider ─────────────────────────────────────────────

export default function PageCtxProvider(props: { children: React.ReactNode })
{
  const [dialog, setDialog] = useState<React.ReactNode | undefined>();
  const [menuNode, setMenuNode] = useState<React.ReactNode | undefined>();

  // snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<TypeSnackbarSeverity>("info");

  const handleSnackbarClose = useCallback(
    (_event?: SyntheticEvent | Event, reason?: SnackbarCloseReason) =>
    {
      if(reason === "clickaway") return;
      setSnackbarOpen(false);
    }, []);

  // ─── toast helpers ────────────────────────────────────

  const showToast = useCallback((msg: string, severity: TypeSnackbarSeverity) =>
  {
    setSnackbarMsg(msg);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  }, []);

  // ─── build context value ──────────────────────────────

  const pageCtx: ICtxPage = {
    showErrorToast: (msg: string) => showToast(msg, "error"),
    showWarningToast: (msg: string) => showToast(msg, "warning"),
    showInfoToast: (msg: string) => showToast(msg, "info"),
    showSuccessToast: (msg: string) => showToast(msg, "success"),

    showDialog: (dialogNode?: React.ReactNode) =>
    {
      setDialog(dialogNode);
    },

    showAlertDialog: (msg: IDialogMsg | string, title?: string) =>
    {
      const message = typeof msg === "string" ? msg : msg.message;
      const dialogTitle = typeof msg === "string" ? (title ?? "Alert") : (msg.title ?? title ?? "Alert");

      setDialog(
        <MuiAlert
          severity="info"
          onClose={() => setDialog(undefined)}
          sx={{ width: "100%" }}
        >
          {dialogTitle && <strong>{dialogTitle}: </strong>}
          {message}
        </MuiAlert>
      );
    },

    showMenu: (_menuAnchor: Element, node: React.ReactNode, _onMenuGone?: () => void) =>
    {
      setMenuNode(node);
    },

    clearMenu: () =>
    {
      setMenuNode(undefined);
    },

    clearDialog: () =>
    {
      setDialog(undefined);
    }
  };

  return (
    <ctxPage.Provider value={pageCtx}>
      {props.children}

      {/* Dialog layer */}
      {dialog}

      {/* Menu layer */}
      {menuNode}

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <MuiAlert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          variant="filled"
          elevation={6}
          sx={{ width: "100%" }}
        >
          {snackbarMsg}
        </MuiAlert>
      </Snackbar>
    </ctxPage.Provider>
  );
}
