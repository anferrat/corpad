import React, { useState } from 'react'
import { Modal, StyleSheet } from 'react-native'
import { Button } from '@ui-kitten/components'
import { errorHandler, warningHandler } from '../../helpers/error_handler'
import { basic200, primary } from '../../styles/colors'
import FlatList from './components/FlatList'
import HistoryListItem from './components/HistoryListItem'
import { getFormattedDate } from '../../helpers/functions'
import EmptyListComponent from '../../components/EmptyListComponent'
import LoadingView from '../../components/LoadingView'
import { getCalculatorListByType } from '../../app/controllers/CalculatorController'
import { CalculatorTypeIconPacks, CalculatorTypeIcons } from '../../constants/icons'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import BottomButton from '../../components/BottomButton'
import Header from '../../components/Header'
import { translate } from '../../localization'
import { calculatorTypeKey, translateCalculator } from '../../localization'


const HistoryModal = (props) => {
    const [visible, setVisible] = useState(false)
    const [historyList, setHistoryList] = useState([])
    const [loading, setLoading] = useState(true)
    const { onDeleteHandler, loadHandler, onDeleteAllHandler, resetCalculator } = props
    const displayModal = React.useCallback(async () => {
        setVisible(true)
        const {
            response,
            status
        } = await getCalculatorListByType({
            calculatorType: props.calculatorType
        })
        if (status === 200) {
            setHistoryList(response.map(({ id, name, type, data, latitude, longitude, timeCreated }) => ({
                id, name, calculatorType: type, latitude, longitude, timeCreated, data
            })))
            setLoading(false)
        }
        else {
            errorHandler(status)
        }
    }, [setLoading, setHistoryList, setVisible, props.calculatorType])

    const hideModal = React.useCallback(() => {
        setVisible(false)
        setLoading(true)
    }, [setVisible, setLoading])

    const loadCalculatorHandler = React.useCallback(async (data, id, timeCreated) => {
        setLoading(true)
        setTimeout(() => { loadHandler(data, id, timeCreated) }, 20)
        setVisible(false)
    }, [loadHandler, setLoading, setVisible])

    const renderItem = React.useCallback(({ item, index }) => {
        return (
            <HistoryListItem
                active={props.activeCalculatorId === item.id}
                onPress={loadCalculatorHandler.bind(this, item.data, item.id, item.timeCreated)}
                onDeleteHandler={deleteHistoryItem.bind(this, item.id)}
                icon={CalculatorTypeIcons[props.calculatorType]}
                pack={CalculatorTypeIconPacks[props.calculatorType]}
                title={`${translateCalculator(`titles.${calculatorTypeKey(props.calculatorType)}`)} (${item.name})`}
                subtitle={getFormattedDate(item.timeCreated)}
            />
        )
    }, [loadCalculatorHandler, props.activeCalculatorId, deleteHistoryItem, props.calculatorType])

    const deleteHistoryItem = React.useCallback((id) => {
        setHistoryList(old => old.filter(item => item.id !== id))
        onDeleteHandler(id)
    }, [setHistoryList, onDeleteHandler])

    const deleteAllHandler = React.useCallback(async () => {
        const confirm = await warningHandler(47, translate('actions.deleteAll'), translate('actions.cancel'))
        if (confirm) {
            setLoading(true)
            const deleteConfirm = await onDeleteAllHandler()
            if (deleteConfirm) {
                setVisible(false)
                resetCalculator()
            }
            else {
                errorHandler(648)
                setLoading(false)
            }
        }
    }, [setLoading, resetCalculator, onDeleteAllHandler, setVisible])

    return (
        <>
            <Button appearance='ghost' onPress={displayModal} style={styles.button}>{translate('calculator.history')}</Button>
            <Modal
                animationType="slide"
                visible={visible}
                onRequestClose={hideModal}>
                <SafeAreaProvider>
                    <Header
                        onBackPress={hideModal}
                        title={translate('calculator.savedCalculations')} />
                    <LoadingView loading={loading}>
                        <FlatList
                            ListEmptyComponent={<EmptyListComponent title={translate('calculator.noCalculations')} description={translateCalculator('common.noCalculationsDescription')} icon='list-outline' />}
                            style={styles.flatList}
                            contentContainerStyle={styles.container}
                            data={historyList}
                            renderItem={renderItem}
                            keyExtractor={item => item.id}
                        />
                    </LoadingView>
                    {historyList.length > 0 ?
                        <BottomButton
                            icon='trash'
                            status='danger'
                            title={translate('calculator.deleteAll')}
                            onPress={deleteAllHandler}
                            disabled={loading}
                        /> : null
                    }
                </SafeAreaProvider>
            </Modal>
        </>
    )
}

export default HistoryModal

const styles = StyleSheet.create({
    topBar: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    topBarBackground: {
        backgroundColor: primary,
        paddingTop: 0,
        paddingBottom: 0,
        height: 60
    },
    title: {
        paddingLeft: 24,
        paddingBottom: 5,
    },
    fullView: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: basic200
    },
    flatList: {
        flex: 1,
        backgroundColor: basic200,
        paddingTop: 6
    },
    button: {
        marginTop: 6,
        marginBottom: 6
    },
    container: {
        paddingBottom: 72
    },
})
