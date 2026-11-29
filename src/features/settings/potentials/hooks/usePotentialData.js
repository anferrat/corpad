import { useNavigation } from "@react-navigation/native"
import { useCallback, useRef, useEffect, useState } from "react"
import { createPotentialType, deletePotentialType, getPotentialSettingData, updateAutoCreate, updatePotentialUnit } from "../../../../app/controllers/survey/other/PotentialSettingController"
import { errorHandler, warningHandler } from "../../../../helpers/error_handler"
import useModal from "../../../../hooks/useModal"
import fieldValidation from '../../../../helpers/validation'
import { translateSettings } from '../../../../localization'

const initPotentialName = {
    value: null,
    valid: true
}

const usePotentialData = () => {
    const { showModal, hideModal, visible } = useModal()
    const [unit, setUnit] = useState(null)
    const [loading, setLoading] = useState(true)
    const [autoCreate, setAutoCreate] = useState(false)
    const [potentialName, setPotentialName] = useState(initPotentialName)
    const [potentialTypes, setPotentialTypes] = useState({
        standard: [],
        custom: []
    })
    const navigation = useNavigation()
    const componentMounted = useRef(true)

    useEffect(() => {
        componentMounted.current = true
        getPotentialSettingData(er => errorHandler(er, navigation.goBack), ({ autoCreate: autoCreateInner, unit: unitInner, potentialTypes: potentialTypesInner }) => {
            setUnit(unitInner)
            setAutoCreate(autoCreateInner)
            setPotentialTypes(potentialTypesInner)
            setLoading(false)
        })
        return () => {
            componentMounted.current = false
        }
    }, [navigation.goBack])

    const updateUnit = useCallback(async (newUnit) => {
        setUnit(newUnit)
        const { status } = await updatePotentialUnit({ unit: newUnit }, er => errorHandler(er))
        if (status !== 200 && componentMounted.current)
            setUnit(unit)
    }, [unit])

    const toggleAutoCreate = useCallback(async (autoCreateInner2) => {
        setAutoCreate(autoCreateInner2)
        const { status } = await updateAutoCreate({ autoCreate: autoCreateInner2 }, er => errorHandler(er))
        if (status !== 200 && componentMounted.current)
            setAutoCreate(!autoCreateInner2)
    }, [])

    const addPotential = useCallback(async () => {
        const { valid, value } = fieldValidation(potentialName.value, 'potentialName')
        if (valid) {
            hideModal()
            const { response, status } = await createPotentialType({ name: value }, er => errorHandler(er))
            if (componentMounted.current) {
                setPotentialName(initPotentialName)
                if (status === 200)
                    setPotentialTypes(state => ({
                        ...state,
                        custom: state.custom.concat(response)
                    }))
            }
        }
        else {
            setPotentialName({ value, valid })
            errorHandler(506)
        }
    }, [potentialName.value, hideModal])

    const onChangeName = useCallback((text) => {
        setPotentialName({
            valid: true,
            value: text
        })
    }, [])

    const dismissModal = useCallback(() => {
        hideModal()
        setPotentialName(initPotentialName)
    }, [hideModal])

    const deletePotential = useCallback(async (id) => {
        const confirm = await warningHandler(21, translateSettings('delete'), translateSettings('cancel'))
        if (confirm) {
            const { status } = await deletePotentialType({ id: id }, er => errorHandler(er))
            if (status === 200 && componentMounted.current)
                setPotentialTypes(state => ({
                    ...state,
                    custom: state.custom.filter(potentialType => id !== potentialType.id)
                }))
        }
    }, [])


    return {
        unit,
        autoCreate,
        potentialTypes,
        visible,
        loading,
        name: potentialName.value,
        nameValid: potentialName.valid,
        updateUnit,
        toggleAutoCreate,
        showModal,
        dismissModal,
        addPotential,
        deletePotential,
        onChangeName
    }
}

export default usePotentialData
