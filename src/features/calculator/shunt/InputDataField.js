import React from 'react'
import InputField from '../../../components/Input'

const InputDataField = (props) => {
    const {
        setValue: updateValue,
        setValid: updateValidity,
        property,
        value
    } = props
    const setValue = React.useCallback((nextValue) => updateValue(property, nextValue), [updateValue, property])
    const setValid = React.useCallback(() => updateValidity(property, value), [updateValidity, property, value])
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
