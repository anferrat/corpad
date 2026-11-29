import React from 'react'
import { View } from 'react-native'
import { globalStyle } from '../../styles/styles'
import { ImportParameters } from '../../features/import/parameters'


const ImportParametersScreen = ({ route, navigation }) => {
    const { property, subitemIndex, potentialIndex } = route.params
    return (
        <View style={globalStyle.screen}>
            <ImportParameters
                property={property}
                subitemIndex={subitemIndex}
                potentialIndex={potentialIndex}
                goBack={navigation.goBack} />
        </View>
    )
}

export default ImportParametersScreen
