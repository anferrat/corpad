import React, { useEffect } from 'react'
import { StyleSheet } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import Input from '../../../../components/Input'
import { Button, Modal } from '@ui-kitten/components'
import IconButton from '../../../../components/IconButton'
import { saveIcon } from '../../../../components/Icons'
import { getModalTop } from '../../../../styles/dimensions'
import { translateSettings } from '../../../../localization'


const SurveyNameModal = ({ inputText, onChangeNameInput, inputRef, showModal, updateHandler, hideModal, visible }) => {

    useEffect(() => {
        const watch = setTimeout(() => {
            if (visible)
                inputRef.current?.focus()
        }, 120)
        return () => {
            clearTimeout(watch)
        }
    }, [visible, inputRef])

    return (
        <>
            <IconButton
                iconName='edit'
                onPress={showModal} />
            <Modal
                style={styles.modal}
                onBackdropPress={hideModal}
                backdropStyle={styles.backDrop}
                visible={visible}>
                <ScrollView
                    bounces={false}
                    keyboardShouldPersistTaps='handled'
                    style={styles.inputView}>
                    <Input
                        ref={inputRef}
                        label={translateSettings('surveyName')}
                        maxLength={25}
                        valid={true}
                        placeholder={translateSettings('newSurvey')}
                        style={styles.input}
                        value={inputText}
                        onChangeText={onChangeNameInput} />
                    <Button
                        accessoryLeft={saveIcon}
                        style={styles.button}
                        onPress={updateHandler}>
                        {translateSettings('save')}
                    </Button>
                </ScrollView>
            </Modal>
        </>
    )
}

export default SurveyNameModal

const styles = StyleSheet.create({
    modal: {
        width: '90%',
        height: 146,
        position: 'absolute',
        top: getModalTop(346)
    },
    backDrop: {
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    inputView: {
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 15,
        flex: 1,
    },
    input: {
        flex: 1
    },
    button: {
        flex: 1
    }
})
