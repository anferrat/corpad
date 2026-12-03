import React from 'react'
import { Button } from '@ui-kitten/components'
import { StyleSheet } from 'react-native'
import WennerLayer from './WennerLayer'
import { plus } from '../../../components/Icons'
import fieldValidation from '../../../helpers/validation'
import { translateCalculator } from '../../../localization'

const WennerCalculator = (props) => {
    const { setData: updateData, setValid: updateValidity, data } = props
    const MAX_NUMBER_OF_LAYERS = 5
    const addLayerHandler = React.useCallback(() => {
        if (data.layers.length < MAX_NUMBER_OF_LAYERS) {
            updateData(old => ({ ...old, calculator: { ...old.calculator, given: { layers: old.calculator.given.layers.concat({ spacing: null, resistance: null }) } } }))
            updateValidity(old => ({ layers: old.layers.concat({ spacing: true, resistance: true }) }))
        }
    }, [data.layers.length, updateData, updateValidity])

    const removeLayerHandler = React.useCallback((index) => {
        if (index !== 0) {
            updateData(old => ({ ...old, calculator: { ...old.calculator, given: { layers: old.calculator.given.layers.filter((_, l) => l !== index) } } }))
            updateValidity(old => ({ layers: old.layers.filter((_, l) => l !== index) }))
        }
    }, [updateData, updateValidity])

    const setValue = React.useCallback((index, property, value) => {
        updateData(old => ({
            ...old, calculator: {
                ...old.calculator,
                given: {
                    layers: Object.assign([], old.calculator.given.layers, {
                        [index]: {
                            ...old.calculator.given.layers[index],
                            [property]: value,
                        }
                    })
                }
            }
        }))
    }, [updateData])

    const setValid = React.useCallback((index, property, value) => {
        const validation = fieldValidation(value, property)
        updateValidity(old => ({
            layers: Object.assign([], old.layers, {
                [index]: {
                    ...old.layers[index],
                    [property]: validation.valid,
                }
            })
        }))
        if (validation.valid)
            setValue(index, property, validation.value)
    }, [updateValidity, setValue])

    return (
        <>
            <WennerLayer
                index={0}
                disabled={props.disabled}
                isMetric={props.isMetric}
                setValue={setValue}
                setValid={setValid}
                data={props.data.layers}
                valid={props.valid.layers}
                removeLayerHandler={removeLayerHandler} />
            <WennerLayer
                index={1}
                disabled={props.disabled}
                isMetric={props.isMetric}
                setValue={setValue}
                setValid={setValid}
                data={props.data.layers}
                valid={props.valid.layers}
                removeLayerHandler={removeLayerHandler} />
            <WennerLayer
                index={2}
                disabled={props.disabled}
                isMetric={props.isMetric}
                setValue={setValue}
                setValid={setValid}
                data={props.data.layers}
                valid={props.valid.layers}
                removeLayerHandler={removeLayerHandler} />
            <WennerLayer
                index={3}
                disabled={props.disabled}
                isMetric={props.isMetric}
                setValue={setValue}
                setValid={setValid}
                data={props.data.layers}
                valid={props.valid.layers}
                removeLayerHandler={removeLayerHandler} />
            <WennerLayer
                index={4}
                disabled={props.disabled}
                isMetric={props.isMetric}
                setValue={setValue}
                setValid={setValid}
                data={props.data.layers}
                valid={props.valid.layers}
                removeLayerHandler={removeLayerHandler} />
            {!props.disabled ?
                <Button appearance='ghost' style={styles.button} onPress={addLayerHandler} accessoryLeft={plus} disabled={(props.data.layers.length >= MAX_NUMBER_OF_LAYERS)}>{translateCalculator('info.addLayer', {count: props.data.layers.length, max: MAX_NUMBER_OF_LAYERS})}</Button>
                : null}
        </>)
}

export default React.memo(WennerCalculator)


const styles = StyleSheet.create({
    button: {
        margin: -12,
        height: 60,
        marginTop: 0
    }
})
