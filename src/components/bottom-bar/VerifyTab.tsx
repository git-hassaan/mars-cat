import React, { useEffect, useState, useRef } from 'react';
import { TableHead, Table, TableBody, TableCell, TableContainer, TableRow, Box, Select, CircularProgress, Snackbar } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';
import { useTranslation } from 'react-i18next';
import GET_VERIFY_RESULTS from 'src/helpers/queries/GetVerifyResults';
import { useLazyQuery } from '@apollo/client';
import { Alert } from '@material-ui/lab';
import CustomNoRowsOverlay from './CustomNoRowsOverlay';

interface IProps {
    value: string;
    verify: any;
    appState: any;
    headerData: any;
    appDispatch: any;
    expanded: any;
    setcurretPage: Function;
    setTempPage: Function;
    setSearchedId: Function;
    height: any;
}

const VerifyTab = ({ value, verify, appState, headerData, appDispatch, expanded, setcurretPage, setTempPage, setSearchedId, height }: IProps) => {
    const classes = useStyles();
    const { t } = useTranslation();

    const [filter, setFilter] = useState("");

    // Define your data as an array of objects
    const [tableData, setTableData]: any = useState([]);
    const [filteredTableData, setFilteredTableData]: any = useState([]);
    const [snackAlert, setSnackAlert] = useState(false);


    const [GetVerifyResults, { data: GetVerifyResultsData, loading: loadingVerifyTab, error: GetVerifyResultsError }] = useLazyQuery(
        GET_VERIFY_RESULTS, { fetchPolicy: 'no-cache' }
    );

    useEffect(() => {
        if (filter === "All") {
            // When "All" is selected, show all rows
            setFilteredTableData(tableData);
        } else if (filter !== "") {
            // When a specific severity is selected, filter the rows
            const filterDataArray = tableData.filter((dataItem: any) => dataItem.severity === filter);
            setFilteredTableData(filterDataArray);
        }
    }, [filter]);


    useEffect(() => {
        if (value === "verify" && expanded) {
            GetVerifyResults({
                variables: {
                    projectId: headerData?.id,
                    fileId: appState.selectedFile.id + "",
                    tl: appState.selectedLanguage,
                }
                // headerData?.files[0]?.id
            });
        }
    }, [appState.selectedLanguage, verify, expanded, value]);

    useEffect(() => {
        if (GetVerifyResultsData) {
            let verifyData = GetVerifyResultsData.getVerifyResults;

            let dataRows = [];
            for (let i = 0; i < verifyData.length; i++) {
                if (!verifyData[i].message.startsWith("Extra:")) {
                    dataRows.push({
                        countId: i + 1,
                        id: verifyData[i].id,
                        key: verifyData[i].key,
                        details: verifyData[i].message,
                        severity: verifyData[i].level,
                        source: verifyData[i].sourceSegment,
                    });
                }
            }
            setTableData(dataRows);
            setFilteredTableData(dataRows)
        }

    }, [GetVerifyResultsData]);

    const handleClick = (row: any) => {
        // Search for and display the segment related to the verification error
        setSearchedId(row.id);
        // setcurretPage(1);
        // setTempPage(1);
        // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
        // appDispatch({ type: "FILTERS", payload: { queryExecute: true, source: row.source, target: "", case: true, isEmpty: (appState.hitSearchFilters == 1) } });
    }

    return (
        <TabPanel value={value} index="verify">
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: !loadingVerifyTab ? "auto" : "hidden" }}>
                {loadingVerifyTab ?
                    <Box style={{ minHeight: 300 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                        <CircularProgress disableShrink />
                    </Box> :
                    tableData.length === 0 ?
                        <CustomNoRowsOverlay height={height} /> :
                        <TableContainer>
                            <Table className={classes.QATable}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.segment')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.details')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">
                                            <Select
                                                className={classes.filterSelect}
                                                native
                                                value={filter}
                                                onChange={(e: any) => { setFilter(e?.target.value); }}
                                                label={t('verifyResult.severity')}
                                                inputProps={{
                                                    name: 'Severity', // Set the name to 'Severity'
                                                    id: 'outlined-age-native-simple',
                                                }}
                                            >
                                                <option style={{ display: 'none' }} value={""} selected>Severity</option>
                                                <option value={"All"} >All</option>
                                                <option value={"Error"} >Error</option>
                                                <option value={"Warning"} >Warning</option>
                                                <option value={"Note"}>Note</option>
                                            </Select>
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {filteredTableData.map((row: any, index: any) => (
                                        <TableRow onClick={() => handleClick(row)} key={index}>
                                            <TableCell>{row.key}</TableCell>
                                            <TableCell>{row.details}</TableCell>
                                            <TableCell style={{ color: row.severity === "Error" ? '#f24444' : '#494949' }}>{row.severity}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                }
            </div>
        </TabPanel >
    )
}

export default React.memo(VerifyTab);