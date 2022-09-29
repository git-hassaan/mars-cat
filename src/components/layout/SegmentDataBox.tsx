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
} from "@material-ui/core";
import { TabPanel, a11yProps } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "../../pages/home/HomeStyles";
import { MessageBox } from "src/components";
import { IAppState, } from "src/interfaces";
import { withStyles, Theme } from "@material-ui/core/styles";

interface IProps {
    appState: IAppState;
    appDispatch: Function;
    toggle: any;
    setToggle: Function;
}
const SegmentDataBox = ({ appState, appDispatch, toggle, setToggle }: IProps) => {
    const classes = useStyles();
    const [value, setValue] = useState("tm");
    const [input, setInput] = useState("");
    const [tmData, setTmData]: any = useState({
        from: "TM name",
        contributer: "Translator's name",
        lastModified: "2021-06-17 10:23:20",
        data: [
            {
                id: "0",
                source: "往开来 携手共谱合作新篇章",
                status: "100%",
                target: "New Chapter in China-CEEC Cooperation",
            },
            {
                id: "1",
                source: "凝心力 携手共谱合作新篇章",
                status: "101%",
                target:
                    "Keeping the Momentum for a New Chapter in China-CEEC Cooperation",
            },
            {
                id: "2",
                source: "凝心聚力，继往开来 携手共谱合",
                status: "80%",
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
                status: "100%",
                target:
                    "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
            }
        ]
    });
    const [qlData, setQlData]: any = useState(

        [
            {
                id: 0,
                link: "Translator's name",
                message: "这是一个提问/ 施同會、三入直大軍術、身內來，居體都作月境如得。門樂最服不出力打 元？約沒場著；府致化法我且給細老夫地現聽是傳好哥情值？是感內我……制化英國人只不，一體不會上風大看什高行系土都生病事精高有戲？說過在身、一傷。",
                date: "2021.07.13 11:20:43",
                user:
                    "自己的用户名",
            },
            {
                id: 1,
                link: "Translator's name",
                message: "这是一个提问/ 施同會、三入直大軍術、身內來，居體都作月境如得。門樂最服不出力打 元？約沒場著；府致化法我且給細老夫地現聽是傳好哥情值？是感內我……制化英國人只不，一體不會上風大看什高行系土都生病事精高有戲？說過在身、一傷。",
                date: "2021.07.13 11:20:43",
                user:
                    "自己的用户名",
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
                status: "100%",
                target:
                    "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
            }
        ]
    });
    const [tbSource, setTbSource]: any = useState("");
    const [tbTarget, setTbTarget]: any = useState("");
    const [isEdit, setEdit] = React.useState(false);
    const [editId, setEditId] = React.useState();

    useEffect(() => {
        setValue(toggle);
    }, [toggle]);

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: '#494949',
            border: '1px solid #E0E0E0',
            fontSize: 12,
            margin: '2px 0'
        },
    }))(Tooltip);

    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////          MAIN WORK           ///////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const handleInputChange = (e: any) => {
        setInput(e.target.value);
        console.log(input, "Query Log Input Change")
    };

    const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
        setValue(newValue);
        setToggle(newValue);
    };

    const addRow = () => {
        const table: any = document?.getElementById("tb");
        if (table && tbSource !== "" && tbTarget !== "") {
            const temp = tbData.data;

            temp.push({
                source: tbSource,
                status: "80%",
                target: tbTarget,
            });
            tbData.data = temp;
            setTbSource("");
            setTbTarget("");
        }
    };
    const handleClick = (e: any, row: any) => {
        if (row && e.detail === 2) {
            appDispatch({
                type: "TM",
                payload: row,
            });
        } else {
            console.log("Not Fatal Error");
        }
    };

    const handleAdd = () => {
        const newData = input;
        setInput(newData);
        console.log(newData, "New DATA");

        const temp = qlData;

        let id = qlData;

        if (isEdit) {
            let temp1 = qlData;
            temp1.data.forEach((element: any) => {
                if (element.id === editId) {
                    element.message = input;
                    setEdit(false)
                }
            });
            setQlData(temp1);
            setInput("");
        } else {
            temp.push({
                id: qlData.length + 1,
                date: "80%",
                message: input,
                user: "Hamid"
            });
            console.log(id, "add id")
            qlData.data = temp;
            setInput("");
        }
    }

    const handleEdit = (i: any) => {
        let temp = qlData;

        temp.forEach((element: any) => {
            if (element.id === i) {
                setInput(element.message);
                setEdit(true);
                setEditId(i);
            }
        });
    };

    const handleDelete = (id: any) => {
        // const temp = machineData;
        // let temp1: any = [];
        // temp[2].data.forEach((element: any) => {

        //     temp1 = temp[2].data.filter((item: any) => item.id !== id);


        //     setMachineData(...machineData, machineData[2] = temp1);
        //     console.log(temp, 'temmpp')
        // });


        var myNewArray = qlData.filter((item: any) => item.id !== id);
        console.log(id, "delete id")
        setQlData(myNewArray);
        console.log("myNewArray ===> ", myNewArray);

        // setMachineData((element: any) => {
        //     let newState = element[2].data.filter((item: any) => item.id !== id);
        //     element[2].data = newState;
        //     return element;
        // })
        // console.log(machineData, 'elllll');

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
                                <Table>
                                    <TableBody>
                                        {
                                            tmData.data.map((row: any, index: number) => (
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
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box fontSize={12} mt={1.5}>
                                <Box>From: {tmData.from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {tmData.contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {tmData.lastModified}
                                </Box>
                            </Box>
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="tb">
                        <>
                            <Box
                                className={classes.tbFields}
                                display="flex"
                                justifyContent="space-between"
                                position="relative"
                                mb={2}
                            >
                                <Box
                                    width="calc(100% - 72px)"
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
                                        placeholder="Source Term"
                                        value={tbTarget}
                                        onChange={(e) => setTbTarget(e.target.value)}
                                    />
                                </Box>
                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    onClick={() => addRow()}
                                    disableElevation
                                >
                                    Add
                                </Button>
                            </Box>
                            <TableContainer>
                                <Table id="tb">
                                    <TableBody>
                                        {tbData.data.map((row: any, index: number) => (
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
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box fontSize={12} mt={1.5}>
                                <Box>From: {tbData.from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {tbData.contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {tbData.lastModified}
                                </Box>
                            </Box>
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="mt">
                        <>
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        {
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
                                            ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box fontSize={12} mt={1.5}>
                                <Box>From: {mtData.from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {mtData.contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {mtData.lastModified}
                                </Box>
                            </Box>
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="query">
                        <>
                            <Box mb={1} display="flex" justifyContent="space-between">
                                <Typography className={classes.boxTitle}>Query Log</Typography>
                                <Tooltip title="https://www.marscat.ai/project/questions?id=20210712103">
                                    <Typography className={`${classes.copyLink} clickable_icon`}>
                                        Copy Link{" "}
                                        <Icons.LinkOutlinedIcon style={{ marginLeft: 7 }} />
                                    </Typography>
                                </Tooltip>
                            </Box>
                            <Box>

                                <TextField
                                    className={classes.queryField}
                                    label="Enter query log"
                                    multiline
                                    minRows={6}
                                    // rows={6}
                                    fullWidth
                                    variant="outlined"
                                    onChange={(e) => handleInputChange(e)}
                                    value={input}
                                />

                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    className={classes.addQueryBtn}
                                    disableElevation
                                    onClick={handleAdd}
                                >
                                    Add
                                </Button>
                            </Box>
                            <Box py={4}>
                                <Divider />
                            </Box>
                            {
                                qlData.map((val: any, idx: number) => (
                                    <MessageBox key={idx}
                                        id={val.id} date={val.date} message={val.message} user={val.user} handleEdit={handleEdit} handleDelete={handleDelete} />
                                ))}
                        </>
                    </TabPanel>
                </Box>
            </Paper>
        </Box>
    );
};

export default React.memo(SegmentDataBox);
