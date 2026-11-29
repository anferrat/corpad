import React from 'react'
import { View, StyleSheet } from 'react-native'
import { Text } from '@ui-kitten/components'

import { translateMap } from '../../../../localization'

const EmptyList = ({ searching }) => {
    if (!searching)
        return (
            <View
                style={styles.main}>
                <Text category='p1' style={styles.mainText}>{translateMap('noResults')}</Text>
                <Text category='s2' style={styles.text}>{translateMap('searchHint')}</Text>
            </View>
        )
    else
        return <View style={styles.searching}>
            <Text category='s2' appearance='hint' style={styles.text}>{translateMap('searching')}</Text>
        </View>
}

export default React.memo(EmptyList)

const styles = StyleSheet.create({
    main: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12
    },
    text: {
        textAlign: 'center',
    },
    mainText: {
        paddingBottom: 12,
        fontWeight: 'bold'
    },
    searching: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center'
    }
})
