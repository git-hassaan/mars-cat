import React, { useState, useEffect } from "react";
import {
    Box,
    RadioGroup,
    FormControlLabel,
    Radio,
    TextField,
    Button,
    Divider,
} from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";

import { TabPanel } from "src/material-ui";
import { IAppState } from "src/interfaces";
import { useLazyQuery, useMutation } from "@apollo/client";
import { t } from "i18next";
import { LightTooltip } from "../header/HeaderStyles";
import Snackbar, { SnackbarOrigin } from '@material-ui/core/Snackbar';
import { diffChars, diffWords } from "diff";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import CREATE_QUERY_LOG from "src/helpers/mutations/createQueryLog";
import ANSWER_QUERY_LOG from "src/helpers/mutations/answerQueryLog";
import ReplyIcon from '@material-ui/icons/Reply';
import MessageBox from "../message-box/MessageBox";
import GET_QUERY_LOGS from "src/helpers/queries/GetQueryLogs";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import { Alert } from "@material-ui/lab";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    headerData: any;
    expanded: any;
    height: any;
    toggle: any
    setToggle: any;
    qlInput: any;
    setQlInput: any;
    isEdit: any;
    setEdit: any;
}

const QueryLog = ({ value, appState, appDispatch, headerData, expanded, height, toggle, setToggle, qlInput, setQlInput, isEdit, setEdit }: IProps) => {
    const classes = useStyles();

    const {
        handleError,
    } = useErrorHandler();

    const { selectedObj } = useSelectedObj();
    const [selectedRow, setSelectedRow] = useState(selectedObj?.selectedRow)

    const [searchedId, setSearchedId] = React.useState();
    const [selectedService, setSelectedService] = useState('');


    const [qlData, setQlData]: any = useState([]);
    const [queryLogRecall, setQueryLogRecall]: any = useState(false);

    const [open, setOpen] = React.useState(false);

    const [state, setState]: any = useState({
        vertical: 'top',
        horizontal: 'center',
    });

    const { vertical, horizontal }: any = state;


    const [selectedValue, setselectedValue] = React.useState('all');


    const handleInputChange = (e: any) => {
        setQlInput(e.target.value);
        //(qlInput, "Query Log Input Change")
    };

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    let role: any = getQueryParam('role');


    const [createQueryLog, { loading: loadingPRESegments }] = useMutation(CREATE_QUERY_LOG, {
        errorPolicy: 'all',
        variables: {
            data: {
                projectId: headerData?.id,
                fileId: appState.selectedFile.id + "",
                tl: appState.selectedLanguage,
                service: appState.selectedService.code,
                segmentId: toggle.id ? toggle.id + "" : null,
                // segmentId: selectedObj?.selected ? selectedObj?.selectedRow?.id + "" : null,
                content: qlInput,
                role: role,
            }
        },
        onCompleted: (data: any) => {

        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const [answerQueryLog, { loading: loadingAnswerQueryLog }] = useMutation(ANSWER_QUERY_LOG, {
        errorPolicy: 'all',
        variables: {
            data: {
                questionId: searchedId,
                answer: qlInput,
                service: selectedService,
                role: role,
            }
        },
        onCompleted: (data: any) => {

        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const [GetQueryLogs] = useLazyQuery(
        GET_QUERY_LOGS,
        {
            fetchPolicy: 'no-cache',
            onCompleted: (data) => {
                if (data) {
                    let queryLog = data.getQueryLogs;

                    let dataRows = [];

                    for (let i = 0; i < queryLog.length; i++) {
                        dataRows.push({
                            id: queryLog[i].id,
                            segId: (selectedObj?.selected || queryLog[i].segmentId) ? queryLog[i].segmentId + "" : 0,
                            message: queryLog[i].content,
                            date: queryLog[i].createdAt,
                            service: queryLog[i].service,
                            user: queryLog[i].user,
                            role: queryLog[i].role,
                            link: "Translator's name",
                            isReply: 1,
                            reply: [],
                            answers: queryLog[i].answers,
                        });
                    }

                    appDispatch({ payload: dataRows.map((row) => row.segId), type: "SET_SEGMENT_ID" });
                    appDispatch({ type: 'SET_NOTIFICATIONS', payload: { type: "QL", status: dataRows.length > 0 } });
                    setQlData(dataRows);
                }
            }
        }
    );

    useEffect(() => {
        const fetchQueryLogs = async () => {
            // if (selectedObj?.selectedRow) {
            // let tl: any = selectedObj?.selectedRow?.tl;

            // if (tl) {
            await GetQueryLogs({
                variables: {
                    projectId: headerData?.id,
                    fileId: appState.selectedFile.id + "",
                    tl: appState.selectedLanguage,
                }
            });
            // }
            // }
        };
        if (appState?.selectedLanguage != null && Object.keys(appState?.selectedLanguage).length > 0) {
            fetchQueryLogs();
        }
    }, [selectedObj?.selectedRow, appState.selectedLanguage, queryLogRecall]);
    // }, [appState.selectedLanguage, queryLogRecall]);

    // useEffect(() => {
    //     setValue(toggle.seg);
    //     setQlInput("");
    //     setEdit(0);
    // }, [toggle.seg]);

    useEffect(() => {
        const topic = '?topic=' + encodeURIComponent('public-querylog/answer');
        const hubUrl = process.env.REACT_APP_MERCURE_ENDPOINT + '/.well-known/mercure';
        const eventSource = new EventSource(hubUrl + topic);
        eventSource.onmessage = function (event) {
            setQueryLogRecall((prevState: boolean) => !prevState);
        };
    }, []);

    useEffect(() => {
        setSelectedService(appState.selectedService.code)
    }, [appState.selectedService.code]);

    const handleAdd = () => {

        if (isEdit === 0) {
            createQueryLog();
            setToggle({ ...toggle, id: 0 })
        }
        else if (isEdit === 1) {
            answerQueryLog();
        }

        setQlInput("");
        setEdit(0);
        setTimeout(() => {
            setQueryLogRecall(!queryLogRecall);
        }, 500);
    }

    const handleReply = (id: any) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        let temp =
            setTimeout(() => {

                document.getElementById("qlText")?.focus();
                clearTimeout(temp);
            }, 500);

        setSearchedId(id);
        setEdit(1);
        setQlInput("");
    }

    const copyLink = () => {
        const link = window.location.origin + `/questions?id=${headerData?.id}`;

        navigator?.clipboard?.writeText(link).then(function () {
        }, function (err) {
            console.error('Async: Could not copy text: ', err);
        })
    }

    const handleAlertClick = (newState: SnackbarOrigin) => {
        setOpen(true);
        setState({ ...newState })
    };

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setselectedValue((event.target as HTMLInputElement).value);
    };

    const handleClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    const getSegmentCount = (id: any) => {
        const selectedSegment = appState.data.find((row: any) => row.id == id);
        if (selectedSegment && selectedSegment.key) {
            return selectedSegment.key
        } else {
            return 0;
        }
    }

    return (
        <TabPanel value={value} index="queryLog">
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: "auto" }}>
                <Box className={classes.queryBoxWrap}>
                    <Box p={3} width={'50%'} className={classes.queryBox}>

                        <TextField
                            id="qlText"
                            className={classes.queryField}
                            placeholder={t('segmentDataBox.enterQuery') as any}
                            multiline
                            minRows={4}
                            maxRows={4}
                            variant="outlined"
                            onChange={(e) => handleInputChange(e)}
                            value={qlInput}
                            inputRef={toggle.textInput}
                        // ref={ref}
                        />

                        <Box pt={2} pb={3} display={'flex'} justifyContent={'space-between'} alignItems={'center'} flexDirection={'row-reverse'}>
                            <Box>
                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    className={classes.addQueryBtn}
                                    disableElevation
                                    onClick={handleAdd}
                                    disabled={qlInput === "" ? true : false}
                                >
                                    {isEdit === 0 ? t('segmentDataBox.add') : t('common.reply')}
                                </Button>

                                <LightTooltip title={`Copy link and share now`}>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        className={classes.shareBtn}
                                        disableElevation
                                        onClick={() => { copyLink(); handleAlertClick({ vertical: 'bottom', horizontal: 'right' }) }}>
                                        <span className={classes.replyIcon}>
                                            <ReplyIcon />
                                        </span> Share
                                    </Button>
                                </LightTooltip>
                            </Box>

                            <Box>
                                <RadioGroup className={classes.radioWrapper} aria-label="gender" name="gender1"
                                    value={selectedValue} onChange={handleRadioChange}>
                                    <FormControlLabel className={classes.radioLabel} value="all"
                                        control={<Radio disableRipple size="small" />} label={t('segmentDataBox.all')} />
                                    <FormControlLabel className={classes.radioLabel} value="segments"
                                        control={<Radio disableRipple size="small" />} label={t('common.segments')} />
                                </RadioGroup>
                            </Box>
                        </Box>

                        <Snackbar key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={open}
                            autoHideDuration={2000} onClose={handleClose}>
                            <Alert className={classes.alertIcon} onClose={handleClose} severity="success"
                                style={{ backgroundColor: "#F77D3D", color: '#ffffff' }}>
                                {t('segmentDataBox.successAlert')}!
                            </Alert>
                        </Snackbar>
                    </Box>
                    <Divider variant={'middle'} orientation={'vertical'} flexItem />
                    <Box className={classes.sideBarScroll}>
                        <Box className={classes.qlBox}>
                            {qlData.map((val: any, index: number) => (
                                selectedValue === "all" ?
                                    <MessageBox
                                        key={index}
                                        segId={val?.segId}
                                        id={val.id}
                                        date={val.date}
                                        message={val.message}
                                        role={val.role}
                                        handleReply={handleReply}
                                        isReply={val.isReply}
                                        reply={val.reply}
                                        answers={val.answers}
                                        segmentCount={getSegmentCount(val.segId)}
                                    />
                                    :
                                    val.segId != 0 ?
                                        <MessageBox
                                            key={index}
                                            segId={val?.segId}
                                            id={val.id}
                                            date={val.date}
                                            message={val.message}
                                            role={val.role}
                                            handleReply={handleReply}
                                            isReply={val.isReply}
                                            reply={val.reply}
                                            answers={val.answers}
                                            segmentCount={getSegmentCount(val.segId)}
                                        /> : ''
                            ))
                            }
                        </Box>
                    </Box>
                </Box>
            </div>
        </TabPanel>
    );
};

export default React.memo(QueryLog);