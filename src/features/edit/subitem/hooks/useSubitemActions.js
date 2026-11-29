import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { addAnodeBedAnode, addSoilResistivityLayer, deleteAnodeBedAnode, deleteSoilResistivityLayer, updateFactor, updateRatio, updateShorted, updateSubitemProperty, updateSubitemSubProperty, updateVoltageDrop, validateCoupon, validateSubitemProperty, validateSubitemSubProperty, updateSpacingUnit, setAnodeWireProperties } from '../../../../store/actions/subitem'

const useSubitemActions = () => {
    const dispatch = useDispatch()

    const update = useCallback((value, property) => {
        dispatch(updateSubitemProperty(value, property))
    }, [dispatch])

    const validate = useCallback((property) => {
        dispatch(validateSubitemProperty(property))
    }, [dispatch])

    const updateShortedHandler = useCallback((value) => {
        dispatch(updateShorted(value))
    }, [dispatch])

    const validateRatioHandler = useCallback((property) => {
        dispatch(updateRatio(property))
    }, [dispatch])

    const updateRatioHandler = useCallback((value, property) => {
        dispatch(updateRatio(property, value))
    }, [dispatch])

    const updateFactorHandler = useCallback((value) => {
        dispatch(updateFactor(value))
    }, [dispatch])

    const validateFactorHandler = useCallback(() => {
        dispatch(updateFactor())
    }, [dispatch])

    const validateVoltageDropHandler = useCallback(() => {
        dispatch(updateVoltageDrop())
    }, [dispatch])

    const validateCouponHandler = useCallback((property) => {
        dispatch(validateCoupon(property))
    }, [dispatch])

    const addSoilResistivityLayerHandler = useCallback(() => {
        dispatch(addSoilResistivityLayer())
    }, [dispatch])

    const deleteSoilResistivityLayerHandler = useCallback((index) => {
        dispatch(deleteSoilResistivityLayer(index))
    }, [dispatch])

    const addAnodeBedAnodeHandler = useCallback(() => {
        dispatch(addAnodeBedAnode())
    }, [dispatch])

    const deleteAnodeBedAnodeHandler = useCallback((index) => {
        dispatch(deleteAnodeBedAnode(index))
    }, [dispatch])

    const updateSubProperty = useCallback((value, property, index, parentProperty) => {
        dispatch(updateSubitemSubProperty(value, property, index, parentProperty))
    }, [dispatch])

    const validateSubProperty = useCallback((property, index, parentProperty) => {
        dispatch(validateSubitemSubProperty(property, index, parentProperty))
    }, [dispatch])

    const updateSpacingUnitHandler = useCallback((unit) => {
        dispatch(updateSpacingUnit(unit))
    }, [dispatch])

    const updateAnodeWireProperties = useCallback((wireColor, wireGauge) => {
        dispatch(setAnodeWireProperties(wireColor, wireGauge))
    }, [dispatch])

    return {
        update,
        validate,
        updateShortedHandler,
        updateRatioHandler,
        validateRatioHandler,
        updateFactorHandler,
        validateFactorHandler,
        validateVoltageDropHandler,
        validateCouponHandler,
        addSoilResistivityLayerHandler,
        deleteSoilResistivityLayerHandler,
        updateSubProperty,
        validateSubProperty,
        updateSpacingUnit: updateSpacingUnitHandler,
        addAnodeBedAnodeHandler,
        deleteAnodeBedAnodeHandler,
        updateAnodeWireProperties
    }
}

export default useSubitemActions