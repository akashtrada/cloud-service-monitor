import React from "react";

export type TypeUserRole = "admin" | "operator" | "viewer";

export type TypeTooltip =
  | string
  | {
  primary?: string;
  secondary?: string;
  node?: React.ReactNode;
};

export interface ISize
{
  width: number;
  height: number;
}
