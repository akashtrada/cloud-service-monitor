import React from "react";
import AddIcon from "@mui/icons-material/Add";
import CloudIcon from "@mui/icons-material/Cloud";
import RefreshIcon from "@mui/icons-material/Refresh";
import {EnumIconStrip} from "../../../base/types/TypesIcon";

type IconStripProps = {
  icon: EnumIconStrip;
  color?: string;
  fontSize?: string;
};

const iconMap: Record<EnumIconStrip, React.ElementType> = {
  refresh: RefreshIcon,
  cloud: CloudIcon,
  add: AddIcon
};

export default function IconStrip(props: IconStripProps)
{
  const {icon, color, fontSize} = props;
  const IconComponent = iconMap[icon];

  if(!IconComponent)
  {
    return null;
  }

  return (
    <IconComponent
      sx={{
        color: color,
        fontSize: fontSize ?? "24px"
      }}
    />
  );
}
