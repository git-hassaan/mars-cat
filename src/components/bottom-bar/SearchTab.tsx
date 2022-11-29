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
    Tooltip,
} from "@material-ui/core";
import { withStyles, Theme } from "@material-ui/core/styles";
import { TabPanel } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "./BottomBarStyles";
import { IAppState } from "src/interfaces";
import { title } from "process";
import { useTranslation } from "react-i18next";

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
    const [concordanceData, setConcordanceData] = useState([]);
    const [toolData, setToolData] = useState([]);
    const { t } = useTranslation();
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
    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: "#494949",
            border: "1px solid #E0E0E0",
            fontSize: 12,
            margin: "2px 0",
        },
    }))(Tooltip);
    const title = (id: any) => {
        let text = "";
        concordanceData.map((el: any) => {
            if (el.id === id)
                text =
                    t('segmentDataBox.origin') + ": " +
                    el.origin +
                    "\n" + t('segmentDataBox.updatedOn') + ": " +
                    el.updated_on +
                    "\n" + t('segmentDataBox.updatedBy') + ": " +
                    el.updated_by +
                    "\n" + t('segmentDataBox.createdOn') + ": " +
                    el.created_on +
                    "\n" + t('segmentDataBox.createdBy') + ": " +
                    el.created_by;
        });
        const newText = text
            .split("\n")
            .map((str) => <p style={{ margin: 0 }}>{str}</p>);
        return newText;
    };

    useEffect(() => {
        const temp = appState.concordSearch;
        setFlag(temp.flag);
        setText(temp.text);
    }, [appState.concordSearch.text, appState.concordSearch.flag]);

    useEffect(() => {
        const temp: any = [
            {
                id: "1",
                origin: "6.5EN-CN alibaba",
                updated_on: "2021.07.13 11:20:43",
                updated_by: "自己的用户名",
                created_on: "2020.07.13 12:20:43",
                created_by: "Jack.Ma",
                source:
                    "Ken Schwaber Jeff Sutherland There is a righteous me in the five regular meetings, and the material is better than caring for a garden.",
                target:
                    "肯·施瓦伯和杰夫·萨瑟肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園",
            },
            {
                id: "2",
                origin: "6.5EN-CN alibaba",
                updated_on: "2021.07.13 11:20:43",
                updated_by: "自己的用户名",
                created_on: "2004.07.13 12:20:23",
                created_by: "Jack Ma",
                source:
                    "There is a righteous me in the five regular meetings, and the material is better than caring for a garden.",
                target: "萨瑟肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園",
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
                                label={t('translationTable.original')}
                            />
                            <FormControlLabel
                                value="2"
                                control={<Radio checked={flag === "t"} />}
                                label={t('common.translation')}
                            />
                        </RadioGroup>
                    </FormControl>
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder={t('concordanceSearch.text') as any}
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
                        {t('concordanceSearch.search')}
                    </Button>
                </Box>
                <TableContainer>
                    <Table className={classes.searchTable}>
                        <TableBody>
                            {concordanceData.map((row: any, index: number) => (
                                <TableRow key={index}>
                                    <TableCell>{row.id}</TableCell>
                                    <TableCell>
                                        <Typography>{row.source}</Typography>
                                        <Box mt={0.5}>
                                            <LightTooltip
                                                title={title(row.id)}
                                                placement="bottom-start"
                                            >
                                                <Box
                                                    display="inline-block"
                                                    fontSize={11}
                                                    mr={2}
                                                    color="#858585"
                                                >
                                                    <Icons.PersonIcon className={classes.infoSmIcon} />{" "}
                                                    {row.updated_by}
                                                </Box>
                                            </LightTooltip>
                                            <LightTooltip
                                                title={title(row.id)}
                                                placement="bottom-start"
                                            >
                                                <Box
                                                    display="inline-block"
                                                    fontSize={11}
                                                    mr={2}
                                                    color="#858585"
                                                >
                                                    <Icons.CalendarTodayIcon
                                                        className={classes.infoSmIcon}
                                                    />{" "}
                                                    {row.updated_on}
                                                </Box>
                                            </LightTooltip>
                                        </Box>
                                    </TableCell>

                                    <LightTooltip
                                        title={t('segmentDataBox.pasteMatches') as any}
                                        placement="bottom"
                                        arrow
                                    >
                                        <TableCell onClick={(e) => handleClick(e, row)}>
                                            {row.target}
                                        </TableCell>
                                    </LightTooltip>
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


