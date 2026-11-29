import { AppInitialization } from "../services/app/AppInitialization"
import { OpenExternalSurvey } from "../services/app/OpenExternalSurvey"
import { DatabaseInitialization } from "../services/survey/other/DatabaseInitialization"
import { SettingInitialization } from "../services/survey/other/SettingInitialization"
import { DefaultNameInitialization } from "../services/survey/other/default_names/DeafultNameInitialization"
import { MultimeterInitialization } from "../services/survey/other/multimeter/initialization/MultimeterInitialization"
import { Controller } from "../utils/Controller"
import { FileSystemInitialization } from "../services/survey_file/local/FileSystemInitialization"
import { UrlListener } from "../services/app/UrlListener"
import { currentSurveyStatusService as sharedCurrentSurveyStatusService, externalFileContentResolver as sharedExternalFileContentResolver, getDefaultPotentialTypesService, loadExternalSurveyFileService as sharedLoadExternalSurveyFileService } from "./_instances/survey_file"
import { appRepo as sharedAppRepo, bluetoothRepo as sharedBluetoothRepo, defaultNameRepo as sharedDefaultNameRepo, fileSystemRepo as sharedFileSystemRepo, geolocationRepo as sharedGeolocationRepo, googleDriveAuthorizationRepo as sharedGoogleDriveAuthorizationRepo, networkRepo as sharedNetworkRepo, potentialTypeRepo as sharedPotentialTypeRepo, purchaseRepo as sharedPurchaseRepo, settingRepo as sharedSettingRepo, surveyRepo as sharedSurveyRepo } from "./_instances/repositories"
import { appStateListener, linkingService as sharedLinkingService, permissions as sharedPermissions, urlFileAccessService, warningHandler as sharedWarningHandler } from "./_instances/general_services"
import { resetCurrentSurveyService as sharedResetCurrentSurveyService, saveCurrentSurveyService as sharedSaveCurrentSurveyService } from "./_instances/survey_manager"
import { InitializePurchases } from "../services/purchases/InitializePurchases"
import { UrlResolver } from "../services/app/UrlResolver"
import { BlockUrlListener } from "../services/app/BlockUrlListener"
import { UnblockUrlListener } from "../services/app/UnblockUrlListener"
import { connectMultimeterService as sharedConnectMultimeterService } from "./_instances/multimeter"
import { PotentialTypeInitialization } from "../services/survey/other/PotentialTypeInitialization"
import { surveyOperationLock as sharedSurveyOperationLock } from "./_instances/survey_operation"
import { LocalizationInitialization } from "../services/app/LocalizationInitialization"

class AppController extends Controller {
    constructor(currentSurveyStatusService, googleDriveAuthorizationRepo, surveyRepo, bluetoothRepo, settingRepo, defaultNameRepo, loadExternalSurveyFileService, saveCurrentSurveyService, warningHandler, resetCurrentSurveyService, fileSystemRepo, appRepo, linkingService, networkRepo, externalFileContentResolver, purchaseRepo, geolocationRepo, permissions, urlFileAccess, connectMultimeterService, potentialTypeRepo, getDefaultPotentialTypes, surveyOperationLock) {
        super()

        this.networkRepo = networkRepo

        this.bluetoothRepo = bluetoothRepo

        this.linkingService = linkingService

        this.purchaseInitializationService = new InitializePurchases(purchaseRepo, networkRepo, geolocationRepo, settingRepo, permissions)

        this.openExternalSurveyService = new OpenExternalSurvey(loadExternalSurveyFileService, saveCurrentSurveyService, warningHandler, currentSurveyStatusService, resetCurrentSurveyService, fileSystemRepo, surveyOperationLock)

        this.defaultNameInitializationService = new DefaultNameInitialization(defaultNameRepo)

        this.appSettingInitializationService = new SettingInitialization(settingRepo)

        this.localizationInitializationService = new LocalizationInitialization(settingRepo)

        this.databaseInitializationService = new DatabaseInitialization(appRepo)

        this.multimeterInitializationService = new MultimeterInitialization(bluetoothRepo, connectMultimeterService)

        this.potentialTypeInitialization = new PotentialTypeInitialization(potentialTypeRepo, getDefaultPotentialTypes)

        this.fileSystemInitializationService = new FileSystemInitialization(fileSystemRepo)

        this.urlResolver = new UrlResolver(urlFileAccess, externalFileContentResolver, this.openExternalSurveyService)

        this.appInitializationService = new AppInitialization(currentSurveyStatusService, googleDriveAuthorizationRepo, surveyRepo, this.multimeterInitializationService, this.defaultNameInitializationService, settingRepo, this.appSettingInitializationService, this.databaseInitializationService, this.fileSystemInitializationService, linkingService, this.purchaseInitializationService, this.urlResolver, this.potentialTypeInitialization, this.localizationInitializationService)

        this.urlListenerService = new UrlListener(linkingService, this.urlResolver)

        this.blockUrlListenerService = new BlockUrlListener()

        this.unblockUrlListenerService = new UnblockUrlListener()

    }


    init(onError = null, onSuccess = null,) {
        return super.controllerHandler(onSuccess, onError, 107, async () => {
            return await this.appInitializationService.execute()
        })
    }

    addUrlListener(callback, onError, onSuccess) {
        return super.callbackHandler(onSuccess, onError, 420, () => {
            return this.urlListenerService.addListener(callback, onError, onSuccess)
        })
    }

    addNetworkStatusListener(onInternetStatusChanged, onError, onSuccess) {
        return this.networkRepo.addNetworkListener((isInternetOn) =>
            super.controllerHandler(onSuccess, onError, 301, () => {
                return onInternetStatusChanged(isInternetOn)
            }))
    }

    addBluetoothStatusListener(callback, onError, onSuccess) {
        return super.callbackHandler(onSuccess, onError, 110, () => {
            return this.bluetoothRepo.bluetoothStatusListener(callback)
        })
    }

    blockUrlListener() {
        this.blockUrlListenerService.execute()
    }

    unblockUrlListener() {
        this.unblockUrlListenerService.execute()
    }

    openLink({ url }, onError, onSuccess) {
        return super.controllerHandler(onSuccess, onError, 119, () => {
            return this.linkingService.openLink(url)
        })
    }
}

const appController = new AppController(
    sharedCurrentSurveyStatusService,
    sharedGoogleDriveAuthorizationRepo,
    sharedSurveyRepo,
    sharedBluetoothRepo,
    sharedSettingRepo,
    sharedDefaultNameRepo,
    sharedLoadExternalSurveyFileService,
    sharedSaveCurrentSurveyService,
    sharedWarningHandler,
    sharedResetCurrentSurveyService,
    sharedFileSystemRepo,
    sharedAppRepo,
    sharedLinkingService,
    sharedNetworkRepo,
    sharedExternalFileContentResolver,
    sharedPurchaseRepo,
    sharedGeolocationRepo,
    sharedPermissions,
    urlFileAccessService,
    sharedConnectMultimeterService,
    sharedPotentialTypeRepo,
    getDefaultPotentialTypesService,
    sharedSurveyOperationLock
)

export const initializeApp = (onError, onSuccess) => appController.init(onError, onSuccess)

export const addUrlListener = (callback, onError, onSuccess) => appController.addUrlListener(callback, onError, onSuccess)

export const addNetworkStatusListener = (onInternetStatusChanged, onError, onSuccess) => appController.addNetworkStatusListener(onInternetStatusChanged, onError, onSuccess)

export const addBluetoothStatusListener = (callback, onError, onSuccess) => appController.addBluetoothStatusListener(callback, onError, onSuccess)

export const blockUrlResolver = () => appController.blockUrlListener()

export const unblockUrlResolver = () => appController.unblockUrlListener()

export const openLink = ({ url }, onError, onSuccess) => appController.openLink({ url }, onError, onSuccess)

export const addAppStateListener = (callback) => appStateListener.addStatusListener(callback)
