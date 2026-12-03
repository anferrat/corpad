import { useState, useCallback, useEffect, useRef } from 'react'
import fieldValidation from '../../../helpers/validation'
import { useDispatch, useSelector } from 'react-redux'
import { createSurvey, getSurveyFileList } from '../../../app/controllers/survey/SurveyFileController'
import { hideLoader, setSessionModalVisible, setSurveySettings, updateLoader } from '../../../store/actions/settings'
import { errorHandler } from '../../../helpers/error_handler'
import { isProStatus } from '../../../helpers/functions'
import { translateCreateSurvey } from '../../../localization'

const useCreateSurvey = (withImport, navigateToImport) => {
    const [name, setName] = useState({
        name: null,
        valid: true
    })
    const [isCloud, setIsCloud] = useState(false)
    const [isBlank, setIsBlank] = useState(true)
    const [includeAssets, setIncludeAssets] = useState(true)
    const [selectedSurveyIndex, setSelectedSurveyIndex] = useState(null)
    const [surveyList, setSurveyList] = useState([])
    const [surveyListLoading, setSurveyListLoading] = useState(true)
    const [creating, setCreating] = useState(false)
    const [visible, setVisible] = useState(false)
    const isSigned = useSelector(state => state.settings.session.isSigned)
    const subscriptionStatus = useSelector(state => state.settings.subscription.status)
    const isPro = isProStatus(subscriptionStatus)
    const dispatch = useDispatch()
    const componentMounted = useRef(true)
    const creatingRef = useRef(false)
    const optionsAvailable = !withImport
    const assetOptionAvailable = isPro

    useEffect(() => {
        const loadData = async () => {
            const { status, response } = await getSurveyFileList({ isCloud: false })
            if (status === 200)
                if (componentMounted.current) {
                    const { earlier, today } = response
                    setSurveyList([...earlier.map(({ name: nameInner, path }) => ({ item: nameInner, path })), ...today.map(({ name: nameInner2, path }) => ({ item: nameInner2, path }))])
                    setSurveyListLoading(false)
                }
        }
        loadData()
        return () => {
            componentMounted.current = false
        }
    }, [])

    const onChangeName = useCallback((value) => { setName(state => ({ ...state, name: value })) }, [])

    const onEndEditingName = useCallback(() => {
        //use name instad of surveyName here, as null values are ok, since we replace null with default value in handler
        const validatiion = fieldValidation(name.name, 'name')
        setName({
            name: validatiion.value,
            valid: validatiion.valid
        })
    }, [name.name])

    const setDeviceBased = useCallback(() => setIsCloud(false), [])

    const setCloudBased = useCallback(() => {
        if (isSigned)
            setIsCloud(true)
        else
            dispatch(setSessionModalVisible(true))
    }, [dispatch, isSigned])

    const toggleTemplateSetting = useCallback((index) => setIsBlank(!index), [])

    const toggleView = () => setVisible(state => !state)

    const createSurveyHandler = useCallback(async () => {
        if (creatingRef.current)
            return

        const { valid, value } = fieldValidation(name.name, 'name')
        if (valid) {
            creatingRef.current = true
            try {
                if (componentMounted.current)
                    setCreating(true)
                const nameInner3 = value === null ? 'New survey' : value
                dispatch(updateLoader(translateCreateSurvey('creatingSurvey'), translateCreateSurvey('nameLabel', { name: nameInner3 })))
                const path = surveyList[selectedSurveyIndex] ? surveyList[selectedSurveyIndex].path : null
                await createSurvey(
                    { isBlank, isCloud, path, name: nameInner3, includeAssets: includeAssets && isPro },
                    (er) => errorHandler(er),
                    ({ name: nameInner4, fileName, isCloud: isCloudInner, syncTime, uid }) => {
                        dispatch(setSurveySettings(nameInner4, fileName, syncTime, isCloudInner, true, uid))
                        if (withImport)
                            navigateToImport()
                    })
            }
            finally {
                creatingRef.current = false
                if (componentMounted.current)
                    setCreating(false)
                dispatch(hideLoader())
            }
        }
        else {
            errorHandler(506)
            setName({
                name: value,
                valid: valid
            })
        }
    }, [dispatch, includeAssets, isBlank, isCloud, isPro, name.name, navigateToImport, selectedSurveyIndex, surveyList, withImport])

    return {
        name: name.name,
        nameValid: name.valid,
        isCloud,
        isBlank,
        selectedSurveyIndex,
        surveyList,
        creating,
        isSigned,
        surveyListLoading,
        visible,
        includeAssets: includeAssets && isPro,
        optionsAvailable,
        assetOptionAvailable,
        setIncludeAssets,
        onChangeName,
        onEndEditingName,
        setDeviceBased,
        setCloudBased,
        toggleTemplateSetting,
        setSelectedSurveyIndex,
        createSurveyHandler,
        toggleView
    }
}

export default useCreateSurvey
