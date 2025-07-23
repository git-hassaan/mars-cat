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
import CustomNoRowsOverlay from "./CustomNoRowsOverlay";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    expanded: any;
    height: any;
    setSearchedId: Function;
}

const Comments = ({ value, appState, appDispatch, expanded, setSearchedId, height }: IProps) => {
    const classes = useStyles();
    const { t } = useTranslation();
    const [comments, setComments]: any = useState([]);
    const { selectedObj } = useSelectedObj();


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
                start = parseInt(startVal);
            }
            if (endVal && typeof endVal !== "undefined") {
                end = parseInt(endVal);
            }

            if (tl && fileId && id) {
                GetComments({
                    variables: {
                        id: selectedObj?.selected || 0,
                        projectId: id,
                        fileId: parseInt(fileId),
                        tl: tl ? tl : "",
                        start: start,
                        end: end
                    }
                });
            }
        }
    }, [appState.selectedLanguage, expanded, value, selectedObj?.selected, selectedObj?.selectedRow?.id]);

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
            appDispatch({ type: 'SET_NOTIFICATIONS', payload: { type: "REF", status: dataRows.length > 0 } });
        }
    }, [data])

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };
    const handleClick = (e: any, comment: any) => {
        if (appState.data.length === 1 && appState.data[0]?.id === comment.id) {
            return
        }
        setSearchedId(comment?.id)
    }

    return (
        <TabPanel value={value} index="comments">
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: "auto" }}>
                {comments.length === 0 ?
                    <CustomNoRowsOverlay height={height} /> :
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
            </div>
        </TabPanel>
    );
};

export default React.memo(Comments);


