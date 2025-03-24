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
import { useTranslation } from "react-i18next";
import ConcordanceSearch from "src/helpers/queries/ConcordanceSearch";
import CONCORDANCE_SEARCH from "src/helpers/queries/ConcordanceSearch";
import { useLazyQuery } from "@apollo/client";
import CircularProgress from '@material-ui/core/CircularProgress';
import { renderTags } from "src/helpers";
import CustomNoRowsOverlay from "./CustomNoRowsOverlay";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    headerData: any;
    expanded: any;
    height: any;
}

const SearchTab = ({ value, appState, appDispatch, headerData, expanded, height }: IProps) => {
    const classes = useStyles();
    const [type, setType] = React.useState("1");
    const [flag, setFlag] = React.useState("");
    const [text, setText] = React.useState("");
    const [loading, setLoading] = useState(false);
    const [toggleSearch, setToggleSearch] = useState(false);
    const [concordanceData, setConcordanceData] = useState([]);
    const { t } = useTranslation();
    const { selectedObj } = useSelectedObj();

    const handleChange = (event: any) => {
        setText(event.target.value);
    };

    const handleClick = (event: any, row: any) => {
        if (row && event.detail === 2)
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
        concordanceData.forEach((el: any) => {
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
        const { flag, text } = appState.concordSearch;
        setFlag(flag);
        setText(text);
        setToggleSearch(!toggleSearch)
    }, [appState.concordSearch.text, appState.concordSearch.flag]);

    useEffect(() => {
        if (text.trim() !== "") {
            getConcordanceSearch()
        } else {
            setConcordanceData([])
        }
    }, [toggleSearch])

    const [ConcordanceSearch, { data, error }] = useLazyQuery(
        CONCORDANCE_SEARCH, { fetchPolicy: 'no-cache' }
    );

    const getConcordanceSearch = () => {
        setLoading(true);
        let tl: any = selectedObj?.selectedRow?.tl;
        if (tl) {
            ConcordanceSearch({
                variables: {
                    sl: headerData?.sl?.code,
                    tl: appState.selectedLanguage,
                    searchTerm: text,
                    type: flag === "s" ? "source" : "translation",
                    projectId: headerData?.id,
                }
            }).then(response => {
                setTimeout(() => {
                    setLoading(false);
                }, 1000);
            })
                .catch(error => {
                    setTimeout(() => {
                        setLoading(false);
                    }, 1000);
                });;
        }
    }

    useEffect(() => {
        if (data) {
            let concordanceData = data.concordanceSearch;
            let dataRows: any = [];

            for (let i = 0; i < concordanceData.length; i++) {
                dataRows.push({
                    id: i + 1,
                    origin: concordanceData[i].tmName,
                    updated_on: concordanceData[i].lastModified,
                    updated_by: concordanceData[i].contributor,
                    created_on: concordanceData[i].createdAt,
                    created_by: concordanceData[i].contributor,
                    source: concordanceData[i].sourceText,
                    target: concordanceData[i].translatedText,
                    tmName: concordanceData[i].tmName,
                    tbName: concordanceData[i].tmName
                });
            }

            // Filter if source language is Chinese and search is from source
            if (headerData?.sl?.code.includes('zh-') && flag === 's') {
                dataRows = dataRows.filter((item: any) => item.target.includes(text) || item.source.includes(text));
            }

            setConcordanceData(dataRows);
            setLoading(false);
        }

    }, [data, selectedObj?.selected]);


    const getLanguageStyle = (str: string) => {
        const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
            'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
        const lang = str?.split("-");
        if (rightLang.find((item: any) => item === lang[0])) {
            const styl: any = { direction: 'rtl', textAlign: 'right' };
            return styl;
        } else {
            const styl: any = { direction: 'ltr', textAlign: 'left' };
            return styl;
        }
    }

    return (
        <TabPanel value={value} index="search">
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: "auto" }}>
                <Box className={classes.typeRadioWrap} mt={2} mb={2} ml={1}>
                    <FormControl>
                        <RadioGroup
                            name="type"
                            value={type}
                            onChange={(e) => handleRadio(e)}
                        >
                            <FormControlLabel
                                value="1"
                                control={<Radio checked={flag === "s"} />}
                                label={t('translationTable.source')}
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
                        placeholder={t('concordanceSearch.textSearch') as any}
                        value={text}
                        onChange={(e) => handleChange(e)}
                    />
                    <Button
                        className={classes.searchBtn}
                        size="small"
                        variant="contained"
                        color="primary"
                        disabled={!text}
                        onClick={() => getConcordanceSearch()}
                        disableElevation
                    >
                        {t('concordanceSearch.search')}
                    </Button>
                </Box>


                {
                    loading ?
                        <Box className={classes.loader}>
                            <CircularProgress />
                        </Box> : (
                            concordanceData && concordanceData.length > 0 ?
                                <TableContainer>
                                    <Table className={classes.searchTable}>
                                        <TableBody>
                                            {concordanceData.map((row: any, index: number) => (
                                                <TableRow key={index}>
                                                    <TableCell className={classes.idCell}>{row.id}</TableCell>
                                                    <TableCell
                                                        className={classes.searchCell}
                                                        style={{
                                                            ...getLanguageStyle(headerData?.sl?.code),
                                                        }}
                                                    >

                                                        <div
                                                            dangerouslySetInnerHTML={{
                                                                __html: renderTags(row.source, headerData?.sl?.code),
                                                            }}
                                                        />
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

                                                    <TableCell className={classes.searchCell} onClick={(e) => handleClick(e, row)}
                                                        style={{
                                                            ...getLanguageStyle(appState.selectedLanguage),
                                                        }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: renderTags(row.target, appState.selectedLanguage),
                                                        }} />

                                                    <TableCell className={classes.typeCell}>{typeof row.tmName === "string" ? 'TM' : 'TB'}</TableCell>

                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                                : <CustomNoRowsOverlay height={height} />)
                }
            </div>
        </TabPanel>
    );
};

export default React.memo(SearchTab);


