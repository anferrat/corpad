import React from 'react'
import { translateNavigation } from '../../../localization'
import { BottomNavigation, BottomNavigationTab, Icon } from "@ui-kitten/components"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const MainMenuBottomTabs = (props) => {
    const { state, navigation, openBasicMenu } = props
    const insets = useSafeAreaInsets()

    const onSelect = (i) => {
        if (i !== 2) {
            //Reversing index - in order to keep device screen first in the menu, while it's second in stack. Order in stack has to stay the same.
            const index = i === 0 ? 1 : 0
            const isFocused = state.index === index
            const routeName = state.routes[index].name
            const routeKey = state.routes[index].key
            const event = navigation.emit({
                type: 'tabPress',
                target: routeKey,
                canPreventDefault: true,
            })
            if (!isFocused && !event.defaultPrevented) {
                navigation.navigate({ name: routeName, merge: true })
            }
        }
        else {
            openBasicMenu()
        }
    }

    const deviceIcon = (propsInner) => <Icon {...propsInner} name='smartphone' />

    const cloudIcon = (propsInner2) => <Icon {...propsInner2} name='cloud' pack='cp' />

    const moreIcon = (propsInner3) => <Icon {...propsInner3} name='more-horizontal-outline' />


    return (
        <BottomNavigation
            style={{ paddingBottom: insets.bottom }}
            onSelect={onSelect}
            selectedIndex={state.index === 1 ? 0 : 1}>
            <BottomNavigationTab title={translateNavigation('device')} icon={deviceIcon} />
            <BottomNavigationTab title={translateNavigation('cloud')} icon={cloudIcon} />
            <BottomNavigationTab title={translateNavigation('more')} icon={moreIcon} />
        </BottomNavigation>
    )
}

export default MainMenuBottomTabs
