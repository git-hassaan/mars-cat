import React, { useState, useEffect, useRef } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Box,
    Typography,
    TextField,
    Button,
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Avatar,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Snackbar,
    Divider,
    CircularProgress,
} from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";

import { TabPanel } from "src/material-ui";
import * as Icons from "src/material-ui";
import { IAppState } from "src/interfaces";
import { t } from "i18next";
import { LightTooltip } from "../header/HeaderStyles";
import AddIcon from '@material-ui/icons/Add';
import RemoveIcon from '@material-ui/icons/Remove';
import { diffChars, diffWords } from "diff";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import CREATE_SINGLE_TERM_BASE from "src/helpers/mutations/createSingleTermBase";
import SEGMENT_TRANSLATIONS from "src/helpers/queries/GetSegmentTranslations";
import DELETE_TERM_BASE_DETAIL from "src/helpers/mutations/deleteTermBaseDetail";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import { useLazyQuery, useMutation } from "@apollo/client";
import { Alert } from "@material-ui/lab";
import { renderTags } from "src/helpers";
import MessageIcon from '@material-ui/icons/Message';
import { getSavedCaretRange } from "src/helpers/custom-hooks/handleCursorPosition";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    headerData: any;
    expanded: any;
    height: any;
    tbRowData: any;
    actionState: any;
    isNumber: any;
    setIsNumber: any;
    recallTM: any;
}

const TmTb = ({ value, appState, appDispatch, headerData, expanded, height, tbRowData, actionState, isNumber, setIsNumber, recallTM }: IProps) => {
    const classes = useStyles();

    const { selectedObj } = useSelectedObj();
    const [selectedRow, setSelectedRow] = useState(selectedObj?.selectedRow)

    const [isLoadingTM, setIsLoadingTM] = React.useState(false);

    const [expanded1, setExpanded]: any = useState(true);

    const [translationData, setTranslationData]: any = useState([]);


    const [tbSource, setTbSource]: any = useState("");
    const [tbTarget, setTbTarget]: any = useState("");
    const [tbComment, setTbComment]: any = useState("");

    const [recall, setRecall]: any = useState(false);

    const [tbSourceMismatch, setTbSourceMismatch]: any = useState(false);

    const [showConfirm, setShowConfirm] = React.useState(false);
    const [removeTbId, setRemoveTbId]: any = useState(null);

    const [tbPlaceCursor, setTbPlaceCursor] = useState(false);

    const [state, setState]: any = useState({
        vertical: 'top',
        horizontal: 'center',
    });

    const { vertical, horizontal }: any = state;
    const abortControllerRef: any = useRef(null); // Reference for AbortController

    const debounceTimeoutRef: any = useRef(null); // Reference for debouncing

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    const parseEngines = () => {
        let sameLanguageEngines = headerData?.engines?.filter((itm: any) => (itm.sl == headerData?.sl?.code && itm.tl == appState.selectedLanguage));
        let engines = sameLanguageEngines.find((itm: any) => itm?.engines?.length > 0)?.engines || [];
        let parsedEngines = [];

        for (let i = 0; i < engines?.length; i++) {
            parsedEngines.push({ name: engines[i] });
        }
        return parsedEngines;
    };

    useEffect(() => {
        if (tbRowData.source !== "" && tbRowData.target !== "") {
            addRow("");
        }
    }, [tbRowData]);

    useEffect(() => {
        setIsLoadingTM(true);

        // Clear the debounce timeout
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }

        // Abort the previous GraphQL request if still ongoing
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create a new AbortController for the current focus
        const abortController = new AbortController();
        abortControllerRef.current = abortController;


        const fetchData = async (selectedRow: any) => {
            if (selectedRow) {
                let res = translationData.filter(function (item: any) {
                    if (item.id !== selectedRow?.id || item.language != appState.selectedLanguage)
                        return false;
                    return true;
                });

                let objectWithUnassignedTbId = res[0]?.data?.tBTranslation?.find((item: any) => !item.tbId);

                if ((res && res[0]) && (appState.isConfirmed == 0) && !objectWithUnassignedTbId) {
                    // Handle the case where conditions are met
                } else if (appState.isConfirmed !== 1) {
                    let sl = selectedRow?.sl;
                    let tl = selectedRow?.tl;
                    let source = selectedRow?.source;

                    //   setTranslationDataFlag(true);

                    if (tl && source || isNumber) {
                        await GetSegmentTranslations({
                            variables: {
                                segmentId: selectedRow?.id,
                                sourceText: source,
                                projectId: headerData?.id,
                                tl: appState.selectedLanguage,
                                sl: headerData?.sl?.code,
                                engines: parseEngines(),
                                isTrackOn: actionState.trackChanges
                            },
                            context: {
                                fetchOptions: {
                                    signal: abortController.signal,
                                },
                            },
                        });

                        if (appState.isConfirmed == 2) {
                            appDispatch({ type: "CONFIRM_BIT_UPDATE", payload: 0 });
                        }
                    }
                }
            }
        };

        debounceTimeoutRef.current = setTimeout(() => {
            const isEmpty = (obj: any) => !obj || Object.keys(obj).length === 0;
            const selectedThing = !isEmpty(selectedObj?.selectedRow) ? selectedObj.selectedRow : appState.data[0];
            fetchData(selectedThing);
        }, 500);

    }, [selectedObj?.selectedRow?.id, appState.selectedLanguage, appState.isConfirmed, recall, expanded, isNumber, recallTM]);

    useEffect(() => {
        const temp = appState.addNewTerm;
        if (temp.flag !== "") {
            setExpanded(true);
        }
        if (temp.flag === 's') {
            setTbSource(temp.text);
        }
        else if (temp.flag === 't') {
            setTbTarget(temp.text)
        }
    }, [appState.addNewTerm.text, appState.addNewTerm.expanded]);

    const focusSelectedSegment = () => {
        setTimeout(() => {
            const selectedSegment = document.getElementById('custom-editor' + selectedObj.selectedRow?.id);
            if (selectedSegment) {
                selectedSegment.focus();
                const range = document.createRange();
                const selection = window.getSelection();
                range.selectNodeContents(selectedSegment);
                range.collapse(false);
                selection?.removeAllRanges();
                selection?.addRange(range);
            }
        }, 100);
    }

    const [GetSegmentTranslations, { data, loading: translationDataLoading, error }] = useLazyQuery(
        SEGMENT_TRANSLATIONS,
        {
            fetchPolicy: 'no-cache',
            onCompleted: (data) => {
                if (data) {
                    let temp = translationData;
                    let id = selectedRow?.id;
                    let d = data?.getSegmentTranslations;
                    let qaReport = d.qaReport;

                    appDispatch({ type: 'SET_QA_REPORT', payload: qaReport });

                    if (d) {
                        setTranslationData([]);
                        //  setTranslationDataFlag(false);

                        let res = translationData.filter(function (item: any) {
                            return item.id === selectedRow?.id && item.language === appState.selectedLanguage;
                        });

                        temp = [];
                        temp.push({ id: id, data: d, language: appState.selectedLanguage });
                        setTranslationData(temp);

                        if (isNumber) {
                            // ✅ Find 100% match from TM translations
                            const exactMatch = d.tMTranslation?.find((tm: any) => tm.matchRate === "100%");

                            if (exactMatch) {
                                appDispatch({
                                    type: "TM",
                                    payload: {
                                        ...exactMatch,
                                        withTags: true,
                                        isTrackChanges: actionState.trackChanges,
                                    },
                                });
                            } else {
                                appDispatch({ type: 'COPY', payload: { data: appState.data, selectedObj } });
                            }
                            setIsNumber(false);
                        }

                        const hasTranslation = d.tMTranslation.length > 0 || d.tBTranslation.length > 0;
                        appDispatch({ type: 'SET_NOTIFICATIONS', payload: { type: "TM", status: hasTranslation } });
                    }
                }
                setIsLoadingTM(false);

                //Commented because issue is coming that cursor repositioning
                // focusSelectedSegment();
            }, onError: (error: any) => {
                // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
                focusSelectedSegment();
                if (error.name === "AbortError") {
                    console.log("Request aborted for row:", selectedRow?.id);
                } else {
                    console.error("Error fetching data:", error);
                }
                setIsLoadingTM(false);
            }
        }
    );

    const [deleteTermBaseDetail, { loading: deleteTermBase }] = useMutation(DELETE_TERM_BASE_DETAIL, {
        errorPolicy: 'all',
        onCompleted: (data: any) => {

        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const addRow = (flag: any) => {
        const table: any = document?.getElementById("tb");
        if (table && (flag === "" && tbRowData.source !== "" && tbRowData.target !== "") || (tbSource !== "" && tbTarget !== "" && selectedObj?.selectedRow?.sourcePlain.includes(tbSource))) {
            let temp = translationData;

            let tempArr: any = [];

            temp.forEach((item: any) => {
                if (item.id === selectedRow?.id) {

                    createTermBase({
                        variables: {
                            data: {
                                projectId: headerData?.id,
                                sl: headerData?.sl?.code,
                                tl: appState.selectedLanguage,
                                sourceTerm: flag === "" ? tbRowData.source : tbSource,
                                targetTerm: flag === "" ? tbRowData.target : tbTarget,
                                comment: flag === "" ? tbRowData.comment : tbComment,
                            }
                        }
                    });
                }
            });
            setTranslationData(tempArr);
            setTbSource("");
            setTbTarget("");
            setTbComment("");
            setTimeout(() => {
                setRecall(!recall);
            }, 500);
        }
        else {
            setTbSourceMismatch(true);
        }
    };

    const handleClick = (e: any, row: any) => {
        if (row && e.detail === 2) {

            const range = getSavedCaretRange();

            // Check if saved range exists AND is within this row
            if (
                !range ||
                !range.startContainer ||
                !document.getElementById(`custom-editor${selectedObj?.selectedRow.id}`)?.contains(range.startContainer)
            ) {
                setTbPlaceCursor(true);
                return;
            }

            setTimeout(() => {
                appDispatch({
                    type: "TM",
                    payload: { ...row, withTags: true, isTrackChanges: actionState.trackChanges },
                });
            }, 10);
            // TM, TB, MT Double click will reset
            setTimeout(() => {
                appDispatch({ type: "RESET_HISTORY" })
            }, 200);
        }
    };

    const handleTbDelete = () => {
        deleteTermBaseDetail({
            variables: { id: removeTbId }, // Assuming your mutation takes the id as a variable
        })
            .then((response) => {
                // Check the response for success, and update the state if needed
                if (response.data && response.data.deleteTermBaseDetail.status === 'ok') {
                    // Deletion was successful, update the state to reflect the changes
                    const updatedTranslationData = translationData.map((item: any) => {
                        if (item.id === selectedRow?.id) {
                            const updatedTBTranslation = item.data.tBTranslation.filter((row: any) => row.tbId !== removeTbId);
                            return { ...item, data: { ...item.data, tBTranslation: updatedTBTranslation } };
                        }
                        return item;
                    });

                    setTranslationData(updatedTranslationData);
                } else {
                    console.error('Failed to delete tBTranslation:', response.data?.deleteTermBaseDetail.error);
                }
            })
            .catch((error) => {
                // Handle any errors that occur during the mutation
                console.error('Error deleting tBTranslation:', error);
            });
        setShowConfirm(false);
    }

    const renderCustomTags = (text: string): string => {
        return text.replace(/\{([bius^_]+):\}(.*?)\{:\1\}/g, (_, tags, content) => {
            const tagMap: Record<string, string> = {
                b: 'strong',
                i: 'em',
                u: 'u',
                s: 's',
                '^': 'sup',
                '_': 'sub',
            };

            // Build nested HTML
            let result = content;
            for (const tag of [...tags].reverse()) {
                const htmlTag = tagMap[tag];
                if (htmlTag) {
                    result = `<${htmlTag}>${result}</${htmlTag}>`;
                }
            }
            return result;
        });
    };

    const markDifferencesInTM = (text: any, originalText: any) => {



        const normalizedText = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>');
        const normalizedOriginalText = originalText.replaceAll('&lt;', '<').replaceAll('&gt;', '>');

        const diff = diffChars(normalizedOriginalText, normalizedText);

        // Construct updated text while preserving original quotes
        const updatedText = diff.map((part: any) => {
            if (part.added) {
                const match = part.value.match(/['"‘’“”]/);
                return match?.length ? part.value : `<ins>${part.value}</ins>`;
            } else if (part.removed) {
                return `<del>${part.value}</del>`;
            } else {
                return part.value;
            }
        }).join('');

        // return updatedText;
        return updatedText
            .replace(/<(?!\/?(ins|del|br)\b)/g, '&lt;')
            .replace(/(?<!<\/?(ins|del|br))>/g, '&gt;');
    };


    const getLanguageStyle = (str: string) => {
        const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
            'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
        const lang = str?.split("-");
        if (lang && rightLang.find((item: any) => item === lang[0])) {
            const styl: any = { direction: 'rtl', textAlign: 'right', border: '1px solid red !important' };
            return styl;
        } else {
            const styl: any = { direction: 'ltr', textAlign: 'left' };
            return styl;
        }
    }

    const handleChangeIcon = () => {
        setExpanded((prevExpanded: any) => !prevExpanded);
    };

    const [createTermBase, { loading: loadingAddTermBase }] = useMutation(CREATE_SINGLE_TERM_BASE, {
        errorPolicy: 'all',

        onCompleted: (data: any) => {

        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const handleTbSourceMismatchClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setTbSourceMismatch(false);
    };

    const handlePlaceCursorClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setTbPlaceCursor(false);
    };

    const handleNo = () => {
        setShowConfirm(false);
    };

    function addTbScroll() {
        document?.querySelector('#tbId')?.scrollIntoView({
            behavior: 'smooth'
        });
    }

    const markXMLTags = (source: string) => {
        return source.replace(/(&lt;.*?&gt;)/g, '<span style="color:#f77d3d">$1</span>');
    };

    const matchedItem = translationData?.find(
        (item: any) => item.id === selectedRow?.id && item.language === appState.selectedLanguage
    );

    return (
        <TabPanel value={value} index="tmtb" >
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: "auto" }}>
                <>

                    <Box className={classes.tmTbBox}>
                        <Box display={'flex'} flexDirection={'row'} p={2} justifyContent={'space-between'}>

                            <Box flex={1}>
                                <Box mb='6px' mt='6px'>
                                    <Typography id="tabHeading" className={`${classes.tabHeading} panelFont`}>
                                        {t('segmentDataBox.translationMemory')}
                                    </Typography>
                                </Box>

                                {/* {!selectedObj?.selectedRow?.id &&
                                    <Box mb='6px' mt='6px'>
                                        <Typography className={classes.emptyTm}>
                                            Click on a Segment to view its Translation Memory!
                                        </Typography>
                                    </Box>
                                } */}
                                {isLoadingTM ?
                                    <Box style={{ minHeight: 200 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                                        <CircularProgress disableShrink />
                                    </Box>
                                    :
                                    <Box>
                                        <TableContainer>
                                            {/*{translationData && translationData.length>0 && JSON.stringify(translationData)}*/}
                                            {translationData && !isLoadingTM &&
                                                translationData.map((item: any, index: any) => {
                                                    if (item.id === selectedRow?.id && item.language == appState.selectedLanguage) {
                                                        return <Box key={index} maxHeight={'330px'}>
                                                            <Table className={classes.tableStyles}>
                                                                {/*parseInt(row?.matchRate.replace('%', '')) >= 70*/}
                                                                {item?.data?.tMTranslation.some((row: any) => 1 == 1) ? (
                                                                    item?.data?.tMTranslation && item?.data?.tMTranslation.map((row: any, index: any) =>
                                                                        <React.Fragment key={index}>
                                                                            {/*{parseInt(row?.matchRate.replace('%', '')) >= 70 ?*/}
                                                                            {row?.matchRate ?

                                                                                <TableBody className={classes.tableBody}>
                                                                                    <TableRow
                                                                                        style={{
                                                                                            display: 'flex',
                                                                                            justifyContent: 'center',
                                                                                            alignItems: 'flex-start'
                                                                                        }}
                                                                                        onClick={(e) => handleClick(e, row)}
                                                                                    >
                                                                                        <TableCell className={classes.statusCell}>
                                                                                            {row.matchRate == 'cMT' || row.matchRate == 'MT' ?
                                                                                                <>
                                                                                                    <Avatar
                                                                                                        className={`${classes.textStatus} ${row.matchRate == 'MT' ? 'at_primary' : ''}`}
                                                                                                        variant="square">
                                                                                                        {row.matchRate == 'cMT' ? 'MT' : row.matchRate}
                                                                                                    </Avatar>
                                                                                                </>
                                                                                                :
                                                                                                <>
                                                                                                    {parseInt(row.matchRate.replace('%', '')) >= 95 ?
                                                                                                        <Avatar
                                                                                                            className={`${classes.textStatus} bg_success`}
                                                                                                            variant="square">
                                                                                                            {row.matchRate}
                                                                                                        </Avatar>
                                                                                                        :
                                                                                                        <Avatar
                                                                                                            className={`${classes.textStatus} bg_status_light`}
                                                                                                            variant="square">
                                                                                                            {row.matchRate}
                                                                                                        </Avatar>
                                                                                                    }
                                                                                                </>
                                                                                            }

                                                                                        </TableCell>

                                                                                        <TableCell className={classes.translationCell}>

                                                                                            <Box style={{ ...getLanguageStyle(headerData?.sl?.code), width: '100%' }}>
                                                                                                <Typography component="div" className={`${classes.textStyles} panelFont`}
                                                                                                >
                                                                                                    <div
                                                                                                        className={classes.sourceText}
                                                                                                        dangerouslySetInnerHTML={{
                                                                                                            __html: renderTags(
                                                                                                                renderCustomTags(
                                                                                                                    markXMLTags(
                                                                                                                        markDifferencesInTM(row.sourceText, row.originalText)
                                                                                                                    )
                                                                                                                ),
                                                                                                                headerData?.sl?.code
                                                                                                            ),
                                                                                                        }}
                                                                                                    />
                                                                                                </Typography>
                                                                                            </Box>
                                                                                            <Box style={{ ...getLanguageStyle(appState.selectedLanguage), width: '100%' }}>
                                                                                                <LightTooltip
                                                                                                    title={t('segmentDataBox.pasteMatches') as any}
                                                                                                    placement="bottom"
                                                                                                    arrow
                                                                                                >
                                                                                                    <Box className={`${classes.textStyles} panelFont`}>
                                                                                                        <div className={classes.boldTarget}
                                                                                                            dangerouslySetInnerHTML={{
                                                                                                                __html: renderTags(markXMLTags(row.translatedText), appState.selectedLanguage),
                                                                                                            }}
                                                                                                        />
                                                                                                    </Box>
                                                                                                </LightTooltip>
                                                                                            </Box>

                                                                                            <LightTooltip
                                                                                                title={
                                                                                                    <React.Fragment>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}><b>{t('segmentDataBox.origin')}:</b> {row?.tmName}</Typography>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}><b>{t('segmentDataBox.updatedOn')}:</b> {row?.lastModified}</Typography>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}><b>{t('segmentDataBox.updatedBy')}:</b> {row?.contributor}</Typography>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}><b>{t('segmentDataBox.createdOn')}:</b> {row?.createdAt}</Typography>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}><b>{t('segmentDataBox.createdBy')}:</b> {row?.from}</Typography>
                                                                                                    </React.Fragment>
                                                                                                }
                                                                                                placement="bottom-end"
                                                                                                arrow
                                                                                            >
                                                                                                <Box className={classes.metaStyles}>
                                                                                                    <Box className={classes.metaText}>
                                                                                                        {row?.lastModified}
                                                                                                    </Box>

                                                                                                    <Box className={classes.metaText}>
                                                                                                        {row?.contributor}
                                                                                                    </Box>

                                                                                                    <Box className={classes.metaText}>
                                                                                                        {row?.tmName}
                                                                                                    </Box>
                                                                                                </Box>
                                                                                            </LightTooltip>

                                                                                        </TableCell>
                                                                                    </TableRow>
                                                                                </TableBody>

                                                                                : ''}
                                                                        </React.Fragment>
                                                                    ))
                                                                    : (<TableBody className={classes.tableBody}>
                                                                        <TableRow className={classes.tmRecord}>
                                                                            <TableCell className={classes.tmRecordCell}>
                                                                                No record found
                                                                            </TableCell>
                                                                        </TableRow>
                                                                    </TableBody>)}
                                                            </Table>
                                                        </Box>
                                                    }
                                                }
                                                )}
                                        </TableContainer>
                                    </Box>
                                }
                            </Box>

                            <Divider variant={'middle'} orientation={'vertical'} flexItem />

                            <Box flex={1}>
                                {(matchedItem?.data?.tBTranslation?.length > 0 || isLoadingTM || loadingAddTermBase) && (
                                    <Box maxHeight="330px" mb="6px" mt="6px">
                                        <Typography id="tabHeading" className={`${classes.tabHeading} panelFont`}>
                                            {t('segmentDataBox.termBase')}
                                        </Typography>
                                    </Box>
                                )}

                                {isLoadingTM || loadingAddTermBase ?
                                    <Box style={{ minHeight: !expanded1 ? 200 : 'auto' }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                                        <CircularProgress disableShrink />
                                    </Box>
                                    :
                                    <Box>
                                        <TableContainer>
                                            {
                                                translationData &&
                                                translationData.map((item: any, index: any) => {
                                                    if (item.id === selectedRow?.id && item.language == appState.selectedLanguage) {
                                                        return <Box key={index} maxHeight={'330px'}>
                                                            <Table id="tb" className={classes.tableStyles}>
                                                                {item?.data?.tBTranslation && item?.data?.tBTranslation.map((row: any, index: any) =>
                                                                    <span key={index}>
                                                                        {parseInt(row?.matchRate.replace('%', '')) >= 100 ?
                                                                            <TableBody className={classes.tableBody}>
                                                                                <TableRow
                                                                                    onClick={(e) => handleClick(e, row)}
                                                                                >
                                                                                    <TableCell className={classes.tbCell}>
                                                                                        <Box className={classes.tbContainer}>
                                                                                            <Box id="tbId" mb={2} className={classes.tbData}>
                                                                                                <Typography
                                                                                                    className={classes.tbSourceText}
                                                                                                    style={getLanguageStyle(headerData?.sl?.code)}
                                                                                                >
                                                                                                    <div
                                                                                                        dangerouslySetInnerHTML={{
                                                                                                            __html: renderTags(row.sourceText),
                                                                                                        }}
                                                                                                    />
                                                                                                </Typography>
                                                                                                <LightTooltip
                                                                                                    title={t('segmentDataBox.pasteMatches') as any}
                                                                                                    placement="bottom"
                                                                                                    arrow
                                                                                                >
                                                                                                    <Typography
                                                                                                        className={classes.tbTargetText}
                                                                                                        style={getLanguageStyle(selectedRow?.tl)}
                                                                                                    >
                                                                                                        <div
                                                                                                            dangerouslySetInnerHTML={{
                                                                                                                __html: renderTags(row.translatedText),
                                                                                                            }}
                                                                                                        />
                                                                                                    </Typography>
                                                                                                </LightTooltip>

                                                                                                <Box display={'flex'}>
                                                                                                    <Box
                                                                                                        className={classes.tbComment}>
                                                                                                        <LightTooltip
                                                                                                            title={
                                                                                                                <React.Fragment>
                                                                                                                    <Typography
                                                                                                                        className={classes.tooltipStyles}>{row.comment}</Typography>
                                                                                                                </React.Fragment>
                                                                                                            }
                                                                                                            placement="bottom-end"
                                                                                                            arrow
                                                                                                        >
                                                                                                            <MessageIcon
                                                                                                                style={{ color: row.comment !== "" ? '#3d80c3' : '#0000008a' }} className={classes.commentIcon} />
                                                                                                        </LightTooltip>
                                                                                                    </Box>
                                                                                                    {row.isOwner &&
                                                                                                        <Box display={'flex'}
                                                                                                            justifyContent={'center'}
                                                                                                            alignItems={'center'}>
                                                                                                            <IconButton
                                                                                                                className={classes.deleteIconButton}
                                                                                                                size="small"
                                                                                                                onClick={() => { setShowConfirm(true); setRemoveTbId(row.tbId) }}>
                                                                                                                <Icons.DeleteIcon
                                                                                                                    className={classes.commentIcon} />
                                                                                                            </IconButton>
                                                                                                        </Box>
                                                                                                    }
                                                                                                </Box>
                                                                                            </Box>

                                                                                            <Box className={classes.tbMeta}>
                                                                                                <Box mb={'2px'}>
                                                                                                    <Typography
                                                                                                        className={classes.tooltipStyles}>{t('segmentDataBox.origin')}: {row?.tbName}</Typography>
                                                                                                </Box>

                                                                                                <Box display={'flex'}>
                                                                                                    <Box mr={2}>
                                                                                                        <Typography
                                                                                                            className={classes.tooltipStyles}>{t('segmentDataBox.updatedBy')}: {row?.contributor}</Typography>
                                                                                                    </Box>

                                                                                                    <Typography
                                                                                                        className={classes.tooltipStyles}>{t('segmentDataBox.createdAt') as any}: {row?.lastModified}</Typography>
                                                                                                </Box>
                                                                                                {/* <Box className={classes.metaText}>
                                                                                        {row?.contributor}
                                                                                    </Box> */}
                                                                                            </Box>
                                                                                        </Box>
                                                                                    </TableCell>
                                                                                </TableRow>
                                                                            </TableBody>

                                                                            : ''}
                                                                    </span>
                                                                )}
                                                            </Table>
                                                        </Box>
                                                    }
                                                }
                                                )}
                                        </TableContainer>
                                    </Box>
                                }
                                <Accordion className={classes.addTerm} expanded={expanded1}>
                                    <AccordionSummary
                                        expandIcon={
                                            <Box>
                                                {expanded1 ? (
                                                    <>
                                                        <Icons.ExpandMoreIcon fontSize="medium" />
                                                    </>
                                                ) : (
                                                    <>
                                                        <Icons.ExpandMoreIcon fontSize="medium" />
                                                    </>
                                                )}
                                            </Box>
                                        }
                                        onClick={handleChangeIcon} // Move the onClick handler here
                                        aria-controls="panel1a-content"
                                        id="panel1a-header"
                                    >
                                        <Box>
                                            <Typography className={classes.tabHeading}>
                                                {t('segmentDataBox.addTermBase')}
                                            </Typography>
                                        </Box>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Box
                                            className={classes.tbFields}
                                            display="flex"
                                            justifyContent="space-between"
                                            position="relative"
                                            mb={1}
                                        >
                                            <Box
                                                width="100%"
                                                display="flex"
                                                justifyContent="space-between"
                                                flexDirection={'column'}
                                                mt={1}
                                            >
                                                <Box display={'flex'} alignItems={'center'} mb={'16px'}>
                                                    <Typography className={classes.feildLabel}>
                                                        {t('segmentDataBox.sourceTerm')}
                                                    </Typography>
                                                    <TextField
                                                        id="tbSource"
                                                        variant="outlined"
                                                        size="small"
                                                        placeholder={t('segmentDataBox.sourceTerm') as any}
                                                        value={tbSource}
                                                        onChange={(e) => setTbSource(e.target.value)}
                                                        className={classes.tbTextFeild}
                                                    />
                                                </Box>

                                                <Box display={'flex'} alignItems={'center'} mb={'16px'}>
                                                    <Typography className={classes.feildLabel}>
                                                        {t('segmentDataBox.targetTerm')}
                                                    </Typography>
                                                    <TextField
                                                        id="tbTarget"
                                                        variant="outlined"
                                                        size="small"
                                                        placeholder={t('segmentDataBox.targetTerm') as any}
                                                        value={tbTarget}
                                                        onChange={(e) => setTbTarget(e.target.value)}
                                                        className={classes.tbTextFeild}
                                                    />
                                                </Box>


                                                <Box display={'flex'} alignItems={'center'} mb={'16px'}>
                                                    <Typography className={classes.feildLabel}>
                                                        {t('segmentDataBox.comment')}
                                                    </Typography>
                                                    <TextField
                                                        variant="outlined"
                                                        size="small"
                                                        placeholder={t('segmentDataBox.comment') as any}
                                                        value={tbComment}
                                                        onChange={(e) => setTbComment(e.target.value)}
                                                        className={classes.tbTextFeild}
                                                    />
                                                </Box>

                                                <Button
                                                    size="small"
                                                    variant="contained"
                                                    color="primary"
                                                    onClick={() => {
                                                        addRow("flag");
                                                        addTbScroll()
                                                    }}
                                                    disableElevation
                                                    className={classes.tbAddBtn}
                                                    disabled={(tbSource === "" || tbTarget === "" || !selectedObj?.selectedRow?.id) ? true : false}
                                                >
                                                    {t('segmentDataBox.add') as any}
                                                </Button>

                                            </Box>
                                        </Box>

                                    </AccordionDetails>
                                </Accordion>
                            </Box>
                        </Box>

                        <Snackbar key={vertical + horizontal} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={tbSourceMismatch}
                            autoHideDuration={3000} onClose={handleTbSourceMismatchClose}>
                            <Alert className={classes.alertIcon} onClose={handleTbSourceMismatchClose} severity="success"
                                style={{ backgroundColor: "#F77D3D" }}>
                                {t('segmentDataBox.tbSourceNotFound')}
                            </Alert>
                        </Snackbar>

                        <CustomSnackbar
                            error={t('segmentDataBox.placeCurosr')}
                            open={tbPlaceCursor}
                            onClose={handlePlaceCursorClose}
                        />

                        {showConfirm && (
                            <Box>
                                <Dialog
                                    open={showConfirm}
                                    onClose={handleNo}
                                    aria-labelledby="alert-dialog-title"
                                    aria-describedby="alert-dialog-description"
                                    classes={{ paper: classes.paper }}
                                    className={classes.dialogBoxWrap}
                                    BackdropProps={{
                                        style: { backgroundColor: 'transparent', boxShadow: 'none' }
                                    }}
                                >
                                    <DialogTitle
                                        className={classes.dialogTitle}
                                        id="alert-dialog-title"
                                    >
                                        {t('qa.confirmDelete')}
                                    </DialogTitle>

                                    <DialogContent
                                        className={classes.dialogContent}
                                    >
                                        <DialogContentText id="alert-dialog-description">
                                            {t('verify.areYouSure')}
                                        </DialogContentText>
                                    </DialogContent>

                                    <DialogActions
                                        className={classes.dialogActions}
                                    >
                                        <Button
                                            onClick={() => handleTbDelete()}
                                            color="primary"
                                            variant="contained"
                                            autoFocus
                                        >
                                            {t('verify.yes')}
                                        </Button>
                                        <Button onClick={handleNo} autoFocus>
                                            {t('qa.no')}
                                        </Button>
                                    </DialogActions>
                                </Dialog>
                            </Box>
                        )}
                    </Box>
                </>
            </div>
        </TabPanel >
    );
};

export default React.memo(TmTb);


