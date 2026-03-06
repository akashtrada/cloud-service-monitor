import React from "react";
import LayoutFlexRow from "../../../../nucleus/atom/layout/LayoutFlexRow";
import UiIncidentFilterBar from "../UiIncidentFilterBar";
import {useAppSelector} from "../../../../store/hooks";
import {selectServicesOverview} from "../../../../store/slices/servicesSlice";

export default function TableFilterBar()
{
  const services = useAppSelector(selectServicesOverview);
  const serviceNames = services.map((s) => s.name);

  return (
    <LayoutFlexRow
      width="80%"
      height="100%"
      justifyContent="flex-start"
      alignItems="center"
    >
      <UiIncidentFilterBar services={serviceNames} />
    </LayoutFlexRow>
  );
}