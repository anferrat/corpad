import React, { useContext } from 'react'

import ImageViewDefault from 'react-native-image-viewing'
import ImageViewControlBar from './ImageViewControlBar'
import { ImageViewContext } from '../contexts/ImageViewContext'


const ImageView = () => {
    const {
        uriList,
        selectedIndex,
        onImageViewClose,
        onShare,
        onSave,
        goToItem,
        isViewVisible,
        itemType,
        itemName,
        timeCreated,
        onImageIndexChange
    } = useContext(ImageViewContext)

    const footer = React.useMemo(() => <ImageViewControlBar
        onShare={onShare}
        onSave={onSave}
        goToItem={goToItem}
        itemType={itemType}
        itemName={itemName}
        timeCreated={timeCreated}
    />, [onShare, onSave, goToItem, itemType, itemName, timeCreated])
    return (
        <ImageViewDefault
            onImageIndexChange={onImageIndexChange}
            FooterComponent={footer}
            presentationStyle='overFullScreen'
            images={uriList}
            imageIndex={selectedIndex}
            visible={isViewVisible}
            onRequestClose={onImageViewClose} />
    )
}

export default ImageView