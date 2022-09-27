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
}

const SegmentDataBox = ({ appState, appDispatch }: IProps) => {
    const classes = useStyles();
    const [value, setValue] = useState("tm");
    const [input, setInput] = useState("");
    const [machineData, setMachineData]: any = useState([]);
    const [tbSource, setTbSource]: any = useState("");
    const [tbTarget, setTbTarget]: any = useState("");

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: "#494949",
            border: "1px solid #E0E0E0",
            fontSize: 15,
            margin: "2px 0",
        },
    }))(Tooltip);

    useEffect(() => {
        let temp = [
            {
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
                    },
                ],
            },
            {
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
                    },
                ],
            },
            {


                link: "Translator's name",
                data: [
                    {
                        id: 0,
                        message: "凝心聚力，继往开来 携手共谱合作新篇章",
                        date: "100%",
                        user_type:
                            "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
                    },
                    {
                        id: 1,
                        message: "凝心聚力，继往开来 携手共谱合作新篇章",
                        date: "100%",
                        user_type:
                            "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
                    },
                ],
            },
            {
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
                    },
                ],
            },
        ];
        setMachineData(temp);
        appDispatch({
            type: "TM_TB_MACHINE_DATA",
            payload: temp,
        });
    }, []);

    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////          MAIN WORK           ///////////////////////////////////////////
    //////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
        setValue(newValue);
    };

    const addRow = () => {
        const table: any = document?.getElementById("tb");
        if (table && tbSource !== "" && tbTarget !== "") {
            const temp = machineData[1].data;

            temp.push({
                source: tbSource,
                status: "80%",
                target: tbTarget,
            });
            machineData[1].data = temp;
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
    return (
        <Box height="100%">
            <Paper className={classes.boxWrap} elevation={1}>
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
                                        {machineData.length > 0 &&
                                            machineData[0].data.map((row: any, index: number) => (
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
                                <Box>From: {machineData.length > 0 && machineData[0].from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {machineData.length > 0 && machineData[0].contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {machineData.length > 0 && machineData[0].lastModified}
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
                                        {machineData.length > 0 &&
                                            machineData[1].data.map((row: any, index: number) => (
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
                                <Box>From: {machineData.length > 0 && machineData[1].from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {machineData.length > 0 && machineData[1].contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {machineData.length > 0 && machineData[1].lastModified}
                                </Box>
                            </Box>
                        </>
                    </TabPanel>
                    <TabPanel value={value} index="mt">
                        <>
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        {machineData.length > 0 &&
                                            machineData[3].data.map((row: any, index: number) => (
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
                                <Box>From: {machineData.length > 0 && machineData[3].from}</Box>
                                <Box mt={0.5}>
                                    Contributor:{" "}
                                    {machineData.length > 0 && machineData[3].contributer}
                                </Box>
                                <Box mt={0.5}>
                                    Last Modified:{" "}
                                    {machineData.length > 0 && machineData[3].lastModified}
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
                                    rows={6}
                                    fullWidth
                                    variant="outlined"
                                />
                                <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    className={classes.addQueryBtn}
                                    disableElevation
                                >
                                    Add
                                </Button>
                            </Box>
                            <Box py={4}>
                                <Divider />
                            </Box>
                            {[0, 1].map((val, index) => (
                                <MessageBox />
                            ))}
                        </>
                    </TabPanel>
                </Box>
            </Paper>
        </Box>
    );
};

export default React.memo(SegmentDataBox);
