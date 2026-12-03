import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Icon } from '@ui-kitten/components'
import { primary } from '../../../styles/colors'
import fieldValidation from '../../../helpers/validation'
import InputDataField from './InputDataField'
import ButtonDataSelector from './ButtonDataSelector'
import { translateCalculator } from '../../../localization'

const ShuntConverter = (props) => {
    const { setData: updateData, setValid: updateValidity } = props

    const setValue = React.useCallback((property, value) => {
        updateData(old => ({ ...old, calculator: { ...old.calculator, given: { ...old.calculator.given, [property]: value } } }))
    }, [updateData])

    const setValid = React.useCallback((property, value) => {
        const validation = fieldValidation(value, property, true)
        updateValidity(old => ({ ...old, [property]: validation.valid }))
        if (validation.valid)
            setValue(property, validation.value)
    }, [updateValidity, setValue])

    return (
        <>
            <ButtonDataSelector
                disabled={props.disabled}
                selectedIndex={props.data.factorSelected}
                setValue={setValue}
            />
            <View style={styles.ratio}>
                {props.data.factorSelected ? <>
                    <InputDataField
                        disabled={props.disabled}
                        property='factor'
                        valid={props.valid.factor}
                        setValue={setValue}
                        setValid={setValid}
                        label={translateCalculator('inputs.factor')}
                        style={styles.ratioInput}
                        value={props.data.factor}
                        unit={'A/mV'}
                    />
                </> : <>
                    <InputDataField
                        disabled={props.disabled}
                        setValue={setValue}
                        setValid={setValid}
                        label={translateCalculator('inputs.currentRatio')}
                        property='ratioCurrent'
                        style={styles.ratioInput}
                        value={props.data.ratioCurrent}
                        valid={props.valid.ratioCurrent}
                        unit={'A'} />
                    <Icon style={styles.minus} name='minus' fill={primary} />
                    <InputDataField
                        disabled={props.disabled}
                        property='ratioVoltage'
                        setValue={setValue}
                        setValid={setValid}
                        label={translateCalculator('inputs.voltageRatio')}
                        style={styles.ratioInput}
                        value={props.data.ratioVoltage}
                        valid={props.valid.ratioVoltage}
                        unit={'mV'}
                    />
                </>}
            </View>
            <InputDataField
                disabled={props.disabled}
                property={'voltageDrop'}
                setValue={setValue}
                setValid={setValid}
                label={translateCalculator('inputs.voltageDrop')}
                value={props.data.voltageDrop}
                valid={props.valid.voltageDrop}
                unit='mV'
            />
        </>
    )
}

export default ShuntConverter

const styles = StyleSheet.create({
    ratio: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
        paddingTop: 16
    },
    minus: {
        width: 20,
        height: 20,
        marginTop: 8,
        marginHorizontal: 8
    },
    ratioInput: {
        flex: 1
    }
})
