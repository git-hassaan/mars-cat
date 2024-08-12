import React, { useState, useEffect } from "react";
import {
    Box,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer,
    CircularProgress,
} from "@material-ui/core";
import useStyles from './BottomBarStyles';
import { TabPanel } from "src/material-ui";
import { IAppState } from "src/interfaces";
import { useTranslation } from "react-i18next";
import { useMutation } from '@apollo/client';

import { useLazyQuery } from "@apollo/client";
import GET_COMMENTS from "src/helpers/queries/GetComments";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import { renderTags } from "src/helpers";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    expanded: any;
    setSearchedId: Function;
}

const Comments = ({ value, appState, appDispatch, expanded, setSearchedId }: IProps) => {
    const classes = useStyles();
    const { t } = useTranslation();
    const [comments, setComments]: any = useState([]);

    const [GetComments, { data, loading: loadingCommentsTab, error }] = useLazyQuery(
        GET_COMMENTS, {
        fetchPolicy: 'no-cache',
        onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    //  GetComments API Call
    useEffect(() => {

        if (expanded && value === "comments") {
            let id = getQueryParam('projectId');
            let fileId = getQueryParam('fileId');
            let tl = getQueryParam('tl');
            let startVal = getQueryParam('start');
            let endVal = getQueryParam('end');

            let start = null;
            let end = null;

            if (startVal && typeof startVal !== "undefined") {
                start = parseInt(startVal, 10);
            }
            if (endVal && typeof endVal !== "undefined") {
                end = parseInt(endVal, 10);
            }

            if (tl && fileId && id) {
                GetComments({
                    variables: {
                        id: appState?.selected || appState.selectedRow?.id || 0,
                        projectId: id,
                        fileId: parseInt(fileId),
                        tl: tl ? tl : "",
                        start: start,
                        end: end
                    }
                });
            }
        }
    }, [appState.selectedLanguage, expanded, value, appState.selected, appState.selectedRow.id]);

    useEffect(() => {
        if (data) {
            let dataRows = [];
            let comments = data?.getComments;
            for (let i = 0; i < comments.length; i++) {
                dataRows.push({
                    id: comments[i].id,
                    key: comments[i].key,
                    comment: comments[i].comment,
                    source: comments[i].sourceText,
                });
            }
            setComments(dataRows);
        }
    }, [data])

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };
    const handleClick = (e: any, comment: any) => {
        // Search for and display the segment related to the verification error
        if (appState.data.length === 1 && appState.data[0]?.id === comment.id) {
            return
        }
        setSearchedId(comment?.id)
        // setcurretPage(1);
        // setTempPage(1);
        // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
        // appDispatch({ type: "FILTERS", payload: { queryExecute: true, source: comment.source, target: "", case: true, isEmpty: (appState.hitSearchFilters == 1) } });
    }

    const CustomNoRowsOverlay = () => {
        return (
            <div style={{ marginTop: '30px' }} className={classes.noRecordFoundContainer}>
                <svg
                    aria-hidden
                    focusable="false"
                >
                    <g fill="none" fillRule="evenodd">
                        <g transform="translate(24 31.67)">
                            <ellipse
                                className="ant-empty-img-5"
                                cx="67.797"
                                cy="106.89"
                                rx="67.797"
                                ry="12.668"
                            />
                            <path
                                className="ant-empty-img-1"
                                d="M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z"
                            />
                            <path
                                className="ant-empty-img-2"
                                d="M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z"
                            />
                            <path
                                className="ant-empty-img-3"
                                d="M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z"
                            />
                        </g>
                        <path
                            className="ant-empty-img-3"
                            d="M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z"
                        />
                        <g className="ant-empty-img-4" transform="translate(149.65 15.383)">
                            <ellipse cx="20.654" cy="3.167" rx="2.849" ry="2.815" />
                            <path d="M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z" />
                        </g>
                    </g>
                </svg>
                <Box sx={{ mt: 1 }}>Sorry! No Comments Found</Box>
            </div>
        );
    }

    return (
        <TabPanel value={value} index="comments">
            <>
                {comments.length === 0 ?
                    <CustomNoRowsOverlay /> :
                    loadingCommentsTab ?
                        <Box style={{ minHeight: 300 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                            <CircularProgress disableShrink />
                        </Box>
                        :
                        <TableContainer>
                            <Table className={classes.commentsTable}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('comments.seg')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('comments.details')}</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {comments.map((val: any, index: number) => (
                                        <TableRow onClick={(e: any) => handleClick(e, val)} key={val.key + index}>
                                            <TableCell>{val.key}</TableCell>
                                            <TableCell style={{ wordBreak: 'keep-all' }} dangerouslySetInnerHTML={{
                                                __html: renderTags(val.comment),
                                            }} />
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                }
            </>
        </TabPanel>
    );
};

export default React.memo(Comments);


