import React, { useCallback } from 'react'
import { View, StyleSheet, FlatList } from 'react-native'

import { dimensions } from './size'
import ImageView from './ImageView'
import AddPhotoButton from './AddPhotoButton'
import PhotoListItem from './PhotoListItem'
import useItemPhotos from '../../hooks/useItemPhotos'
import { Text } from '@ui-kitten/components'
import { translateEdit } from '../../../../../localization'

const getItemLayout = (_, index) => {
    const length = dimensions.length + dimensions.separator
    return {
        length: length,
        offset: length * index,
        index
    }
}

const PhotoView = ({ itemId, itemType, imageUris }) => {
    const { onAddPhoto, onDeletePhoto, photoListRef, imageViewVisible, imageViewIndex, closeImageView, limitReached, onPhotoPress } = useItemPhotos({ itemId, itemType, imageUris })
    const renderItem = useCallback(({ item, index }) => (
        <PhotoListItem
            onDelete={onDeletePhoto}
            onPress={onPhotoPress}
            index={index}
            uri={item} />
    ), [onDeletePhoto, onPhotoPress])

    const footerComponent = () => <AddPhotoButton
        onPress={onAddPhoto}
        limitReached={limitReached} />

    return (
        <View style={styles.mainView}>
            <Text
                appearance='hint'
                category='label'>{translateEdit('imagesCount', { count: imageUris.length })}</Text>
            <FlatList
                ListFooterComponent={footerComponent}
                ref={photoListRef}
                getItemLayout={getItemLayout}
                style={styles.flatList}
                renderItem={renderItem}
                data={imageUris}
                contentContainerStyle={styles.container}
                showsHorizontalScrollIndicator={false}
                horizontal={true} />
            <ImageView
                imageUris={imageUris}
                visible={imageViewVisible}
                imageIndex={imageViewIndex}
                onRequestClose={closeImageView}
                onDeletePhoto={onDeletePhoto} />
        </View>
    )
}

export default PhotoView

const styles = StyleSheet.create({
    mainView: {
        paddingBottom: 12
    },
    container: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12
    },
    flatList: {
        marginHorizontal: -12
    }
})
