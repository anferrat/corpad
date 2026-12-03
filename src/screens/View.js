import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { globalStyle } from '../styles/styles'
import { CommonActions } from '@react-navigation/native'
import ViewItem from '../features/view'

const ViewItemScreen = ({ navigation, route }) => {
    const { itemId, itemType } = route.params


    useEffect(() => {
        navigation.dispatch(state => { // In case of new test point clears edit screens
            const routes = state.routes.filter(r => r.name !== 'EditItem' && r.name !== 'EditSubitem')
            return CommonActions.reset({
                ...state,
                routes,
                index: routes.length - 1,
            })
        })
    }, [navigation])

    const navigateToEdit = () => navigation.navigate('EditItem', { itemId: itemId, isNew: false, itemType: itemType })

    const navigateToEditSubitem = (subitemId, isNew, subitemType) => navigation.navigate('EditSubitem', { isNew: isNew, itemId: itemId, subitemId: subitemId, subitemType: subitemType })

    const navigateToMap = () => navigation.navigate('PipelineSurvey', { screen: 'Map' })

    const goBack = () => navigation.goBack()

    // when working with map it's better to use go back, when working with lists goTo List. Maybe need to add the way to see where user navigated from (map or list) but in case of new item creates complication, so leave it for now

    return (
        <SafeAreaView style={globalStyle.screen} edges={['left', 'right', 'bottom']}>
            <ViewItem
                itemId={itemId}
                itemType={itemType}
                navigateToEdit={navigateToEdit}
                navigateToEditSubitem={navigateToEditSubitem}
                navigateToMap={navigateToMap}
                goBack={goBack} />
        </SafeAreaView>
    )
}

export default ViewItemScreen
