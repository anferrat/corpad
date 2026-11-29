import { useCallback, useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setExportModal } from "../../../../store/actions/settings"
import { openFileIn, shareFile } from "../../../../app/controllers/survey/other/ExportedFileController"
import { blockUrlResolver, unblockUrlResolver } from "../../../../app/controllers/AppController"

const useExportModal = ({ navigationRef }) => {
    const { visible, fileUrl, mimeType } = useSelector(state => state.settings.exportModal)
    const [loading, setLoading] = useState(false)
    const fileName = fileUrl ? fileUrl.substring(fileUrl.lastIndexOf('/') + 1, fileUrl.length) : ''
    const dispatch = useDispatch()

    useEffect(() => {
        if (visible)
            blockUrlResolver()
        return () => {
            if (visible)
                unblockUrlResolver()
        }
    }, [visible])

    const hideModal = useCallback(() => {
        dispatch(setExportModal(false, null, null))
    }, [dispatch])

    const navigateToExportedFiles = useCallback(() => {
        dispatch(setExportModal(false, null, null))
        navigationRef.navigate('SettingDetails', { setting: 'exportedFiles' })
    }, [navigationRef, dispatch])

    const openInHandler = async () => {
        if (!loading) {
            setLoading(true)
            await openFileIn({ url: fileUrl, mimeType: mimeType })
            hideModal()
            setLoading(false)
        }
    }

    const shareHandler = async () => {
        if (!loading) {
            setLoading(true)
            await shareFile({ url: fileUrl, mimeType: mimeType })
            hideModal()
            setLoading(false)
        }
    }

    return {
        hideModal,
        navigateToExportedFiles,
        openInHandler,
        shareHandler,
        fileName,
        visible,
        loading
    }

}

export default useExportModal