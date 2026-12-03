import React from 'react'
import { StyleSheet, View } from 'react-native'
import ButtonSelector from '../../../components/ButtonSelector'
import { translateCalculator } from '../../../localization'

const ButtonDataSelector = (props) => {
    const { setValue: updateValue } = props
    const setValue = React.useCallback((value) => updateValue('factorSelected', value), [updateValue])
    const buttons = [{ title: translateCalculator('selectors.ratio') }, { title: translateCalculator('selectors.factor') }]
    if (props.disabled)
        return null
    else
        return (
            <View style={styles.mainView}>
                <ButtonSelector
                    buttons={buttons}
                    selectedIndex={props.selectedIndex}
                    setSelected={setValue}
                />
            </View>
        )
}

export default React.memo(ButtonDataSelector)

const styles = StyleSheet.create({
    mainView: {
        paddingVertical: 6
    }
})
