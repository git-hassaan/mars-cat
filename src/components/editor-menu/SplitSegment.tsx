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

    const [splitSegment, { loading: loadingSplitSegments }] = useMutation(SPLIT_SEGMENT, {
        errorPolicy: 'all',
        variables: {
            data: {
                segmentId: appState.selectedRow.id,
                current: sourceText,
                new: splittedText,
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

        if (sourceText && splittedText && sourceText + splittedText === appState.selectedRow.source) {
            splitSegment();
            closeModal();
        } else {
            setSnackBarOpen(true);
        }

        // setTimeout(() => {
        // }, 2000);
    };

    useEffect(() => {
        if (appState.selectedRow) {
            setSourceText(appState?.selectedRow?.source);
        }
    }, []);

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
                        <Box>
                            <Typography className={classes.splitHeading}>
                                Original Source
                            </Typography>

                            <TextField
                                className={classes.splitText}
                                placeholder="Cut text to split"
                                multiline
                                minRows={4}
                                variant="outlined"
                                onChange={(e) => setSourceText(e.target.value)}
                                value={sourceText}
                            />
                        </Box>
                        <Box mt={2}>
                            <Typography className={classes.splitHeading}>
                                Splitted Source
                            </Typography>


                            <TextField
                                className={classes.splitText}
                                placeholder="Paste text here"
                                multiline
                                minRows={4}
                                variant="outlined"
                                onChange={(e) => setSplittedText(e.target.value)}
                                value={splittedText}
                            />

                            <Snackbar className={classes.snackBarStyles} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={snackBarOpen}
                                autoHideDuration={3000} onClose={handleSnackBarClose}>
                                <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
                                    {t('editorMenu.splitMismatchAlert')}
                                </Alert>
                            </Snackbar>
                        </Box>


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

