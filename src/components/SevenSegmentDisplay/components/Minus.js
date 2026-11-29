import React from 'react'
import { View } from 'react-native'
import { basic1000, control } from '../../../styles/colors'


const Minus = ({ isOn, width, height, onColor }) => {
    const style = { width, height, backgroundColor: isOn ? (onColor ?? basic1000) : control, marginRight: width / 12, alignSelf: 'center' }
    return (
        <View style={style} />
    )
}

export default Minus
