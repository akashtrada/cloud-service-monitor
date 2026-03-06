import {Typography} from "@mui/material";
import React from "react";
import {px} from "../../../base/plus/StringPlus";
import theme, {gapHalf, gapStd} from "../../../base/plus/ThemePlus";
import {EnumIconStrip} from "../../../base/types/TypesIcon";
import IconStrip from "../icon/IconStrip";
import {DividerHorizontal} from "../layout/DividerHorizontal";
import LayoutFlexCol from "../layout/LayoutFlexCol";
import LayoutFlexRow from "../layout/LayoutFlexRow";
import {LayoutGap} from "../layout/LayoutGap";

type PaneHeaderProps = {
  primaryText: string;
  secondaryText?: string;
  icon?: EnumIconStrip;
  toolBarButtonStrip?: React.ReactNode[];
};

export default function PaneHeader(props: PaneHeaderProps)
{
  const {
    primaryText,
    secondaryText,
    icon,
    toolBarButtonStrip
  } = props;

  return (
    <LayoutFlexCol
      width="100%"
      alignItems="stretch"
      justifyContent="flex-start"
      bgcolor={theme.common.panDefault}
    >
      <LayoutFlexRow
        width="100%"
        height={px(theme.common.headerHeight)}
        alignItems="center"
        justifyContent="flex-start"
        pl={px(gapStd)}
        pr={px(gapHalf)}
      >
        {/* Icon */}
        {icon && (
          <LayoutFlexRow
            alignItems="center"
            justifyContent="center"
            mr={px(gapHalf)}
          >
            <IconStrip
              icon={icon}
              color={theme.common.bgcolorDefault}
              fontSize="28px"
            />
          </LayoutFlexRow>
        )}

        {/* Title section */}
        <LayoutFlexCol
          alignItems="flex-start"
          justifyContent="center"
          flexGrow={1}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              color: theme.common.bgcolorDefault,
              lineHeight: 1.3
            }}
          >
            {primaryText}
          </Typography>

          {secondaryText && (
            <Typography
              variant="caption"
              sx={{
                color: theme.palette.text.secondary,
                lineHeight: 1.2
              }}
            >
              {secondaryText}
            </Typography>
          )}
        </LayoutFlexCol>

        {/* Spacer */}
        <LayoutGap flexGrow={1} />

        {/* Toolbar buttons */}
        {toolBarButtonStrip && toolBarButtonStrip.length > 0 && (
          <LayoutFlexRow
            alignItems="center"
            justifyContent="flex-end"
            gap={px(gapHalf)}
          >
            {toolBarButtonStrip.map((button, index) => (
              <React.Fragment key={index}>
                {button}
              </React.Fragment>
            ))}
          </LayoutFlexRow>
        )}
      </LayoutFlexRow>

      <DividerHorizontal />
    </LayoutFlexCol>
  );
}
