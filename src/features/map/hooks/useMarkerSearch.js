import { useCallback, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { searchMarker } from '../helpers/functions'
import debounce from 'lodash.debounce'
import { useBottomSheetNavigation } from '../../../hooks/bottom_sheet/useBottomSheetNavigation'
import { activateMarker, resetActiveMarkers } from '../../../store/actions/map'

const useMarkerSearch = () => {
    const { openMenu } = useBottomSheetNavigation()
    const markers = useSelector(state => state.map.markers)
    const dispatch = useDispatch()

    const [search, setSearch] = useState({
        keyword: null,
        modalEnabled: false,
        markersFound: [],
        searching: true
    })

    const { keyword, modalEnabled } = search

    const showModal = useCallback(() => setSearch(state => ({ ...state, modalEnabled: true })), [])

    const hideModal = useCallback(() => setSearch(state => ({ ...state, modalEnabled: false })), [])

    //eslint-disable-next-line react-hooks/exhaustive-deps
    const debounceSearch = useCallback(debounce((keywordInner) => {
        _searchMarkers(keywordInner, markers)
    }, 400), [_searchMarkers, markers])

    const onChangeKeyword = (text) => {
        setSearch(state => ({ ...state, keyword: text, searching: true }))
        debounceSearch(text)
    }

    const _searchMarkers = useCallback(async (keywordInner2, markersInner) => {
        const found = searchMarker(markersInner, keywordInner2)
        setSearch(state => ({ ...state, markersFound: found, searching: false }))
    }, [setSearch])

    useEffect(() => {
        const timer = setTimeout(() => {
            if (modalEnabled)
                _searchMarkers(keyword, markers)
        }, 100)
        return () => {
            clearTimeout(timer)
            if (modalEnabled)
                setSearch(state => ({ ...state, markersFound: [], searching: true }))
        }
        //eslint-disable-next-line react-hooks/exhaustive-deps
    }, [modalEnabled])

    const showOnMap = useCallback((marker) => {
        dispatch(activateMarker(marker))
        hideModal()
    }, [dispatch, hideModal])

    const resetKeyword = useCallback(() => {
        setSearch(state => ({ ...state, keyword: null, searching: true }))
        setTimeout(() => { setSearch(state => ({ ...state, markersFound: markers, searching: false })) }, 50)
        dispatch(resetActiveMarkers())
    }, [markers, setSearch, dispatch])

    return {
        search,
        markerCount: markers.length,
        showModal,
        hideModal,
        openMenu,
        onChangeKeyword,
        showOnMap,
        resetKeyword
    }
}

export default useMarkerSearch