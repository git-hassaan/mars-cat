import React, { useEffect, useState, useRef } from 'react';
import { TableHead, Table, TableBody, TableCell, TableContainer, TableRow, Box, Select, CircularProgress, Snackbar } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';
import { useTranslation } from 'react-i18next';
import GET_VERIFY_RESULTS from 'src/helpers/queries/GetVerifyResults';
import { useLazyQuery } from '@apollo/client';
import { Alert } from '@material-ui/lab';

interface IProps {
    value: string,
    verify: any,
    appState: any,
    headerData: any,
    appDispatch: any,
    expanded: any,
}

const VerifyTab = ({ value, verify, appState, headerData, appDispatch, expanded }: IProps) => {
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
                dataRows.push({
                    countId: i + 1,
                    segment: verifyData[i].id,
                    details: verifyData[i].message,
                    severity: verifyData[i].level,

                });
            }
            setTableData(dataRows);
            setFilteredTableData(dataRows)
        }

    }, [GetVerifyResultsData]);

    const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackAlert(false);
    };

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
                <Box sx={{ mt: 1 }}>Sorry! No Record Found</Box>
            </div>
        );
    }

    const handleClick = (e: any, row: any) => {
        const rowId = appState.data.find((seg: any) => seg.key === parseInt(row.segment))?.id;
        const element = document.getElementById("custom-editor" + rowId);
        if (rowId && element) {
            // Calculate the scroll position of the element
            const offsetTop = element.offsetTop;

            // Scroll smoothly to the element
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth" // Add smooth scrolling behavior
            });

            appDispatch({ type: "SET_SELECTED", payload: rowId });

            setTimeout(() => {
                element.focus();
            }, 100);

        } else {
            setSnackAlert(true);
        }
    }

    return (
        <TabPanel value={value} index="verify">
            <>
                {loadingVerifyTab ?
                    <Box style={{ minHeight: 300 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                        <CircularProgress disableShrink />
                    </Box> :

                    tableData.length === 0 ?
                        <CustomNoRowsOverlay /> :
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
                                        <TableRow onClick={(e: any) => handleClick(e, row)} key={index}>
                                            <TableCell>{row.segment}</TableCell>
                                            <TableCell>{row.details}</TableCell>
                                            <TableCell style={{ color: row.severity === "Error" ? '#f24444' : '#494949' }}>{row.severity}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                }
                <Snackbar className={classes.snackBarStyles} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={snackAlert}
                    autoHideDuration={2000} onClose={handleSnackBarClose}>
                    <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
                        {t('verify.doesntExist')}
                    </Alert>
                </Snackbar>
            </>
        </TabPanel >
    )
}

export default React.memo(VerifyTab);