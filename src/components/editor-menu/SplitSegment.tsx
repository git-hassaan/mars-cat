import { Modal, Box, Typography, Button, TextField, Snackbar, IconButton } from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import useStyles from './SpliSegmentStyles';
import { useMutation } from '@apollo/client';
import SPLIT_SEGMENT from 'src/helpers/mutations/splitSegment';
import { Alert } from '@material-ui/lab';
import { t } from 'i18next';
import CloseIcon from '@material-ui/icons/Close';

export default function SplitSegment({ splitModalOpen, setSplitModalOpen, appState, appDispatch }: any) {

    const classes = useStyles();
    const [sourceText, setSourceText] = useState("");
    const [splittedText, setSplittedText] = useState("");
    const [snackBarOpen, setSnackBarOpen] = React.useState(false);
    const [textFields, setTextFields]: any = useState([{ id: 1, text: appState?.selectedRow?.source }]);


    const [splitSegment, { loading: loadingSplitSegments }] = useMutation(SPLIT_SEGMENT, {
        errorPolicy: 'all',
        variables: {
            data: {
                segmentId: appState.selectedRow.id,
                current: sourceText.trim(),
                new: splittedText.trim(),
                tl: appState.selectedLanguage
            }
        },
        onCompleted: (data: any) => {
            // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            if (appState.searchFilters?.queryExecute === true || appState.searchFilters?.queryExecute === 1) {
                appDispatch({
                    type: "QUERY_EXECUTE_FILTERS",
                    payload: 2
                });
            } else {
                appDispatch({
                    type: "QUERY_EXECUTE_FILTERS",
                    payload: 1
                });
            }
        }, onError: (error: any) => {

            alert(error);
        }
    });

    const [snackBarState, setSnackBarState]: any = useState({
        vertical: 'bottom',
        horizontal: 'right',
    });

    const { vertical, horizontal }: any = snackBarState;

    const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackBarOpen(false);
    };

    const closeModal = () => {
        setSplitModalOpen(false);
    };

    const handleSplit = () => {

        if (sourceText && splittedText && sourceText.trim() + " " + splittedText.trim() === appState.selectedRow.source) {
            splitSegment();
            closeModal();
        } else {
            setSnackBarOpen(true);
        }
    };

    // useEffect(() => {
    //     if (appState.selectedRow) {
    //         setSourceText(appState?.selectedRow?.source);
    //     }
    // }, []);

    const handleKeyDown = (e: any, id: any) => {
        if (e.key === 'Enter') {
            const cursorPosition = e.target.selectionStart;
            const textBefore = e.target.value.slice(0, cursorPosition);
            const textAfter = e.target.value.slice(cursorPosition);

            if (textAfter.trim() !== "" && textBefore.trim() !== "") {
                setTextFields((prevFields: any) => {
                    const newFields: any = [];
                    let addedNewField = false;

                    prevFields.forEach((field: any) => {
                        if (field.id === id) {
                            newFields.push({ id: field.id, text: textBefore });
                            newFields.push({ id: Date.now(), text: textAfter });
                            addedNewField = true;
                        } else {
                            newFields.push(field);
                        }
                    });

                    return newFields;
                });
            }
            else {
                setSnackBarOpen(true);
            }
        }
        else {
            e.preventDefault();
        }
    };

    return (
        <Box className={classes.snackbarContainer}>
            <Modal open={splitModalOpen} onClose={closeModal}>
                <Box className={classes.splitModal}>
                    <Box>
                        <Typography className={classes.splitModalTitle}>
                            Split Source Text
                        </Typography>

                        <IconButton className={classes.closeButton} onClick={closeModal}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <Box className={classes.splitModalBody}>

                        <Typography className={classes.splitHeading}>
                            {t('editorMenu.splitSegmentHeading')}

                        </Typography>

                        {textFields.map((field: any, index: number) => (
                            <TextField
                                key={field.id}
                                style={{ marginTop: index > 0 ? '12px' : "4px" }}
                                className={classes.splitText}
                                multiline
                                minRows={4}
                                variant="outlined"
                                value={field.text}
                                onKeyDown={(e) => handleKeyDown(e, field.id)}
                            />
                        ))}

                        <Snackbar className={classes.snackBarStyles} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={snackBarOpen}
                            autoHideDuration={3000} onClose={handleSnackBarClose}>
                            <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
                                {t('editorMenu.emptySplitAlert')}
                            </Alert>
                        </Snackbar>
                    </Box>

                    <Box className={classes.splitModalFooter}>
                        <Button variant="contained" color="primary" onClick={handleSplit}>
                            Split
                        </Button>
                    </Box>
                </Box>
            </Modal>

        </Box>
    )
}