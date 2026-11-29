import { hideLoader, setSurveySettings, updateLoader } from "../../../store/actions/settings"
import { pickExternalSurveyFile } from "../../../app/controllers/survey/SurveyFileController"
import { errorHandler } from "../../../helpers/error_handler"
import { translateTopBar } from '../../../localization'

export const openExternalSurvey = async (dispatch) => {

    const { status, response } = await pickExternalSurveyFile({
        onStatusChanged: (statusInner, data) => {
            if (statusInner === 'selecting')
                dispatch(updateLoader(translateTopBar('selectingFile')))
            else if (statusInner === 'loading') {
                dispatch(updateLoader(translateTopBar('loadingFile'), data.name))
            }
        }
    },
        er => er !== 101 ? errorHandler(er) : null)
    if (status === 200) {
        const { name, fileName, isCloud, syncTime, uid } = response
        dispatch(setSurveySettings(name, fileName, syncTime, isCloud, true, uid))
    }
    dispatch(hideLoader())
}
