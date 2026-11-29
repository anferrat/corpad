import React from 'react'
import { SearchBar } from '../features/survey_search/index'
import { SafeAreaProvider } from 'react-native-safe-area-context'


const SearchModalScreen = ({ navigation }) => {
    const navigateToView = (id, itemType) => navigation.navigate('ViewItem', { itemId: id, itemType: itemType })
    return (
        <SafeAreaProvider>
            <SearchBar
                navigateToView={navigateToView} />
        </SafeAreaProvider>
    )
}

export default SearchModalScreen
