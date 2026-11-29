import { CopyExportedFileToDownloads } from "../../../services/survey/other/exported_files/CopyExportedFileToDownloads"
import { DeleteExportedFile } from "../../../services/survey/other/exported_files/DeleteExportedFile"
import { GetExportedFileList } from "../../../services/survey/other/exported_files/GetExportedFileList"
import { LoadSpreadsheetFile } from "../../../services/survey/other/exported_files/LoadSpreadsheetFile"
import { Controller } from "../../../utils/Controller"
import { openInExternalAppService as sharedOpenInExternalAppService, permissions as sharedPermissions, shareService as sharedShareService, spreadsheetDataParser as sharedSpreadsheetDataParser } from "../../_instances/general_services"
import { listPresenter as sharedListPresenter } from "../../_instances/presenters"
import { fileSystemRepo as sharedFileSystemRepo } from "../../_instances/repositories"

class ExportedFileController extends Controller {
    constructor(fileSystemRepo, listPresenter, permissions, shareService, openInExternalAppService, spreadsheetDataParser) {
        super()
        this.copyExportedFileToDownloadsService = new CopyExportedFileToDownloads(fileSystemRepo, permissions)
        this.deleteExportedFileService = new DeleteExportedFile(fileSystemRepo)
        this.getExportedFileListService = new GetExportedFileList(fileSystemRepo, listPresenter)
        this.loadSpreadsheetFileService = new LoadSpreadsheetFile(spreadsheetDataParser)
        this.openInExternalAppService = openInExternalAppService
        this.shareService = shareService
    }

    getList(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 424, async () => {
            return this.getExportedFileListService.execute()
        })
    }

    delete(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 425, async () => {
            const { path } = params
            return this.deleteExportedFileService.execute(path)
        })
    }

    deleteAll(onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 426, async () => {
            return this.deleteExportedFileService.executeForAll()
        })
    }

    copyToDownloads(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 427, async () => {
            const { path } = params
            return this.copyExportedFileToDownloadsService.execute(path)
        })
    }

    loadSpreadsheetFile(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 428, async () => {
            const { path } = params
            return this.loadSpreadsheetFileService.execute(path)
        })
    }

    openIn(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 429, async () => {
            const { url, mimeType } = params
            return this.openInExternalAppService.execute(url, mimeType)
        })
    }

    share(params, onError = null, onSuccess = null) {
        return super.controllerHandler(onSuccess, onError, 430, async () => {
            const { url, mimeType } = params
            return this.shareService.shareFile(url, mimeType)
        })
    }
}

const exportedFileController = new ExportedFileController(
    sharedFileSystemRepo,
    sharedListPresenter,
    sharedPermissions,
    sharedShareService,
    sharedOpenInExternalAppService,
    sharedSpreadsheetDataParser
)

export const getExportedFileList = (onError, onSuccess) => exportedFileController.getList(onError, onSuccess)

export const deleteExportedFile = ({ path }, onError, onSuccess) => exportedFileController.delete({ path }, onError, onSuccess)

export const deleteAllExportedFiles = (onError, onSuccess) => exportedFileController.deleteAll(onError, onSuccess)

export const saveExportedFileToDownloads = ({ path }, onError, onSuccess) => exportedFileController.copyToDownloads({ path }, onError, onSuccess)

export const loadSpreadsheetFile = ({ path }, onError, onSuccess) => exportedFileController.loadSpreadsheetFile({ path }, onError, onSuccess)

export const openFileIn = ({ url, mimeType }, onError, onSuccess) => exportedFileController.openIn({ url, mimeType }, onError, onSuccess)

export const shareFile = ({ url, mimeType }, onError, onSuccess) => exportedFileController.share({ url, mimeType }, onError, onSuccess)
