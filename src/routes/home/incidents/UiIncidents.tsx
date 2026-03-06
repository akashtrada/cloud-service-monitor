import React from "react";
import LayoutFlexCol from "../../../nucleus/atom/layout/LayoutFlexCol";
import IncidenceFilterHeader from "./components/IncidenceFilterHeader";
import UiIncidentTable from "./UiIncidentTable";

export default function UiIncidents()
{
  return (
    <LayoutFlexCol
      width="100%"
      height="100%"
      flexGrow={1}
      alignItems="stretch"
    >
      <IncidenceFilterHeader />
      <UiIncidentTable />
    </LayoutFlexCol>
  );
}