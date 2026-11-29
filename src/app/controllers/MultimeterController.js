import { Controller } from "../utils/Controller"
import { MultimeterValidation } from "../validation/MultimeterValidation"
import { bluetoothRepo as sharedBluetoothRepo, potentialRepo as sharedPotentialRepo, potentialTypeRepo as sharedPotentialTypeRepo, settingRepo as sharedSettingRepo } from "./_instances/repositories"
import { appStateListener as sharedAppStateListener, permissions as sharedPermissions, timeService as sharedTimeService, unitConverter as sharedUnitConverter, warningHandler as sharedWarningHandler } from "./_instances/general_services"
import { MultimeterScan } from "../services/survey/other/multimeter/connect/MultimeterScan"
import { MultimeterStopScan } from "../services/survey/other/multimeter/connect/MultimeterStopScan"
import { MultimeterStopScanListener } from "../services/survey/other/multimeter/connect/MultimeterStopScanListener"
import { MultimeterScanListener } from "../services/survey/other/multimeter/connect/MultimeterScanListener"
import { GetMultimeterSettings } from "../services/survey/other/multimeter/settings/GetMultimeterSettings"
import { UpdateMultimeterSettings } from "../services/survey/other/multimeter/settings/UpdateMultimeterSettings"
import { PairMultimeter } from "../services/survey/other/multimeter/connect/PairMultimeter"
import { UnpairMultimeter } from "../services/survey/other/multimeter/connect/UnpairMultimeter"
import { DisconnectMultimeter } from "../services/survey/other/multimeter/connect/DisconnectMultimeter"
import { MultimeterStatusListener } from "../services/survey/other/multimeter/status/MultimeterStatusListener"
import { GetOnOffPotentialPair } from "../services/survey/other/multimeter/collect_readings/GetOnOffPotentialPair"
import { CheckBleState } from "../services/survey/other/multimeter/status/CheckBleState"
import { PropertyFieldCapture } from "../services/survey/other/multimeter/collect_readings/PropertyFieldCapture"
import { PropertyFieldCaptureSetup } from "../services/survey/other/multimeter/collect_readings/PropertyFieldCaptureSetup"
import { connectMultimeterService as sharedConnectMultimeterService, multimeterFactory as sharedMultimeterFactory, multimeterPropertyCaptureParameters as sharedMultimeterPropertyCaptureParameters } from "./_instances/multimeter"
import { CheckConnectedDevices } from "../services/survey/other/multimeter/connect/CheckConnectedDevices"
import { UpdateMeasurementCharacteristic } from "../services/survey/other/multimeter/modal/UpdateMeasurementCharachteristic"
import { MultimeterModalStartup } from "../services/survey/other/multimeter/modal/MultimeterModalStartup"
import { MultimeterModalReadingListener } from "../services/survey/other/multimeter/modal/MultimeterModalReadingListener"
import { MultimeterModalStopCapture } from "../services/survey/other/multimeter/modal/MultimeterModalStopCapture"
import { GetMultimeterToggleStatus } from "../services/survey/other/multimeter/status/GetMultimeterToggleStatus"
import { MultimeterToggleStatusListener } from "../services/survey/other/multimeter/status/MultimeterToggleStatusListener"


class MultimeterController extends Controller {
    constructor(multimeterFactory, bluetoothRepo, settingRepo, potentialRepo, potentialTypeRepo, permissions, unitConverter, appStateListener, timeService, multimeterPropertyCaptureParameters, connectMultimeterService, warningHandler) {
        super()
        this.multimeterFactory = multimeterFactory


        this.multimeterScanService = new MultimeterScan(bluetoothRepo, permissions)
        this.multimeterStopScanService = new MultimeterStopScan(bluetoothRepo, permissions)
        this.multimeterStopScanListenerService = new MultimeterStopScanListener(bluetoothRepo)
        this.multimeterScanListenerService = new MultimeterScanListener(bluetoothRepo)

        this.getMultimeterSettingsService = new GetMultimeterSettings(settingRepo)
        this.updateMultimeterSettingService = new UpdateMultimeterSettings(settingRepo)

        this.pairMultimeterService = new PairMultimeter(this.updateMultimeterSettingService)
        this.unpairMultimeterService = new UnpairMultimeter(permissions, this.multimeterFactory, this.updateMultimeterSettingService)

        this.connectMultimeterService = connectMultimeterService
        this.disconnectMultimeterService = new DisconnectMultimeter(settingRepo, permissions, this.multimeterFactory)


        this.multimeterStatusListenerService = new MultimeterStatusListener(bluetoothRepo, settingRepo, appStateListener, connectMultimeterService)

        this.getOnOffPotentialService = new GetOnOffPotentialPair(potentialRepo, potentialTypeRepo)

        this.propertyFieldCaptureSetupService = new PropertyFieldCaptureSetup(settingRepo, multimeterFactory, multimeterPropertyCaptureParameters, this.getOnOffPotentialService, permissions, warningHandler)

        this.propertyFieldCaptureService = new PropertyFieldCapture(this.multimeterFactory, timeService, unitConverter)

        this.checkBleStateService = new CheckBleState(bluetoothRepo, permissions)

        this.checkConnectedDeviceService = new CheckConnectedDevices(bluetoothRepo, permissions, settingRepo)

        this.updateMeasurementCharacteristicService = new UpdateMeasurementCharacteristic(multimeterFactory, settingRepo, permissions)

        this.multimeterModalStartupService = new MultimeterModalStartup(settingRepo, multimeterFactory, permissions)

        this.multimeterModalReadingListenerService = new MultimeterModalReadingListener(multimeterFactory, unitConverter)

        this.modalStopCaptureService = new MultimeterModalStopCapture(multimeterFactory)

        this.getMultimeterToggleStatusService = new GetMultimeterToggleStatus(multimeterFactory, permissions)

        this.multimeterToggleStatusListenerService = new MultimeterToggleStatusListener(multimeterFactory)

        this.validation = new MultimeterValidation()
    }

    checkConnectedDevices(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 100, () => {
            return this.checkConnectedDeviceService.execute()
        })
    }

    scan(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 100, async () => {
            return await this.multimeterScanService.execute(10)
        })
    }

    stopScan(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 100, async () => {
            return await this.multimeterStopScanService.execute()
        })
    }

    stopScanListener(callback, onError = null, onSuccess = null) {
        return super.callbackHandler(onSuccess, onError, 100, () => {
            return this.multimeterStopScanListenerService.execute(callback)
        })
    }

    scanListener(callback, onError = null, onSuccess = null) {
        return super.callbackHandler(onSuccess, onError, 100, () => {
            return this.multimeterScanListenerService.execute(callback, [])
        })
    }

    getSettings(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 651, async () => {
            return await this.getMultimeterSettingsService.execute()
        })
    }

    updateSettings(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 652, async () => {
            const multimeterData = this.validation.updateSettings(params)
            return await this.updateMultimeterSettingService.execute(multimeterData)
        })
    }

    updateOnOffCaptureSetting(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 652, async () => {
            const { onOffCaptureActive } = params
            return await this.updateMultimeterSettingService.executeForOnOffCapture(onOffCaptureActive)
        })
    }

    pairMultimeter(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 653, async () => {
            const multimeterData = this.validation.pairMultimeter(params)
            return await this.pairMultimeterService.execute(multimeterData)
        })
    }

    unpairMultimeter(connected, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 653, async () => {
            return await this.unpairMultimeterService.execute(connected)
        })
    }

    connectMultimeter(delay, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 651, async () => {
            return await this.connectMultimeterService.execute(delay)
        })
    }


    disconnectMultimeter(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 651, async () => {
            return await this.disconnectMultimeterService.execute()
        })
    }

    checkState(bleInitialized, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 100, async () => {
            return await this.checkBleStateService.execute(bleInitialized)
        })
    }

    addMultimeterStatusListener(callback, peripheralId, onError = null, onSuccess = null) {
        return super.callbackHandler(onSuccess, onError, 100, () => {
            return this.multimeterStatusListenerService.execute(callback, peripheralId)
        })
    }

    addPropertyFieldListener(onUpdate, onError, peripheralId, type, onTime, offTime, isSingleRead, firstCycle, onSetup, offDelay, syncMode, unit, mode, range, captureRate, measurementType, toggleStatus) {
        return this.propertyFieldCaptureService.addListener(onUpdate, onError, peripheralId, type, onTime, offTime, isSingleRead, firstCycle, onSetup, offDelay, syncMode, unit, mode, range, captureRate, measurementType, toggleStatus)
    }

    startPropertyFieldCapture(measurementType, potentialId, subitemId, toggleStatus, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 851, async () => {
            return this.propertyFieldCaptureSetupService.onStart(measurementType, potentialId, subitemId, toggleStatus)
        })
    }

    stopPropertyFieldCapture(isSingleRead, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 851, async () => {
            return this.propertyFieldCaptureSetupService.onStop(isSingleRead)
        })
    }

    updateMeasurementCharacteristic({ mode, range }, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 851, async () => {
            return this.updateMeasurementCharacteristicService.execute({ range, mode })
        })
    }

    getToggleStatus({ peripheralId, multimeterType }, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 856, async () => {
            return this.getMultimeterToggleStatusService.execute(peripheralId, multimeterType)
        })
    }

    modalStartup(toggleStatus, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 854, async () => {
            return this.multimeterModalStartupService.execute(toggleStatus)
        })
    }

    modalReadingListener(onUpdate, onRangeChange, onButtonPress, onError, peripheralId, type, mode, range, rate, toggleStatus) {
        return super.callbackHandler(null, onError, 100, () => {
            return this.multimeterModalReadingListenerService.addListener(onUpdate, onRangeChange, onButtonPress, onError, peripheralId, type, mode, range, rate, toggleStatus)
        })
    }

    modalStopCapture({ peripheralId, multimeterType }, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 855, async () => {
            return this.modalStopCaptureService.execute(peripheralId, multimeterType)
        })
    }

    addToggleStatusListener(callback, onError, peripheralId, multimeterType) {
        return super.callbackHandler(null, onError, 100, () => {
            return this.multimeterToggleStatusListenerService.addListener(callback, multimeterType, peripheralId)
        })
    }
}

const multimeterController = new MultimeterController(
    sharedMultimeterFactory,
    sharedBluetoothRepo,
    sharedSettingRepo,
    sharedPotentialRepo,
    sharedPotentialTypeRepo,
    sharedPermissions,
    sharedUnitConverter,
    sharedAppStateListener,
    sharedTimeService,
    sharedMultimeterPropertyCaptureParameters,
    sharedConnectMultimeterService,
    sharedWarningHandler
)

export const checkConnectedDevices = (onError, onSuccess) => multimeterController.checkConnectedDevices(onError, onSuccess)

export const startMultimeterScan = async (onError, onSuccess) => await multimeterController.scan(onError, onSuccess)

export const stopMultimeterScan = async (onError, onSuccess) => await multimeterController.stopScan(onError, onSuccess)

export const multimeterScanListener = (callback, onError, onSuccess) => multimeterController.scanListener(callback, onError, onSuccess)

export const multimeterStopScanListener = (callback, onError, onSuccess) => multimeterController.stopScanListener(callback, onError, onSuccess)

export const getMultimeterSettings = (onError, onSuccess) => multimeterController.getSettings(onError, onSuccess)

export const updateMultimeterSettings = ({ onTime, offTime, syncMode, firstCycle, onOffCaptureActive, timeSyncMode, onSetup, offDelay, captureRate }, onError, onSuccess) => multimeterController.updateSettings({ onTime, offTime, syncMode, firstCycle, onOffCaptureActive, timeSyncMode, onSetup, offDelay, captureRate }, onError, onSuccess)

export const updateMultimeterOnOffCapture = ({ onOffCaptureActive }, onError, onSuccess) => multimeterController.updateOnOffCaptureSetting({ onOffCaptureActive }, onError, onSuccess)

export const pairMultimeter = ({ id, multimeterType, name }, onError, onSuccess) => multimeterController.pairMultimeter({ id, multimeterType, name }, onError, onSuccess)

export const unpairMultimeter = (connected, onError, onSuccess) => multimeterController.unpairMultimeter(connected, onError, onSuccess)

export const connectMultimeter = (delay, onError, onSuccess) => multimeterController.connectMultimeter(delay, onError, onSuccess)

export const disconnectMultimeter = (onError, onSuccess) => multimeterController.disconnectMultimeter(onError, onSuccess)

export const addMultimeterStatusListener = (callback, peripheralId, onError, onSuccess) => multimeterController.addMultimeterStatusListener(callback, peripheralId, onError, onSuccess)

export const checkBleState = (bleInitialized, onError, onSuccess) => multimeterController.checkState(bleInitialized, onError, onSuccess)

export const addPropertyFieldListener = (onUpdate, onError, peripheralId, type, onTime, offTime, isSingleRead, firstCycle, onSetup, offDelay, syncMode, unit, mode, range, captureRate, measurementType, toggleStatus) => multimeterController.addPropertyFieldListener(onUpdate, onError, peripheralId, type, onTime, offTime, isSingleRead, firstCycle, onSetup, offDelay, syncMode, unit, mode, range, captureRate, measurementType, toggleStatus)

export const startPropertyFieldCapture = (measurementType, potentialId, subitemId, toggleStatus, onError, onSuccess) => multimeterController.startPropertyFieldCapture(measurementType, potentialId, subitemId, toggleStatus, onError, onSuccess)

export const stopPropertyFieldCapture = (isSingleRead, onError, onSuccess) => multimeterController.stopPropertyFieldCapture(isSingleRead, onError, onSuccess)

export const updateMeasurementCharacteristic = ({ range, mode }, onError, onSuccess) => multimeterController.updateMeasurementCharacteristic({ range, mode }, onError, onSuccess)

export const multimeterModalStartup = (toggleStatus, onError, onSuccess) => multimeterController.modalStartup(toggleStatus, onError, onSuccess)

export const multimeterModalReadingListener = (onUpdate, onRangeChange, onButtonPress, onError, peripheralId, type, mode, range, rate, toggleStatus) => multimeterController.modalReadingListener(onUpdate, onRangeChange, onButtonPress, onError, peripheralId, type, mode, range, rate, toggleStatus)

export const multimeterModalStopCapture = ({ peripheralId, multimeterType }, onError, onSuccess) => multimeterController.modalStopCapture({ peripheralId, multimeterType }, onError, onSuccess)

export const getMultimeterToggleStatus = ({ peripheralId, multimeterType }, onError, onSuccess) => multimeterController.getToggleStatus({ peripheralId, multimeterType }, onError, onSuccess)

export const addMultimeterToggleStatusListener = (callback, onError, peripheralId, multimeterType) => multimeterController.addToggleStatusListener(callback, onError, peripheralId, multimeterType)
