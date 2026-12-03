import React, { useState, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import Select from './components/Select'
import MultiSelect from '../../../components/MultiSelect'
import { Icon } from '@ui-kitten/components'
import { basic, primary } from '../../../styles/colors'
import { getFieldIndexes, getPropertyIndexes } from './helpers/functions'
import { fieldProperties } from '../../../constants/fieldProperties'
import { errorHandler } from '../../../helpers/error_handler'
import IconButton from '../../../components/IconButton'
import MapperStatusHint from './components/MapperStatusHint'
import { translateImport } from '../../../localization'



const AddMapComponent = (props) => {
    const {
        fieldValues: sourceFieldValues,
        attributeMap,
        itemList,
        property,
        fieldIndex,
        addAttribute: onAddAttribute
    } = props
    const [selectedIndex, setSelectedIndex] = useState(null)

    //selectedMap contains IndexPath just for the test, it doesn't seem to improve perfomance
    const [selectedMap, setSelectedMap] = useState([])
    const [valid, setValid] = useState([true, true])
    const fieldValues = React.useMemo(() => getFieldIndexes(sourceFieldValues, attributeMap), [sourceFieldValues, attributeMap])
    const fieldValuesDisplay = React.useMemo(() => fieldValues.map(v => v.item === "" ? { ...v, item: translateImport('parameters.empty') } : v), [fieldValues])
    const propertyList = React.useMemo(() => getPropertyIndexes(itemList, attributeMap), [itemList, attributeMap])
    const accessoryList = React.useMemo(() => {
        if (fieldProperties[property].accessoryList)
            return propertyList.map(p => fieldProperties[property].accessoryList[p.index])
        else return null
    }, [propertyList, property])

    const fieldValuesEmpty = fieldValues.length === 0
    const propertyListEmpty = propertyList.length === 0
    const fieldIndexNull = fieldIndex === null
    const addAttribute = React.useCallback((selectedIndexInner, selectedMapInner) => {
        if (propertyList.length === 0)
            errorHandler(511)
        else
            if (selectedIndexInner === null || selectedMapInner.length === 0) {
                errorHandler(510)
                setValid([selectedIndexInner !== null, selectedMapInner.length !== 0])
            }
            else {
                onAddAttribute(propertyList[selectedIndexInner]?.index, selectedMapInner.map(i => fieldValues[i].index), selectedMapInner.map(i => fieldValues[i].item))
                setSelectedMap([])
                setSelectedIndex(null)
            }
    }, [propertyList, fieldValues, onAddAttribute])

    const handleAddAttribute = React.useCallback(() => {
        addAttribute(selectedIndex, selectedMap)
    }, [addAttribute, selectedIndex, selectedMap])

    const setSelectedIndexhandler = React.useCallback((index) => {
        setSelectedIndex(index)
        setValid(old => [index !== null, old[1]])
    }, [])

    const setSelectedMapHandler = React.useCallback((indexMap) => {
        setSelectedMap(indexMap)
        setValid(old => [old[0], indexMap.length !== 0])
    }, [])

    useEffect(() => {
        setSelectedMap([])
        setSelectedIndex(null)
        setValid([true, true])
    }, [attributeMap])

    return (
        <View style={styles.mainView}>
            <View style={styles.selectView}>
                <Select
                    valid={valid[0]}
                    disabled={fieldValuesEmpty || propertyListEmpty}
                    label={translateImport('parameters.propertyValue')}
                    placeholderOption={true}
                    placeholder={fieldProperties[property].placeholder}
                    accessoryList={accessoryList}
                    onSelect={setSelectedIndexhandler}
                    style={styles.select}
                    itemList={propertyList}
                    selectedIndex={selectedIndex} />
                <Icon name='arrow-back-outline'
                    fill={basic}
                    style={styles.icon} />
                <MultiSelect
                    valid={valid[1]}
                    disabled={fieldValuesEmpty || propertyListEmpty}
                    label={translateImport('parameters.valuesFromSpreadsheet')}
                    placeholder={translateImport('parameters.selectValues')}
                    style={styles.select}
                    itemList={fieldValuesDisplay}
                    selectedItems={selectedMap}
                    onSelect={setSelectedMapHandler} />
                <View style={styles.add}>
                    <IconButton
                        color={fieldValuesEmpty || propertyListEmpty ? basic : primary}
                        disabled={fieldValuesEmpty || propertyListEmpty}
                        iconName={'arrow-circle-right'}
                        onPress={handleAddAttribute} />
                </View>
            </View>
            <MapperStatusHint
                fieldValuesEmpty={fieldValuesEmpty}
                propertyListEmpty={propertyListEmpty}
                fieldIndexNull={fieldIndexNull} />
        </View>

    )
}

export default React.memo(AddMapComponent)

const styles = StyleSheet.create({
    mainView: {
        paddingBottom: 12
    },
    icon: {
        width: 25,
        height: 25,
        marginHorizontal: 12,
        marginTop: 20,
    },
    selectView: {
        flexDirection: 'row',
        flex: 1,
        paddingBottom: 12,
        alignItems: 'center'
    },
    select: {
        flex: 1
    },
    add: {
        marginTop: 20,
        marginLeft: 6,
        borderRadius: 35
    }
})
