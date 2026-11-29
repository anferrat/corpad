import * as React from "react"
import Svg, { Path } from "react-native-svg"

const styles = {
    svg: { enableBackground: "new 0 0 162 290" },
    segment: { strokeWidth: 2 },
    segmentWithMiterLimit: { strokeWidth: 2, strokeMiterlimit: 10 },
}

const SevenSegmentSvg = ({ a, b, c, d, e, f, g, onColor, offColor, segmentWidth }) => {
    const getColor = React.useCallback((x) => x ? onColor : offColor, [onColor, offColor])
    return < Svg
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        style={styles.svg}
        viewBox="0 0 162 290"
        width={segmentWidth}
        height={Math.round(1.79012345679 * segmentWidth)}
    >
        <Path
            d="M17 17 33 1h96l16 16-16 16H33z"
            fill={getColor(a)}
            stroke={offColor}
            style={styles.segmentWithMiterLimit}
        />
        <Path
            d="m145 17 16 16v96l-16 16-16-16V33z"
            fill={getColor(b)}
            stroke={offColor}
            style={styles.segmentWithMiterLimit}
        />
        <Path
            d="m145 145 16 16v96l-16 16-16-16v-96z"
            fill={getColor(c)}
            stroke={offColor}
            style={styles.segment}
        />
        <Path
            d="m145 273-16 16H33l-16-16 16-16h96z"
            fill={getColor(d)}
            stroke={offColor}
            style={styles.segment}
        />
        <Path
            d="M17 273 1 257v-96l16-16 16 16v96z"
            fill={getColor(e)}
            stroke={offColor}
            style={styles.segment}
        />
        <Path
            d="M17 145 1 129V33l16-16 16 16v96z"
            fill={getColor(f)}
            stroke={offColor}
            style={styles.segment}
        />
        <Path
            d="m17 145 16-16h96l16 16-16 16H33z"
            fill={getColor(g)}
            stroke={offColor}
            style={styles.segment}
        />
    </Svg >
}

export default SevenSegmentSvg
