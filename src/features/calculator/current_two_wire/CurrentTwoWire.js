import React, { useMemo, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import fieldValidation from '../../../helpers/validation'
import { thicknessTable, npsList, pipeSchedules } from '../../../constants/thicknessTable'
import InputDataField from './InputDataField'
import SelectDataField from './SelectDataField'
import { translateCalculator } from '../../../localization'

const CurrentTwoWire = (props) => {
    const { setData: updateData, setValid: updateValidity } = props

    //Get data from thickness table where 
    const scheduleList = useMemo(() => props.data.npsIndex === null ? [] : pipeSchedules.filter((_, i) => thicknessTable[props.data.npsIndex][i] !== null), [props.data.npsIndex])
    const setValue = React.useCallback((property, value) => {
        updateData(old => ({ ...old, calculator: { ...old.calculator, given: { ...old.calculator.given, [property]: value } } }))
    }, [updateData])

    const setValid = React.useCallback((property, value) => {
        const validation = fieldValidation(value, property, true)
        updateValidity(old => ({ ...old, [property]: validation.valid }))
        if (validation.valid)
            setValue(property, validation.value)
    }, [updateValidity, setValue])

    const selectAction = React.useCallback((property, value) => {
        setValue(property, value)
        updateValidity(old => ({ ...old, [property]: value !== null }))
    }, [updateValidity, setValue])

    useEffect(() => {
        if (scheduleList.length > 0) {
            const stdIndex = scheduleList.findIndex(sch => sch === 'STD')
            setValue('scheduleIndex', stdIndex)
            updateValidity(old => ({ ...old, scheduleIndex: true }))
        }
    }, [scheduleList, setValue, updateValidity])

    return (
        <>
            <View style={styles.selectRow}>
                <SelectDataField
                    disabled={props.disabled}
                    valid={props.valid.npsIndex}
                    label={translateCalculator('inputs.pipeDiameter')}
                    placeholder={translateCalculator('inputs.selectDiameter')}
                    property={'npsIndex'}
                    style={styles.inputLeft}
                    selectedIndex={props.data.npsIndex}
                    itemList={npsList}
                    onSelect={selectAction} />
                <SelectDataField
                    disabled={props.disabled || !props.valid.npsIndex || scheduleList.length === 0}
                    label={translateCalculator('inputs.pipeSchedule')}
                    placeholder={translateCalculator('inputs.selectSchedule')}
                    property={'scheduleIndex'}
                    style={styles.inputRight}
                    selectedIndex={props.data.scheduleIndex}
                    itemList={scheduleList}
                    valid={props.valid.scheduleIndex}
                    onSelect={selectAction} />
            </View>
            <View style={styles.inputRow}>
                <InputDataField
                    style={styles.inputLeft}
                    disabled={props.disabled}
                    property={'voltageDrop'}
                    setValue={setValue}
                    setValid={setValid}
                    label={translateCalculator('inputs.voltageDrop')}
                    value={props.data.voltageDrop}
                    valid={props.valid.voltageDrop}
                    unit='mV' />
                <InputDataField
                    style={styles.inputRight}
                    disabled={props.disabled}
                    setValue={setValue}
                    setValid={setValid}
                    property={'distance'}
                    label={translateCalculator('inputs.segmentLength')}
                    value={props.data.distance}
                    valid={props.valid.distance}
                    unit={props.isMetric ? 'm' : 'ft'} />
            </View>
        </>
    )
}

export default CurrentTwoWire

const styles = StyleSheet.create({
    inputRow: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
    },
    selectRow: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
        paddingBottom: 16
    },
    inputLeft: {
        flex: 1,
        paddingRight: 6
    },
    inputRight: {
        flex: 1,
        paddingLeft: 6
    }
})
