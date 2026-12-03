import { useEffect, useState } from "react"

export const useToggle = ({ isChecked, onApply }) => {
    const [turnedOn, setTurnedOn] = useState(isChecked)

    useEffect(() => {
        if (turnedOn !== isChecked)
            onApply(turnedOn)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [turnedOn])

    useEffect(() => {
        if (turnedOn !== isChecked)
            setTurnedOn(isChecked)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isChecked])

    return {
        onToggle: setTurnedOn,
        toggledOn: turnedOn
    }
}