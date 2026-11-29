import { useCallback } from "react"
import { useDispatch, useSelector } from "react-redux"
import { applyFilter } from "../../../../../store/actions/list"
import { ItemTypes } from "../../../../../constants/global"

export const useTestPointStatusFilter = () => {
    const dispatch = useDispatch()
    const filter = useSelector(state => state.testPointList.settings.appliedFilters.statusFilter)

    const onApply = useCallback((filterInner) => dispatch(applyFilter(ItemTypes.TEST_POINT, 'statusFilter', filterInner)), [dispatch])

    return {
        filter,
        onApply
    }
}