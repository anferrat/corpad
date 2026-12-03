import React, { useCallback } from 'react'
import ImageViewDefault from 'react-native-image-viewing'
import ImageViewControlBar from './ImageViewControlBar'


const ImageView = ({ images, imageView, onImageViewClose, onDeletePhoto, onSharePhoto, onSavePhoto }) => {

    const footer = useCallback(() => <ImageViewControlBar
        onSharePhoto={onSharePhoto}
        onDeletePhoto={onDeletePhoto}
        onSavePhoto={onSavePhoto}
    />, [onSharePhoto, onDeletePhoto, onSavePhoto])

    return (
        <ImageViewDefault
            FooterComponent={footer}
            presentationStyle='overFullScreen'
            images={images}
            imageIndex={imageView.index}
            visible={imageView.visible}
            onRequestClose={onImageViewClose} />
    )
}

export default ImageView