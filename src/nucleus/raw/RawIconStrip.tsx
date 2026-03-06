import { Badge, IconButton } from "@mui/material";
import React, { useCallback, useMemo } from "react";
import { EnumIconStrip } from "../../base/types/TypesIcon";
import { TypeTooltip } from "../../base/types/TypesGlobal";
import IconStrip from "../atom/icon/IconStrip";
import LayoutFlexRow from "../atom/layout/LayoutFlexRow";
import LayoutFlexCol from "../atom/layout/LayoutFlexCol";
import RawTooltip, { TypeTooltipPlacement } from "./RawTooltip";

export type TypeIconStripBadgeMap = {
  [key in EnumIconStrip]?: number;
};

export type TypeIconStripColorMap = {
  [key in EnumIconStrip]?: string;
};

type RawIconStripProps = {
  iconStrip: EnumIconStrip[];
  iconStripDisable?: EnumIconStrip[];
  iconStripBadgeMap?: TypeIconStripBadgeMap;
  iconStripColorMap?: TypeIconStripColorMap;
  onClick?: (id: EnumIconStrip, menuAnchor: HTMLElement) => void;
  tooltipPlacement?: TypeTooltipPlacement;
  toolTipMap?: Record<string, TypeTooltip>;
  iconSize?: string;
  buttonSize?: string | number;
  iconGap?: string;
  direction?: "row" | "column";
};

const RawIconStrip = React.memo(function RawIconStrip(props: RawIconStripProps)
{
  const {
    iconStrip,
    iconStripDisable,
    iconStripBadgeMap,
    iconStripColorMap = {},
    onClick,
    iconSize,
    buttonSize,
    tooltipPlacement,
    toolTipMap,
    iconGap,
    direction = "row"
  } = props;

  const getBadge = useCallback((id: EnumIconStrip): number | null =>
  {
    return iconStripBadgeMap?.[id] ?? null;
  }, [iconStripBadgeMap]);

  const handleClick = useCallback((icon: EnumIconStrip, event: React.MouseEvent<HTMLButtonElement>) =>
  {
    onClick?.(icon, event.currentTarget);
  }, [onClick]);

  const renderedIcons = useMemo(() =>
  {
    return iconStrip.map(icon =>
    {
      const disabled = iconStripDisable?.includes(icon);
      const badge = getBadge(icon);
      const color = iconStripColorMap[icon];
      const tooltip = toolTipMap?.[icon];

      const iconButton = (
        <IconButton
          key={icon}
          disabled={disabled}
          onClick={(e) => handleClick(icon, e)}
          sx={{
            width: buttonSize ?? 36,
            height: buttonSize ?? 36
          }}
        >
          {badge
            ? (
              <Badge badgeContent={badge} color="error">
                <IconStrip icon={icon} color={color} fontSize={iconSize} />
              </Badge>
            )
            : <IconStrip icon={icon} color={color} fontSize={iconSize} />
          }
        </IconButton>
      );

      if(tooltip)
      {
        return (
          <RawTooltip key={icon} title={tooltip} placement={tooltipPlacement}>
            {iconButton}
          </RawTooltip>
        );
      }

      return iconButton;
    });
  }, [iconStrip, iconStripDisable, iconStripColorMap, getBadge, handleClick, iconSize, buttonSize, tooltipPlacement, toolTipMap]);

  const Container = direction === "row" ? LayoutFlexRow : LayoutFlexCol;

  return (
    <Container gap={iconGap ?? "4px"} alignItems="center" justifyContent="center">
      {renderedIcons}
    </Container>
  );
});

export default RawIconStrip;
