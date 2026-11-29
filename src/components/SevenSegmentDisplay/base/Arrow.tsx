import React from "react";
import { View, ViewStyle } from "react-native";
import styles from "./styles";

export enum INVERSE_DIRECTION {
  left = "right",
  right = "left",
  top = "bottom",
  bottom = "top"
}

export enum BORDER_COLOR_PROP {
  left = "borderLeftColor",
  right = "borderRightColor",
  top = "borderTopColor",
  bottom = "borderBottomColor"
}

export declare interface ArrowsProps {
  size: number;
  color: string;
  direction: "left" | "right" | "top" | "bottom";
}

const getArrowStyle = (size: number, color: string, direction: ArrowsProps["direction"]): ViewStyle => ({
  borderWidth: size * 0.5,
  [BORDER_COLOR_PROP[INVERSE_DIRECTION[direction]]]: color,
  [INVERSE_DIRECTION[direction]]: "100%"
});

export default function({ size, color, direction }: ArrowsProps) {
  return (
    <View
      style={[
        styles.arrow,
        getArrowStyle(size, color, direction)
      ]}
    />
  );
}
