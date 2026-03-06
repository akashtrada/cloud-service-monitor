import React, {useCallback, useState} from "react";
import theme from "../../../../base/plus/ThemePlus";
import {usePageCtx} from "../../../../nucleus/appCtx/AppHooks";
import LayoutFlexRow from "../../../../nucleus/atom/layout/LayoutFlexRow";
import RawButton from "../../../../nucleus/raw/RawButton";
import RawNewIncidentDialog from "../../../../nucleus/raw/dialog/RawNewIncidentDialog";
import {TypeIncidentItem} from "../../../../base/types/TypesIncidents";
import {useCreateIncident} from "../srvc/SrvcIncidents";
import {useAppSelector} from "../../../../store/hooks";
import {selectServicesOverview} from "../../../../store/slices/servicesSlice";

export default function TableActions()
{
  const [dialogOpen, setDialogOpen] = useState(false);
  const pageCtx = usePageCtx();
  const createIncident = useCreateIncident();
  const services = useAppSelector(selectServicesOverview);
  const serviceNames = services.map((s) => s.name);

  const handleAddIncidence = useCallback(() =>
  {
    setDialogOpen(true);
  }, []);

  const handleCreate = useCallback(async (incident: TypeIncidentItem) =>
  {
    setDialogOpen(false);
    await createIncident(incident);
    pageCtx.showSuccessToast(`Incident ${incident.id} created`);
  }, [createIncident, pageCtx]);

  const handleCancel = useCallback(() =>
  {
    setDialogOpen(false);
  }, []);

  return (
    <LayoutFlexRow
      width="20%"
      height="100%"
      justifyContent="flex-end"
      alignItems="center"
    >
      <RawButton
        icon="add"
        label="Add New Incidence"
        variant="contained"
        bgcolor={theme.common.panDefault}
        color={theme.common.bgcolorDefault}
        onClick={handleAddIncidence}
      />
      <RawNewIncidentDialog
        open={dialogOpen}
        services={serviceNames}
        onCreate={handleCreate}
        onCancel={handleCancel}
      />
    </LayoutFlexRow>
  );
}