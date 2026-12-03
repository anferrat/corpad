import React, { useContext } from 'react'
import { StyleSheet } from 'react-native'
import Select from '../../../../components/Select'
import { ImportData } from '../ImportDataProvider'
import { useDispatch, useSelector } from 'react-redux'
import { getSubitemProperty } from '../helpers/functions'
import { setImportSubitemSetting } from '../../../../store/actions/importData'
import { translateImport } from '../../../../localization'

const pipeIcon = {
    icon: 'PL',
    pack: 'cp'
}

const PipelineSelect = () => {
    const importData = useContext(ImportData)
    const selectedIndex = useSelector(state => getSubitemProperty(state, importData.subitemIndex, 'pipelineIndex'))
    const pipelineList = React.useMemo(() => importData.extraData.pipelineList.map(pipeline => pipeline.name), [importData.extraData.pipelineList])
    const dispatch = useDispatch()

    const onSelect = (selectedIndexInner) => {
        dispatch(setImportSubitemSetting('pipelineIndex', importData.subitemIndex, selectedIndexInner))
    }

    return (
        <Select
            placeholderOption={true}
            label={translateImport('item.pipeline')}
            placeholder={translateImport('item.selectPipeline')}
            style={styles.select}
            itemList={pipelineList}
            selectedIndex={selectedIndex}
            onSelect={onSelect}
            accessory={pipeIcon}
        />
    )
}

export default PipelineSelect

const styles = StyleSheet.create({
    select: {
        paddingBottom: 12
    }
})
