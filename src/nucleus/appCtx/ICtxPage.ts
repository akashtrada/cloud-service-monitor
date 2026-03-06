// ============================================================
// ICtxPage — Page context interface (simplified)
// ============================================================

import React from "react";

export type TypeSnackbarSeverity = "error" | "warning" | "info" | "success";

export interface IDialogMsg
{
  title?: string;
  message: string;
}

export default interface ICtxPage
{
  showErrorToast(msg: string): void;

  showWarningToast(msg: string): void;

  showInfoToast(msg: string): void;

  showSuccessToast(msg: string): void;

  showDialog(dialog?: React.ReactNode): void;

  showAlertDialog(msg: IDialogMsg | string, title?: string): void;

  showMenu(menuAnchor: Element, menuNode: React.ReactNode, onMenuGone?: () => void): void;

  clearMenu(): void;

  clearDialog(): void;
}
