import React from 'react'
import TextLine from '../../../../components/TextLine'
import Header from '../Header'
import PotentialsView from '../PotentialsView'
import Divider from '../Divider'
import InputWithTitle from '../InputWithTitle'
import { CouponTypeLabels } from '../../../../constants/labels'
import { CouponTypes, MeasurementPropertyTypes } from '../../../../constants/global'
import { translateView } from '../../../../localization'

const areaUnit = {
    main: 'cm',
    script: '2',
    format: 'super'
}

const densityUnit = {
    main: 'A/m',
    script: '2',
    format: 'super'
}

const CN = ({
    data,
    validateCouponCurrent,
    updatePropertyValue,
    onEdit,
    subitemIndex,
    idMap,
    updatePotentialValue,
    validatePotential,
    potentialUnit,
    potentialHint,
    onMultimeterPress,
    availableMeasurementTypes,
    selectedCaptureField,
    isMultimeterCaptureLoading
}) => {
    const { type, name, current, area, density, pipelineCardId, valid, potentials, couponType, wireColor, wireGauge } = data

    const measurementType = couponType === CouponTypes.AC ? MeasurementPropertyTypes.COUPON_CURRENT_AC : MeasurementPropertyTypes.COUPON_CURRENT

    const onChangeCurrent = React.useCallback((value) => updatePropertyValue(value, subitemIndex, 'current'), [updatePropertyValue, subitemIndex])

    const onEndEditingCurrent = React.useCallback(() => validateCouponCurrent(subitemIndex, data), [subitemIndex, validateCouponCurrent, data])

    const pipeSubitem = idMap[pipelineCardId] ?? {}

    const multimeterAvailable = ~availableMeasurementTypes.indexOf(measurementType)

    const isCouponCaptureSelected = selectedCaptureField !== null && selectedCaptureField.property === 'current'

    const onMultimeterPressCurrent = React.useCallback(() => {
        onMultimeterPress(measurementType, 'current')
    }, [onMultimeterPress, measurementType])


    return (
        <>
            <Header
                wireColor={wireColor}
                wireGauge={wireGauge}
                title={name}
                icon={type}
                onEdit={onEdit} />
            <Divider
                visible={true} />
            <PotentialsView
                isMultimeterCaptureLoading={isMultimeterCaptureLoading}
                selectedCaptureField={selectedCaptureField}
                availableMeasurementTypes={availableMeasurementTypes}
                onMultimeterPress={onMultimeterPress}
                subitemIndex={subitemIndex}
                updatePotentialValue={updatePotentialValue}
                validatePotential={validatePotential}
                unit={potentialUnit}
                potentialHint={potentialHint}
                potentials={potentials} />
            <TextLine
                title={translateView('connectedTo')}
                value={pipeSubitem.name ?? translateView('disconnected')}
                icon={pipeSubitem.type ?? null}
                pack='cp' />
            <TextLine
                title={translateView('couponType')}
                value={CouponTypeLabels[couponType] ?? null} />
            <TextLine
                title={translateView('area')}
                value={area}
                unit={areaUnit} />
            <TextLine
                title={translateView('density')}
                value={density}
                unit={densityUnit} />
            <InputWithTitle
                isCaptureLoading={isMultimeterCaptureLoading}
                isCaptureSelected={isCouponCaptureSelected}
                multimeterAvailable={multimeterAvailable}
                onMultimeterPress={onMultimeterPressCurrent}
                onEndEditing={onEndEditingCurrent}
                onChangeText={onChangeCurrent}
                keyboardType='numeric'
                value={current}
                valid={valid.current}
                title={translateView('current')}
                property='current'
                unit={'\u00B5A'}
            />
        </>
    )
}
export default CN
