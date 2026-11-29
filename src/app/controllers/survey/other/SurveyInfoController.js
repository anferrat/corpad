import { Controller } from "../../../utils/Controller"
import { GetSurveyInfo } from "../../../services/survey/other/survey_info/GetSurveyInfo"
import { SurveyValidation } from "../../../validation/SurveyValidation"
import { UpdateSurveyName } from "../../../services/survey/other/survey_info/UpdateSurveyName"
import { assetRepo as sharedAssetRepo, pipelineRepo as sharedPipelineRepo, potentialRepo as sharedPotentialRepo, rectifierRepo as sharedRectifierRepo, referenceCellRepo as sharedReferenceCellRepo, surveyRepo as sharedSurveyRepo, testPointRepo as sharedTestPointRepo } from "../../_instances/repositories"
import { geolocationCalculator as sharedGeolocationCalculator } from "../../_instances/general_services"

class SurveyInfoController extends Controller {
    constructor(testPointRepo, rectifierRepo, pipelineRepo, potentialRepo, referenceCellRepo, geolocationCalculator, surveyRepo, assetRepo) {
        super()
        this.getSurveyInfoService = new GetSurveyInfo(testPointRepo, rectifierRepo, pipelineRepo, potentialRepo, referenceCellRepo, surveyRepo, assetRepo, geolocationCalculator)
        this.updateSurveyNameService = new UpdateSurveyName(surveyRepo)
        this.validation = new SurveyValidation()
    }

    getInfo(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 626, async () => {
            return this.getSurveyInfoService.execute()
        })
    }

    updateName(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 625, async () => {
            const { name } = this.validation.updateName(params)
            return this.updateSurveyNameService.execute(name)
        })
    }

}

const surveyInfoController = new SurveyInfoController(
    sharedTestPointRepo,
    sharedRectifierRepo,
    sharedPipelineRepo,
    sharedPotentialRepo,
    sharedReferenceCellRepo,
    sharedGeolocationCalculator,
    sharedSurveyRepo,
    sharedAssetRepo
)

export const getSurveyInfo = (onError, onSuccess) => surveyInfoController.getInfo(onError, onSuccess)

export const updateSurveyName = ({ name }, onError, onSuccess) => surveyInfoController.updateName({ name }, onError, onSuccess)
