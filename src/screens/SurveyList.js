import React from 'react'
import { globalStyle } from '../styles/styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SurveyFileList } from '../features/survey_list'


const SurveyList = ({ route, navigation }) => {
    const { isCloud } = route.params
    const navigateToCreateSurvey = (withImport) => navigation.navigate('CreateSurvey', { withImport })
    const navigateToSurveyFileList = ({ isCloud: isCloudInner }) => navigation.navigate(!isCloudInner ? 'DeviceSurveyList' : 'CloudSurveyList')
    return (
        <SafeAreaView style={globalStyle.screen} edges={['left', 'right']}>
            <SurveyFileList
                isCloud={isCloud}
                navigateToSurveyFileList={navigateToSurveyFileList}
                navigateToCreateSurvey={navigateToCreateSurvey} />
        </SafeAreaView>
    )
}

export default SurveyList
