import React from 'react'
import InputField from '../../../components/Input'

const InputDataField = (props) => {
    const {
        setValue: updateValue,
        setValid: updateValidity,
        index,
        property,
        value
    } = props
    const setValue = React.useCallback((nextValue) => updateValue(index, property, nextValue), [updateValue, index, property])
    const setValid = React.useCallback(() => updateValidity(index, property, value), [updateValidity, index, property, value])
    return <InputField
        keyboardType={'numeric'}
        disabled={props.disabled}
        onChangeText={setValue}
        onEndEditing={setValid}
        valid={props.valid}
        style={props.style}
        value={props.value}
        unit={props.unit}
        label={props.label}
    />
}

export default React.memo(InputDataField)
