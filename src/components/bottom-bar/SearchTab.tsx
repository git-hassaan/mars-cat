import React, { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Box,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
    Typography,
    TextField,
    Button,
} from "@material-ui/core";
import { TabPanel } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "./BottomBarStyles";
import { IAppState } from "src/interfaces";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
}

const SearchTab = ({ value, appState, appDispatch }: IProps) => {
    const classes = useStyles();
    const [type, setType] = React.useState("1");
    const [flag, setFlag] = React.useState("");
    const [text, setText] = React.useState("");

    const handleChange = (event: any) => {
        setText(event.target.value);
    };
    const handleClick = (event: any, row: any) => {
        if (row && event.detail == 2)
            appDispatch({
                type: "CONCORDANCE_REPLACE",
                payload: { row, text },
            });
    };
    const handleRadio = (event: any) => {
        if (event.target.value === "1") {
            setFlag("s");
        } else {
            setFlag("t");
        }
        setText(text);
        setType(event.target.value);
    };
    useEffect(() => {
        const temp = appState.concordSearch;
        setFlag(temp.flag);
        setText(temp.text);
    }, [appState.concordSearch.text, appState.concordSearch.flag]);

    const [concordanceData, setConcordanceData] = useState([]);
    useEffect(() => {
        const temp: any = [
            {
                id: "1",
                user: "自己的用户名",
                date: "2021.07.13 11:20:43",
                source:
                    "Ken Schwaber Jeff Sutherland There is a righteous me in the five regular meetings, and the material is better than caring for a garden.",
                target:
                    "肯·施瓦伯和杰夫·萨瑟肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園",
            },
            {
                id: "2",
                user: "自己的用户名",
                date: "2021.07.13 11:20:43",
                source:
                    "There is a righteous me in the five regular meetings, and the material is better than caring for a garden.",
                target: "萨瑟肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園",
            },
        ];
        setConcordanceData(temp);
    }, []);

    return (
        <TabPanel value={value} index="search">
            <>
                <Box className={classes.typeRadioWrap} mb={2}>
                    <FormControl>
                        <RadioGroup
                            name="type"
                            value={type}
                            onChange={(e) => handleRadio(e)}
                        >
                            <FormControlLabel
                                value="1"
                                control={<Radio checked={flag === "s"} />}
                                label="原文"
                            />
                            <FormControlLabel
                                value="2"
                                control={<Radio checked={flag === "t"} />}
                                label="译文"
                            />
                        </RadioGroup>
                    </FormControl>
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Text"
                        value={text}
                        onChange={(e) => handleChange(e)}
                    />
                    <Button
                        className={classes.searchBtn}
                        size="small"
                        variant="contained"
                        color="primary"
                        disableElevation
                    >
                        Search
                    </Button>
                </Box>
                <TableContainer>
                    <Table className={classes.searchTable}>
                        <TableBody>
                            {concordanceData.map((row: any, index: number) => (
                                <TableRow>
                                    <TableCell>{row.id}</TableCell>
                                    <TableCell>
                                        <Typography>{row.source}</Typography>
                                        <Box mt={0.5}>
                                            <Box
                                                display="inline-block"
                                                fontSize={11}
                                                mr={2}
                                                color="#858585"
                                            >
                                                <Icons.PersonIcon className={classes.infoSmIcon} />{" "}
                                                {row.user}
                                            </Box>
                                            <Box
                                                display="inline-block"
                                                fontSize={11}
                                                mr={2}
                                                color="#858585"
                                            >
                                                <Icons.CalendarTodayIcon
                                                    className={classes.infoSmIcon}
                                                />{" "}
                                                {row.date}
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell onClick={(e) => handleClick(e, row)}>
                                        {row.target}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </>
        </TabPanel>
    );
};

export default React.memo(SearchTab);
