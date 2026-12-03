import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Icon } from '@ui-kitten/components'
import fieldValidation from '../../../helpers/validation'
import InputDataField from './InputDataField'
import SelectDataField from './SelectDataField'
import { primary } from '../../../styles/colors'
import { translateCalculator } from '../../../localization'

export const referenceCellElectrodes = ['Cu/CuSO4(sat)', 'Hg/HgCl2/KCl(sat)', 'Ag/AgCl/sea water', 'Ag/AgCl/KCl(sat)', 'Ag/AgCl/3.5M KCl', 'Ag/AgCl/3M KCl', 'Ag/AgCl/1M KCl', 'Ag/AgCl/0.6M KCl', 'Zn', 'H']
export const referenceCellNames = ['Copper/Copper sulfate', 'Saturated calomel', 'Silver/Silver chloride', 'Silver/Silver chloride', 'Silver/Silver chloride', 'Silver/Silver chloride', 'Silver/Silver chloride', 'Silver/Silver chloride', 'Zinc', 'Standard hydrogen']
const referenceCellNameKeys = ['copperSulfate', 'saturatedCalomel', 'silverChloride', 'silverChloride', 'silverChloride', 'silverChloride', 'silverChloride', 'silverChloride', 'zinc', 'standardHydrogen']
export const referenceCellCodes = ['CSE', 'SCE', 'SSC', 'SSC', 'SSC', 'SSC', 'SSC', 'SSC', 'ZRE', 'SHE']
export const referenceCellValues = [0.316, 0.244, 0.266, 0.199, 0.205, 0.210, 0.235, 0.250, -0.8, 0]

const ReferenceConverter = (props) => {
    const { setData: updateData, setValid: updateValidity } = props

    //const referenceCellTemperatureCoefficients = [0.9, -0.76, -0.33, -0.7, -0.7, -0.67, -0.5, -0.48, +0.871] need to find good data source
    const refCellList = referenceCellElectrodes.map((rc, i) => `${rc} - ${translateCalculator(`referenceCells.${referenceCellNameKeys[i]}`)}`)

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

    const potentialUnit = React.useMemo(() => (
        {
            main: 'mV',
            script: referenceCellCodes[props.data.initialType] ?? '',
            format: 'sub'
        }
    ), [props.data.initialType])

    return (
        <>
            <View style={styles.selectRow}>
                <SelectDataField
                    style={styles.select}
                    disabled={props.disabled}
                    valid={props.valid.initialType}
                    label={translateCalculator('inputs.baseReferenceType')}
                    placeholder={translateCalculator('inputs.selectReferenceType')}
                    property={'initialType'}
                    selectedIndex={props.data.initialType}
                    itemList={refCellList}
                    onSelect={selectAction} />
                <Icon name='arrow-forward-outline' fill={primary} style={styles.icon} />
                <SelectDataField
                    style={styles.select}
                    disabled={props.disabled}
                    valid={props.valid.targetType}
                    label={translateCalculator('inputs.targetReferenceType')}
                    placeholder={translateCalculator('inputs.selectReferenceType')}
                    property={'targetType'}
                    selectedIndex={props.data.targetType}
                    itemList={refCellList}
                    onSelect={selectAction} />
            </View>
            <InputDataField
                disabled={props.disabled}
                property={'potential'}
                setValue={setValue}
                setValid={setValid}
                label={translateCalculator('inputs.basePotentialReading')}
                value={props.data.potential}
                valid={props.valid.potential}
                unit={potentialUnit}
            />
        </>
    )
}

export default ReferenceConverter

const styles = StyleSheet.create({
    selectRow: {
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
        paddingBottom: 16
    },
    select: {
        flex: 1,
    },
    icon: {
        width: 25,
        height: 25,
        marginHorizontal: 6,
        marginTop: 18,
    }
})
