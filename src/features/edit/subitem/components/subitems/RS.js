import React, { useMemo, useCallback } from 'react'
import PotentialsView from '../potentials/PotentialsView'
import { StyleSheet } from 'react-native'
import Select from '../../../../../components/Select'
import NameInput from '../NameInput'
import { PipeDiameters } from '../../../../../constants/global'
import { PipeDiameterLabels } from '../../../../../constants/labels'
import { translateEdit } from '../../../../../localization'

const pipeAccessory = {
    icon: 'PL',
    pack: 'cp'
}

const RSCard = ({ pipelineList, data, itemId, subitemId, update, validate }) => {
    const { pipelineId, name, valid, nps, defaultName } = data
    const pipeDiamteres = useMemo(() => Object.values(PipeDiameters).map(diameter => ({ item: PipeDiameterLabels[diameter], index: diameter })), [])

    const onSelectSize = React.useCallback((index) => update(index, 'nps'), [update])

    const itemList = useMemo(() => pipelineList.map(({ id, name: nameInner }) => ({ item: nameInner, id })), [pipelineList])

    const selectedIndex = useMemo(() => {
        const index = itemList.findIndex(({ id }) => pipelineId === id)
        return ~index ? index : null
    }, [itemList, pipelineId])

    const onSelectPipe = useCallback((index) => {
        update(itemList[index]?.id ?? null, 'pipelineId')
    }, [update, itemList])

    return (
        <>
            <NameInput
                name={name}
                valid={valid.name}
                defaultName={defaultName}
                update={update}
                validate={validate} />
            <PotentialsView
                subitemId={subitemId}
                itemId={itemId} />
            <Select
                style={styles.select}
                placeholderOption={true}
                accessory={pipeAccessory}
                onSelect={onSelectPipe}
                property='pipelineId'
                itemList={itemList}
                selectedIndex={selectedIndex}
                placeholder={translateEdit('pipeline')}
                label={translateEdit('pipeline')} />
            <Select
                placeholderOption={true}
                style={styles.size}
                onSelect={onSelectSize}
                property='nps'
                itemList={pipeDiamteres}
                selectedIndex={nps}
                />
        </>
    )
}

export default React.memo(RSCard)

const styles = StyleSheet.create({
    select: {
        paddingBottom: 12
    },
    size: {
        paddingBottom: 12
    }
})
