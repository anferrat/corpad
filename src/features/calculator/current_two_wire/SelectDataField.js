import React from 'react'
import SelectField from '../../../components/Select'

const SelectDataField = (props) => {
    const { onSelect: selectValue, property } = props
    const onSelect = React.useCallback((value) => selectValue(property, value), [selectValue, property])
    return <SelectField
        {...props}
        onSelect={onSelect}
    />
}

export default React.memo(SelectDataField)
