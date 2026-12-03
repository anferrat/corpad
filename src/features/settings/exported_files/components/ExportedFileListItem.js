import React, { useRef } from "react"
import useModal from "../../../../hooks/useModal"
import { StyleSheet, View, Animated, Platform } from "react-native"
import { Text, Icon } from "@ui-kitten/components"
import { basic } from "../../../../styles/colors"
import { androidRipple, globalStyle } from '../../../../styles/styles'
import FileListItemMenu from "./FileListItemMenu"
import { getFormattedDate } from "../../../../helpers/functions"
import { getFileSize } from "../helpers/functions"
import FileListItemMenuItem from "./FileListItemMenuItem"
import Pressable from "../../../../components/Pressable"
import { FileMimeTypes } from "../../../../constants/global"
import { FileMimeTypeLabels } from "../../../../constants/labels"
import { translateSettings } from '../../../../localization'

const fileIcons = {
    [FileMimeTypes.CSV]: {
        icon: 'file-text-outline',
        pack: null,
    },
    [FileMimeTypes.KML]: {
        icon: 'kml-file',
        pack: 'cp'
    },
    [FileMimeTypes.ZIP]: {
        icon: 'archive-outline',
    },
    [FileMimeTypes.IMAGE]: {
        icon: 'image-outline'
    }
}

const ExportedFileListItem = ({ deleteFile, removeFileFromList, saveToDownloads, shareFileHandler, openInHandler, path, name, type, size, timeModified, navigateToSpreadsheet }) => {
    const isCsv = type === FileMimeTypes.CSV
    const isAndroid = Platform.OS === 'android'
    const scale = useRef(new Animated.Value(1))
    const { hideModal, showModal, visible } = useModal()

    const { unit, value } = React.useMemo(() => getFileSize(size), [size])

    const handleDelete = React.useCallback(async () => {
        hideModal()
        const success = await deleteFile(name, path)
        if (success) {
            Animated.timing(scale.current, {
                toValue: 0,
                duration: 400,
                useNativeDriver: false
            }).start(() => removeFileFromList(path))
        }
    }, [path, name, hideModal, deleteFile, removeFileFromList])

    const handleSaveToDownloads = React.useCallback(async () => {
        await saveToDownloads(path)
        hideModal()
    }, [path, hideModal, saveToDownloads])

    const handleShareFile = React.useCallback(async () => {
        await shareFileHandler(path, type)
        hideModal()
    }, [path, type, hideModal, shareFileHandler])

    const handleOpenIn = React.useCallback(async () => {
        await openInHandler(path, type)
        hideModal()
    }, [path, type, hideModal, openInHandler])

    const handlePreview = React.useCallback(() => {
        if (type === 'text/csv')
            navigateToSpreadsheet(path, name)
        hideModal()
    }, [path, type, name, navigateToSpreadsheet, hideModal])

    return (
        <Animated.View style={{
            height: scale.current.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 86],
            }),
            transform: [{ scale: scale.current }]
        }}>
            <Pressable
                style={styles.mainView}
                onPress={isCsv ? handlePreview : handleShareFile}
                android_ripple={androidRipple}>
                <View
                    style={styles.topView}>
                    <Icon
                        name={fileIcons[type].icon}
                        pack={fileIcons[type].pack}
                        style={styles.fileIcon}
                        fill={basic} />
                    <View
                        style={styles.titleView}>
                        <Text
                            category="p1"
                            numberOfLines={1}
                            ellipsizeMode={'middle'}>
                            {name}</Text>
                        <Text
                            numberOfLines={1}
                            category="c1"
                            appearance="hint">
                            {FileMimeTypeLabels[type]} file, {value} {unit}, {getFormattedDate(timeModified)}</Text>
                    </View>
                    <FileListItemMenu
                        showMenu={showModal}
                        hideMenu={hideModal}
                        visible={visible}>
                        {isCsv ?
                            <FileListItemMenuItem
                                title={translateSettings('preview')}
                                icon={'eye-outline'}
                                onPress={handlePreview} /> : null}
                        <FileListItemMenuItem
                            title={translateSettings('share')}
                            icon={isAndroid ? 'share-outline' : 'share-ios'}
                            pack={isAndroid ? null : 'cp'}
                            onPress={handleShareFile} />
                        {isAndroid ? <FileListItemMenuItem
                            title={translateSettings('openIn')}
                            icon={'external-link-outline'}
                            onPress={handleOpenIn} /> : null}
                        {isAndroid ? <FileListItemMenuItem
                            title={translateSettings('saveToDownloads')}
                            icon={'download-outline'}
                            onPress={handleSaveToDownloads} /> : null}
                        <FileListItemMenuItem
                            status='danger'
                            title={translateSettings('delete')}
                            icon={'trash-outline'}
                            onPress={handleDelete} />
                    </FileListItemMenu>
                </View>
            </Pressable>
        </Animated.View>
    )
}

export default ExportedFileListItem

const styles = StyleSheet.create({
    mainView: {
        ...globalStyle.card,
        marginVertical: 0
    },
    plusIcon: {
        height: 23,
        width: 23,
        marginRight: 25,
    },
    topView: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
    },
    titleView: {
        flex: 1,
    },
    fileIcon: {
        width: 30,
        height: 30,
        marginRight: 12
    }
})
