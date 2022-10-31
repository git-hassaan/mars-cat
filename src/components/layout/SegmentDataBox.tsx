import React, { useEffect, useState } from "react";

import {
    AppBar,
    Box,
    Button,
    Divider,
    Paper,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Tabs,
    TextField,
    Tooltip,
    Typography,
    FormControlLabel,
    Radio,
    RadioGroup,
    Link,
    Avatar,
    IconButton
} from "@material-ui/core";
import { TabPanel, a11yProps } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "../../pages/home/HomeStyles";
import { MessageBox } from "src/components";
import { IAppState, ISegment, } from "src/interfaces";
import { withStyles, Theme } from "@material-ui/core/styles";
import Snackbar, { SnackbarOrigin } from '@material-ui/core/Snackbar';
import MuiAlert, { AlertProps } from '@material-ui/lab/Alert';
import MessageIcon from '@material-ui/icons/Message';
import DeleteIcon from '@material-ui/icons/Delete';
import { useLazyQuery } from "@apollo/client";
import SEGMENT_TRANSLATIONS from "src/helpers/queries/GetSegmentTranslations";

interface IProps {
    selectedRow: ISegment;
    appDispatch: Function;
    toggle: any;
    setToggle: Function;
}

function Alert(props: AlertProps) {
    return <MuiAlert elevation={6} variant="filled" {...props} />;
}

const SegmentDataBox = ({ selectedRow, appDispatch, toggle, setToggle }: IProps) => {
    const [GetSegmentTranslations, { data, error }] = useLazyQuery(
        SEGMENT_TRANSLATIONS
    );
    const classes: any = useStyles();
    const [value, setValue] = useState("tm");
    const [qlInput, setQlInput] = useState("");
    const [translationData, setTranslationData]: any = useState([]);
    const [translationDataFlag, setTranslationDataFlag]: any = useState(false);

    useEffect(() => {
        if (selectedRow) {
            let res = translationData.filter((item: any) => item.id === selectedRow.id);
            console.log('res ', res);
            if (res && res[0]) {

            } else {
                let tl = selectedRow?.tl;
                let source = selectedRow?.source;
                setTranslationDataFlag(true);
                if (tl && source) {
                    GetSegmentTranslations({
                        variables: {
                            sourceText: source,
                            tl: tl
                        }
                    });
                }


            }


        }
    }, [selectedRow,]);

    console.log(translationData, "TRANSLATION DATA")

    if (data) {
        console.log('getSegmentTranslations data ', data);
        let temp = translationData;
        let id = selectedRow.id;
        let d = data?.getSegmentTranslations;

        if (d && translationDataFlag === true) {
            setTranslationDataFlag(false);
            let res = translationData.filter((item: any) => item.id === selectedRow.id);
            console.log('res is ', res);
            if (res === undefined || res.length === 0) {
                temp.push({ id: id, data: d });
                setTranslationData(temp);
            }
        }
    }

    const [tmData, setTmData]: any = useState({
        from: "TM name",
        contributer: "Translator's name",
        lastModified: "2021-06-17 10:23:20",
        data: [
            {
                id: "0",
                source: "往开来 携手共谱合作新篇章",
                status: 100,
                target: "New Chapter in China-CEEC Cooperation",
            },
            {
                id: "1",
                source: "凝心力 携手共谱合作新篇章",
                status: 101,
                target:
                    "Keeping the Momentum for a New Chapter in China-CEEC Cooperation",
            },
            {
                id: "2",
                source: "凝心聚力，继往开来 携手共谱合",
                status: 80,
                target:
                    "Keeping up the Momentum and Working Together for a New Chapter in China",
            }
        ]
    });
    const [tbData, setTbData]: any = useState({
        from: "TM name",
        contributer: "Translator's name",
        lastModified: "2021-06-17 10:23:20",
        data: [
            {
                id: "0",
                source: "凝心聚力，继往开来 携手共谱合作新篇章",
                status: 100,
                target:
                    "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
                comment: "Comment Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation"
            }
        ]
    });
    const [qlData, setQlData]: any = useState(

        [
            {
                id: 0,
                // segId: 1,
                link: "Translator's name",
                message: "这是一个提问/ 施同會、三入直大軍術、身內來，居體都作月境如得。門樂最服不出力打 元？約沒場著；府致化法我且給細老夫地現聽是傳好哥情值？是感內我……制化英國人只不，一體不會上風大看什高行系土都生病事精高有戲？說過在身、一傷。",
                date: "2021.07.13 11:20:43",
                user:
                    "自己的用户名",
                isReply: 0,
                reply: []
            },
            {
                id: 1,
                // segId: 2,
                link: "Translator's name",
                message: "这是一个提问/ 施同會、三入直大軍術、身內來，居體都作月境如得。門樂最服不出力打 元？約沒場著；府致化法我且給細老夫地現聽是傳好哥情值？是感內我……制化英國人只不，一體不會上風大看什高行系土都生病事精高有戲？說過在身、一傷。",
                date: "2021.07.13 11:20:43",
                user:
                    "自己的用户名",
                isReply: 1,
                reply: []
            }

        ]
    );
    const [mtData, setMtData]: any = useState({
        id: "0",
        from: "TM name",
        contributer: "Translator's name",
        lastModified: "2021-06-17 10:23:20",
        data: [
            {
                source: "凝心聚力，继往开来 携手共谱合作新篇章",
                status: 100,
                target:
                    "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
            }
        ]
    });
    const [tbSource, setTbSource]: any = useState("");
    const [tbTarget, setTbTarget]: any = useState("");
    const [tbComment, setTbComment]: any = useState("");
    const [selectedValue, setselectedValue] = React.useState('all');
    const [isEdit, setEdit] = React.useState(0);
    const [commentId, setCommentId] = React.useState();
    const [open, setOpen] = React.useState(false);


    // const textInput: any = useRef(null);

    const handleAlertClick = (newState: SnackbarOrigin) => {
        setOpen(true);
        setState({ ...newState })
    };

    const handleClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    const [state, setState]: any = useState({
        vertical: 'top',
        horizontal: 'center',
    });

    const { vertical, horizontal }: any = state;


    useEffect(() => {
        setValue(toggle.seg);
        setQlInput("");
        setEdit(0);
    }, [toggle.seg]);

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: '#494949',
            border: '1px solid #E0E0E0',
            fontSize: 12,
            margin: '2px 0'
        },
        arrow: {
            "&::before": {
                backgroundColor: theme.palette.common.white,
                border: '1px solid #E0E0E0',
            }
        },
    }))(Tooltip);

    const handleInputChange = (e: any) => {
        setQlInput(e.target.value);
        console.log(qlInput, "Query Log Input Change")
    };

    const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
        setValue(newValue);
    };

    const addRow = () => {
        const table: any = document?.getElementById("tb");
        if (table && tbSource !== "" && tbTarget !== "") {
            const temp = tbData.data;

            temp.push({
                source: tbSource,
                status: "80",
                target: tbTarget,
                comment: tbComment,
            });
            tbData.data = temp;
            setTbSource("");
            setTbTarget("");
            setTbComment("");
        }
    };

    const handleClick = (e: any, row: any) => {
        if (row && e.detail === 2) {
            appDispatch({
                type: "TM",
                payload: row,
            });
        }
    };

    const handleAdd = () => {
        const newData = qlInput;
        setQlInput(newData);
        const temp = qlData;
        let id = qlData;

        if (isEdit === 1) {
            let temp1 = qlData;
            temp1.forEach((element: any) => {
                if (element.id === commentId) {
                    element.message = qlInput;
                    setEdit(0)
                }
            });
            setQlData(temp1);
            setQlInput("");
        }
        else if (isEdit === 0) {
            if (toggle?.id !== 0) {
                temp.push({
                    id: qlData.length + 1,
                    segId: toggle.id,
                    date: "2021.07.13 11:20:43",
                    message: qlInput,
                    user: "Hamid",
                    isReply: 0,
                    reply: []
                });
            }
            else {
                temp.push({
                    id: qlData.length + 1,
                    date: "2021.07.13 11:20:43",
                    message: qlInput,
                    user: "Hamid",
                    isReply: 0,
                    reply: []
                });
            }

            console.log(id, "add id")
            setQlData(temp);
            setQlInput("");
        }
        else if (isEdit === 2) {
            let temp1 = qlData;
            temp1.forEach((element: any) => {
                if (element.id === commentId) {
                    element.reply.push({
                        id: element.reply + 1,
                        date: "2021.07.13 11:20:43",
                        message: qlInput,
                        user: "Hamid",
                        parentId: element.id,
                        isReply: 0,

                    })
                }
            });
            setQlData(temp1);
            setQlInput("");
            setEdit(0);

        }
        setToggle({ seg: "query", id: 0 });
    }

    const handleEdit = (i: any) => {
        if (toggle.id !== 1) {
            setToggle({ seg: "query", id: toggle.id });
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        let temp2 =
            setTimeout(() => {
                document.getElementById("qlText")?.focus();
                clearTimeout(temp2);

            }, 500);

        let temp = qlData;
        temp.forEach((element: any) => {
            if (element.id === i) {
                setQlInput(element.message);
                setEdit(1);
                setCommentId(i);
            }
        });
    };

    const handleDelete = (id: any) => {
        var myNewArray = qlData.filter((item: any) => item.id !== id);
        console.log(id, "delete id")
        setQlData(myNewArray);
    }

    const handleReply = (id: any) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        let temp =
            setTimeout(() => {

                document.getElementById("qlText")?.focus();
                clearTimeout(temp);
            }, 500);

        setCommentId(id);
        setEdit(2);
        setQlInput("");
    }

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setselectedValue((event.target as HTMLInputElement).value);
    };

    const copyLink = () => {
        navigator?.clipboard?.writeText("https://www.marscat.ai/project/questions?id=20210712103").then(function () {
            console.log('Async: Copying to clipboard was successful!');
        }, function (err) {
            console.error('Async: Could not copy text: ', err);
        })
    }



    if (error && error?.message) {
        return <div>Error in segment Translation
            {error?.message}
        </div>
    }

    return (
        <Box height="100%">
            <Paper id="parent" className={classes.boxWrap} elevation={1}>
                <Box p={3}>
                    <AppBar
                        className={classes.segmentTabBar}
                        position="static"
                        color="default"
                    >
                        <Tabs
                            indicatorColor="primary"
                            textColor="primary"
                            value={value}
                            onChange={handleChange}
                        >
                            <Tab
                                value="tm"
                                label={
                                    <Box
                                        color="#00000099"
                                        fontSize="14px"
                                        fontFamily="Roboto Medium"
                                    >
                                        TM
                                    </Box>
                                }
                                wrapped
                                {...a11yProps("tm")}
                            />
                            <Tab
                                value="tb"
                                label={
                                    <Box
                                        color="#00000099"
                                        fontSize="14px"
                                        fontFamily="Roboto Medium"
                                    >
                                        TB
                                    </Box>
                                }
                                {...a11yProps("tb")}
                            />
                            <Tab
                                value="query"
                                label={
                                    <Box
                                        color="#00000099"
                                        fontSize="14px"
                                        fontFamily="Roboto Medium"
                                    >
                                        QUERY LOG
                                    </Box>
                                }
                                {...a11yProps("query")}
                            />
                            <Tab
                                value="mt"
                                label={
                                    <Box
                                        color="#00000099"
                                        fontSize="14px"
                                        fontFamily="Roboto Medium"
                                    >
                                        MACHINE TRANSLATION
                                    </Box>
                                }
                                {...a11yProps("mt")}
                            />
                        </Tabs>
                    </AppBar>
                    <TabPanel value={value} index="tm">
                        <>
                            <TableContainer>
                                <Table className={classes.tableStyles}>
                                    <TableBody className={classes.tableBody}>
                                        {translationData &&
                                            translationData.map((item: any) => {
                                                if (item.id === selectedRow.id) {
                                                    console.log("item ==>", item.data.tMTranslation.meta)
                                                    return <div>
                                                        {item?.data?.tMTranslation?.translation && item?.data?.tMTranslation?.translation.map((row: any, index: any) =>

                                                            <>
                                                                <TableRow
                                                                    key={index}
                                                                    onClick={(e) => handleClick(e, row)}
                                                                    className={classes.tblRow}
                                                                >
                                                                    <TableCell className={classes.tblCell}>
                                                                        {row.sourceText}
                                                                    </TableCell>
                                                                    <TableCell className={classes.tblStatusCell}>
                                                                        {row.status >= 95 ?
                                                                            <Avatar className={`${classes.textStatus} bg_success`} variant="square">
                                                                                {row.matchRate}
                                                                            </Avatar>
                                                                            :
                                                                            <Avatar className={`${classes.textStatus} bg_status_light`} variant="square">
                                                                                {row.matchRate}
                                                                            </Avatar>
                                                                        }
                                                                    </TableCell>
                                                                    <LightTooltip
                                                                        title="Paste matches: Double Click"
                                                                        placement="bottom"
                                                                        arrow
                                                                    >
                                                                        <TableCell className={classes.tblCell}>{row.translatedText}</TableCell>
                                                                    </LightTooltip>
                                                                </TableRow>
                                                                <TableRow className={classes.metaData}>
                                                                    <TableCell className={classes.metaWrapper}>
                                                                        <LightTooltip
                                                                            title={
                                                                                <React.Fragment>
                                                                                    <Typography className={classes.tooltipStyles}><b>Origin:</b> 6.5EN-CN Alibaba</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Updated on:</b> {item?.data?.tMTranslation?.meta?.lastModified}</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Updated by:</b> Amber.Lliuon</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Created on:</b> 8/12/2020 18:30:32</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Created by:</b> {item?.data?.tMTranslation?.meta?.from}</Typography>
                                                                                </React.Fragment>
                                                                            }
                                                                            placement="bottom-start"
                                                                            arrow
                                                                        >

                                                                            <Box className={classes.metaText}>
                                                                                {item?.data?.tMTranslation?.meta?.contributor}
                                                                            </Box>
                                                                        </LightTooltip>

                                                                        <Box className={classes.metaText}>
                                                                            {item?.data?.tMTranslation?.meta?.lastModified}
                                                                        </Box>
                                                                    </TableCell>
                                                                </TableRow>
                                                            </>




                                                        )}
                                                    </div>
                                                }
                                            }
                                            )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            {/* <Box fontSize={12} mt={1.5}>
                                <Box>From: {tmData.from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {tmData.contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {tmData.lastModified}
                                </Box>
                            </Box> */}
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="tb">
                        <>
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
                                >
                                    <TextField
                                        variant="outlined"
                                        size="small"
                                        placeholder="Source Term"
                                        value={tbSource}
                                        onChange={(e) => setTbSource(e.target.value)}
                                    />
                                    <TextField
                                        variant="outlined"
                                        size="small"
                                        placeholder="Target Term"
                                        value={tbTarget}
                                        onChange={(e) => setTbTarget(e.target.value)}
                                    />
                                </Box>

                            </Box>

                            <Box
                                className={classes.tbFields}
                                display="flex"
                                position="relative"
                                mb={2}
                            >
                                <Box
                                    width="100%"
                                    display="flex"
                                    justifyContent="space-between"
                                >
                                    <TextField
                                        variant="outlined"
                                        size="small"
                                        placeholder="Comment"
                                        value={tbComment}
                                        onChange={(e) => setTbComment(e.target.value)}
                                        style={{ width: "100%" }}
                                    />
                                </Box>

                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    onClick={() => addRow()}
                                    disableElevation
                                    style={{ marginLeft: '8px' }}
                                >
                                    Add
                                </Button>
                            </Box>

                            <TableContainer>
                                <Table id="tb" className={classes.tableStyles}>
                                    <TableBody className={classes.tableBody}>

                                        {translationData &&
                                            translationData.map((item: any) => {
                                                if (item.id === selectedRow.id) {
                                                    console.log("item ==>", item.data.tMTranslation.meta)
                                                    return <div>
                                                        {item?.data?.tMTranslation?.translation && item?.data?.tBTranslation?.translation.map((row: any, index: any) =>
                                                            <>
                                                                <TableRow
                                                                    key={index}
                                                                    onClick={(e) => handleClick(e, row)}
                                                                    className={classes.tblRow}
                                                                >
                                                                    <TableCell className={classes.tblCell}>
                                                                        {row.sourceText}
                                                                    </TableCell>
                                                                    <TableCell className={classes.tblStatusCell}>
                                                                        {console.log(row.status, "statuysssssssssss")}
                                                                        {parseInt(row.matchRate.replace('%', '')) >= 95 ?
                                                                            <Avatar className={`${classes.textStatus} bg_success`} variant="square">
                                                                                {row.matchRate}
                                                                            </Avatar>
                                                                            :
                                                                            <Avatar className={`${classes.textStatus} bg_status_light`} variant="square">
                                                                                {row.matchRate}
                                                                            </Avatar>
                                                                        }
                                                                    </TableCell>
                                                                    <LightTooltip
                                                                        title="Paste matches: Double Click"
                                                                        placement="bottom"
                                                                        arrow
                                                                    >
                                                                        <TableCell className={classes.tblCell}>{row.translatedText}</TableCell>
                                                                    </LightTooltip>
                                                                </TableRow>

                                                                <TableRow className={classes.metaData}>
                                                                    <TableCell className={classes.metaWrapper}>

                                                                        <LightTooltip
                                                                            title={
                                                                                <React.Fragment>
                                                                                    <Typography className={classes.tooltipStyles}><b>Origin:</b> {item?.data?.tBTranslation?.meta?.from}</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Updated by:</b>  {item?.data?.tBTranslation?.meta?.contributor}</Typography>
                                                                                    <Typography className={classes.tooltipStyles}><b>Created at:</b>  {item?.data?.tBTranslation?.meta?.lastModified}</Typography>
                                                                                </React.Fragment>
                                                                            }
                                                                            placement="bottom-start"
                                                                            arrow
                                                                        >
                                                                            <Box className={classes.metaText}>
                                                                                {item?.data?.tBTranslation?.meta?.contributor}
                                                                            </Box>
                                                                        </LightTooltip>

                                                                        <Box display={'flex'}>
                                                                            <Box display={'flex'} justifyContent={'center'} alignItems={'center'}>
                                                                                <LightTooltip
                                                                                    title={
                                                                                        <React.Fragment>
                                                                                            <Typography className={classes.tooltipStyles}>{row.comment}</Typography>
                                                                                        </React.Fragment>
                                                                                    }
                                                                                    placement="bottom-end"
                                                                                    arrow
                                                                                >
                                                                                    <MessageIcon className={classes.commentIcon} />
                                                                                </LightTooltip>
                                                                            </Box>

                                                                            <Box mr={'4px'} display={'flex'} justifyContent={'center'} alignItems={'center'}>
                                                                                <IconButton className={classes.deleteIconButton} size="small">
                                                                                    <DeleteIcon className={classes.commentIcon} />
                                                                                </IconButton>
                                                                            </Box>
                                                                        </Box>

                                                                    </TableCell>
                                                                </TableRow>
                                                            </>
                                                        )}
                                                    </div>
                                                }
                                            }
                                            )}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                        </>
                    </TabPanel>
                    <TabPanel value={value} index="mt">
                        <>
                            <TableContainer>
                                <Table className={classes.tableStyles}>
                                    <TableBody className={classes.tableBody}>


                                        {translationData &&
                                            translationData.map((item: any, index: any) => {
                                                if (item.id === selectedRow.id) {

                                                    return <div>
                                                        {item?.data?.machineTranslation &&
                                                            <TableRow
                                                                key={index}
                                                                onClick={(e) => handleClick(e, item?.data?.machineTranslation)}
                                                                className={classes.tblRow}
                                                            >
                                                                <TableCell className={classes.tblCell}>
                                                                    {item?.data?.machineTranslation.sourceText}
                                                                </TableCell>

                                                                <TableCell className={classes.tblStatusCell}>
                                                                    {parseInt(item?.data?.machineTranslation.matchRate.replace('%', '')) >= 95 ?
                                                                        <Avatar className={`${classes.textStatus} bg_success`} variant="square">
                                                                            {item?.data?.machineTranslation.matchRate}
                                                                        </Avatar>
                                                                        :
                                                                        <Avatar className={`${classes.textStatus} bg_status_light`} variant="square">
                                                                            {item?.data?.machineTranslation.matchRate}
                                                                        </Avatar>
                                                                    }
                                                                </TableCell>

                                                                <LightTooltip
                                                                    title="Paste matches: Double Click"
                                                                    placement="bottom"
                                                                    arrow
                                                                >
                                                                    <TableCell className={classes.tblCell}>
                                                                        {item?.data?.machineTranslation.translatedText}
                                                                    </TableCell>
                                                                </LightTooltip>
                                                            </TableRow>
                                                        }
                                                    </div>
                                                }
                                            }
                                            )}


                                        {/* {
                                            mtData.data.map((row: any, index: number) => (
                                                <TableRow
                                                    key={index}
                                                    onClick={(e) => handleClick(e, row)}
                                                >
                                                    <TableCell style={{ width: "42%" }}>
                                                        {row.source}
                                                    </TableCell>
                                                    <TableCell align="center" style={{ minWidth: 60 }}>
                                                        {row.status}
                                                    </TableCell>
                                                    <LightTooltip
                                                        title="Paste matches: Double Click"
                                                        placement="bottom"
                                                        arrow
                                                    >
                                                        <TableCell>{row.target}</TableCell>
                                                    </LightTooltip>
                                                </TableRow>
                                            ))} */}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            {/* <Box fontSize={12} mt={1.5}>
                                <Box>From: {mtData.from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {mtData.contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {mtData.lastModified}
                                </Box>
                            </Box> */}
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="query">
                        <>
                            <Box mb={1} display="flex" justifyContent="space-between">
                                <Typography className={classes.boxTitle}>Query Log</Typography>
                                <Tooltip title="https://www.marscat.ai/project/questions?id=20210712103">
                                    <Link onClick={() => { copyLink(); handleAlertClick({ vertical: 'bottom', horizontal: 'right' }) }} className={`${classes.copyLink} clickable_icon`}>
                                        Copy Link{" "}
                                        <Icons.LinkOutlinedIcon style={{ marginLeft: 7 }} />
                                    </Link>
                                </Tooltip>
                                <Snackbar key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={open} autoHideDuration={2000} onClose={handleClose}>
                                    <Alert className={classes.alertIcon} onClose={handleClose} severity="success" style={{ backgroundColor: "#F77D3D" }}>
                                        Shared link copied successfully!
                                    </Alert>
                                </Snackbar>
                            </Box>
                            <Box>
                                <TextField
                                    id="qlText"
                                    className={classes.queryField}
                                    label="Enter query log"
                                    multiline
                                    minRows={6}
                                    // rows={6}
                                    variant="outlined"
                                    onChange={(e) => handleInputChange(e)}
                                    value={qlInput}
                                    inputRef={toggle.textInput}
                                // ref={ref}
                                />

                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    className={classes.addQueryBtn}
                                    disableElevation
                                    onClick={handleAdd}
                                    disabled={qlInput === "" ? true : false}
                                >
                                    {isEdit === 0 ? "Add" : (isEdit === 1) ? "Update" : "Reply"}
                                </Button>
                            </Box>
                            <Box py={4}>
                                <Divider />
                            </Box>
                            <Box marginBottom={'6px'}>
                                <RadioGroup className={classes.radioWrapper} aria-label="gender" name="gender1" value={selectedValue} onChange={handleRadioChange}>
                                    <FormControlLabel className={classes.radioLabel} value="all" control={<Radio size="small" />} label="All" />
                                    <FormControlLabel className={classes.radioLabel} value="segments" control={<Radio size="small" />} label="Segments" />
                                </RadioGroup>
                            </Box>
                            <Box className={classes.qlBox}>
                                {qlData.map((val: any, idx: number) => (
                                    selectedValue === "all" ?
                                        <MessageBox
                                            key={idx}
                                            segId={val?.segId}
                                            id={val.id}
                                            date={val.date}
                                            message={val.message}
                                            user={val.user}
                                            handleEdit={handleEdit}
                                            handleDelete={handleDelete}
                                            handleReply={handleReply}
                                            isReply={val.isReply}
                                            reply={val.reply}
                                        />
                                        :
                                        val.segId ?
                                            <MessageBox
                                                key={idx}
                                                segId={val?.segId}
                                                id={val.id}
                                                date={val.date}
                                                message={val.message}
                                                user={val.user}
                                                handleEdit={handleEdit}
                                                handleDelete={handleDelete}
                                                handleReply={handleReply}
                                                isReply={val.isReply}
                                                reply={val.reply}
                                            /> : ''
                                ))
                                }
                            </Box>
                        </>
                    </TabPanel>
                </Box>
            </Paper >
        </Box >
    );
};

export default React.memo(SegmentDataBox);