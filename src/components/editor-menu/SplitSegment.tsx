import { Modal, Box, Typography, Button, Snackbar, IconButton } from '@material-ui/core'
import React, { useState } from 'react'
import useStyles from './SpliSegmentStyles';
import { useMutation } from '@apollo/client';
import SPLIT_SEGMENT from 'src/helpers/mutations/splitSegment';
import { Alert } from '@material-ui/lab';
import { t } from 'i18next';
import CloseIcon from '@material-ui/icons/Close';
import { renderTags } from 'src/helpers';
import useErrorHandler from 'src/helpers/custom-hooks/UseErrorHandler';
import CustomSnackbar from '../custom-snackbar/CustomSnackbar';
import { useSelectedObj } from 'src/routes/custom-hooks/SelectedObjContext';

export default function SplitSegment({ splitModalOpen, setSplitModalOpen, appState, appDispatch, setSplitLimitAlert, setSplitError, rowsPerPage, searchedId, projectId, currentPage }: any) {

    const classes = useStyles();
    const [snackBarOpen, setSnackBarOpen] = React.useState(false);
    const [textFields, setTextFields]: any = useState([{}]);
    const { selectedObj, handleSelect } = useSelectedObj();

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    let startVal = getQueryParam('start');
    let endVal = getQueryParam('end');

    let start = null;
    let end = null;

    if (startVal && typeof startVal !== "undefined") {
        start = parseInt(startVal);
    }

    if (endVal && typeof endVal !== "undefined") {
        end = parseInt(endVal);
    }

    const [splitSegment, { loading: loadingSplitSegments }] = useMutation(SPLIT_SEGMENT, {
        errorPolicy: 'all',
        variables: {
            data: {
                segmentId: selectedObj?.selectedRow.id,
                newSegments: textFields,
                tl: appState.selectedLanguage,
                segmentPayload: {
                    id: searchedId || 0,
                    fileId: +appState.selectedFile.id,
                    projectId: projectId,
                    tl: appState.selectedLanguage,
                    perPage: rowsPerPage,
                    currentPage: searchedId ? 1 : (currentPage == 0 ? 1 : currentPage),
                    source: appState.searchFilters?.source,
                    target: appState.searchFilters?.target,
                    caseSensitive: appState.searchFilters?.case,
                    segmentFilters: appState.segmentFilters,
                    start: start,
                    end: end
                }
            }
        },
        onCompleted: (data: any) => {
            if (data.splitSegmentNew.error !== "") {
                appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
                setSplitError(data.splitSegmentNew.error)
                setSplitLimitAlert(true);
            } else {


                let splittedData: any = [];
                let segments = data.splitSegmentNew.segmentsResponse.segments
                segments.forEach((segments: any, idx: number) => {
                    let segmentCount = 1;
                    if (currentPage === 1) {
                        segmentCount = currentPage * (idx + 1);
                    } else {
                        segmentCount = ((currentPage - 1) * rowsPerPage) + (idx + 1);
                    }
                    let segments_data = {
                        id: segments?.sSegmentId,
                        key: segments?.key,
                        segmentCount: segmentCount,
                        isPropagationOn: segments.isPropagationOn,
                        source: segments.source,
                        sourcePlain: segments.sourcePlain,
                        target: segments.target,
                        state: segments.state,
                        isLocked: segments.isLocked,
                        tSegmentId: segments.tSegmentId,
                        sSegmentId: segments.sSegmentId,
                        tl: appState.selectedLanguage,
                        tStatusType: segments.tStatusType,
                        tStatusValue: (segments.tStatusValue != 'draft' && segments.tStatusValue != 'translated') ? segments.tStatusValue : '',
                    }
                    splittedData.push(segments_data)
                });



                if (data.splitSegmentNew?.sourceSegmentId && data.splitSegmentNew?.key) {
                    handleSelect({ id: data.splitSegmentNew?.sourceSegmentId, key: data.splitSegmentNew?.key, data: splittedData, segmentFilters: appState.segmentFilters });
                }

                setTimeout(() => {

                    appDispatch({
                        type: 'CONVERT_DATA',
                        isFromReplace: false,
                        replacedData: [],
                        pagination: data.splitSegmentNew.segmentsResponse.pagination,
                        searchCounts: data.splitSegmentNew.segmentsResponse.searchCounts,
                        segments: data.splitSegmentNew.segmentsResponse.segments,
                        rowsPerPage: rowsPerPage
                    })
                }, 500);


            }
        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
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
        if (textFields.length > 1) {

            // Blur triggers save call; wait for it to complete, then merge.
            setTimeout(() => {
                appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
                splitSegment();
            }, 500);

            closeModal();
        } else {
            setSnackBarOpen(true);
        }
    };

    const handleKeyDown = (e: any) => {
        if (e.key === 'Enter' && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {

            // To remove Chunk with <br> in it.
            const splittedChunks: any = document.getElementsByClassName('chunks');
            if (splittedChunks) {
                setTimeout(() => {
                    Array.from(splittedChunks).forEach((chunk: any) => {
                        if (chunk.innerHTML.trim() === '<br>') {
                            chunk.remove();
                        }
                    });
                }, 0);
            }
        }
        // Allow only left and right arrow keys
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            return; // Allow default behavior
        }
        else {
            e.preventDefault();
        }
    };

    const toText = (str: string) => str.replace(/<br\s*\/?>/gi, '\n');
    const handleKeyUp = (e: any) => {
        const splittedChunks: any = document.getElementsByClassName('chunks');

        if (splittedChunks) {
            const splitArray = Array.from(splittedChunks).map((chunk: any) => {
                let innerHTML = chunk.innerHTML;

                // Create a temporary DOM element to manipulate the innerHTML
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = innerHTML;

                // Convert NodeList to an array to avoid live collection issues
                const imgTags = Array.from(tempDiv.getElementsByTagName('img'));

                // Replace all img tags with their alt values
                imgTags.forEach(img => {
                    const altText = img.alt;
                    img.replaceWith(document.createTextNode(altText));
                });

                return toText(tempDiv.innerHTML);
            });

            setTextFields(splitArray);
        }
    }

    const handleSelection = () => {
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed) {
            selection.removeAllRanges();
        }
    }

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

                        <Box
                            contentEditable={true}
                            suppressContentEditableWarning={true}
                            className={classes.splitText}
                            onKeyDown={(e: any) => handleKeyDown(e)}
                            onKeyUp={(e: any) => handleKeyUp(e)}
                            onContextMenu={(e: any) => e.preventDefault()}
                            onSelect={() => handleSelection()}
                            onDrop={(e) => e.preventDefault()}
                        >
                            <div
                                className={`${classes.splittedChunks} chunks`}
                                dangerouslySetInnerHTML={{
                                    __html: renderTags(selectedObj?.selectedRow.source, true).replace(/<meta[^>]+>/g, ""),
                                }}
                            />
                        </Box>

                        <Snackbar className={classes.snackBarStyles} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={snackBarOpen}
                            autoHideDuration={3000} onClose={handleSnackBarClose}>
                            <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
                                {t('editorMenu.singleSplitAlert')}
                            </Alert>
                        </Snackbar>
                    </Box>

                    <Box className={classes.splitModalFooter}>
                        <Button variant="contained" color="primary" onClick={handleSplit}>
                            Split
                        </Button>
                    </Box>
                </Box>
            </Modal >

            <CustomSnackbar
                error={gqlError}
                open={gqlErrorSnackBar}
                onClose={handleErrorSnackBarClose}
            />
        </Box >
    )
}