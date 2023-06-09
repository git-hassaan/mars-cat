import React, { useState, useEffect } from "react";
import {
    Box,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TextField,
    Button,
    FormControl,
    Select,
    MenuItem,
    IconButton,
} from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";
import { TabPanel } from "src/material-ui";
import {
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    DialogContentText,
} from "@material-ui/core";
import AddIcon from "@material-ui/icons/Add";
import SaveIcon from "@material-ui/icons/Save";
import DeleteIcon from "@material-ui/icons/Delete";
import { IAppState } from "src/interfaces";
import { useTranslation } from "react-i18next";
import { useMutation } from '@apollo/client';
import SAVE_QA_REPORT from "src/helpers/mutations/saveQAReport";
import SEGMENT_TRANSLATIONS from "src/helpers/queries/GetSegmentTranslations";
import { useLazyQuery } from "@apollo/client";


interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
    headerData: any;
}

const QAReport = ({ value, appState, appDispatch, headerData }: IProps) => {
    const classes = useStyles();
    //   const [isEdit, setEdit] = React.useState(false);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const { t } = useTranslation()

    const [category, setCategory] = useState({
        Accuracy: false,
        Language: false,
        Instruction: false,
    });

    const [severity, setSeverity] = useState({
        Minor: false,
        Major: false,
        Critical: false,
    });

    const [rows, setRows]: any = useState([]);

    const parseEngines = () => {
        let engineResult = headerData.engines.find((itm: any) => (itm.sl == headerData?.sl?.code && itm.tl == appState.selectedLanguage));
        let engines = engineResult ? engineResult.engines : [];
        let parsedEngines = [];

        for (let i = 0; i < engines.length; i++) {
            parsedEngines.push({ name: engines[i] });
        }

        return parsedEngines;
    };

    // const [GetSegmentTranslations, { data, error }] = useLazyQuery(
    //     SEGMENT_TRANSLATIONS
    // );

    // useEffect(() => {
    //     if (appState.selectedRow) {
    //         // let res = translationData.filter((item: any) => (item.id === selectedRow.id ));

    //         let res = appState.data.filter(function (item: any) {
    //             if (item.id !== appState.selectedRow.id || item.language != appState.selectedLanguage)
    //                 return false;

    //             return true;
    //         });

    //         if ((res && res[0])) {

    //         } else {
    //             // console.log('selectedRow',selectedRow);
    //             let sl = appState.selectedRow?.sl;
    //             let tl = appState.selectedRow?.tl;
    //             let source = appState.selectedRow?.source;

    //             if (tl && source) {
    //                 GetSegmentTranslations({
    //                     variables: {
    //                         sourceText: source,
    //                         tl: appState.selectedLanguage,
    //                         sl: headerData?.sl?.code,
    //                         engines: parseEngines()
    //                         // [{name: "Google Translate"},{name: "Baidu Translate"}]
    //                     }
    //                 });
    //             }
    //         }
    //     }

    // }, [appState.selectedRow, appState.selectedLanguage])

    const [saveQAReport, { loading: loadingAcceptRejectSegments }] = useMutation(SAVE_QA_REPORT, {
        errorPolicy: 'all',
        onCompleted: (data: any) => {

            console.log(data, "QA DATA")

        }, onError: (error: any) => {

            alert(error);
        }
    });

    // if (data) {

    //     console.log("DTATATTATA)))))))))))))))))))))))))))))", data)

    // }

    const handleInputChange = (e: any, index: any) => {
        // setDisable(false);
        const { name, value }: any = e.target;
        const list: any = [...rows];
        list[index][name] = value;
        setCategory({
            ...category,
            Language: e.target.value === "Language",
            Instruction: e.target.value === "Instruction",
        });
        setSeverity({
            ...severity,
            Major: e.target.value === "Major",
            Critical: e.target.value === "Critical",
        });
        setRows(list);
    };

    const handleConfirm = () => {
        setShowConfirm(true);
    };

    const handleNo = () => {
        setShowConfirm(false);
    };

    const handleRemoveClick = (i: any) => {
        const list = [...rows];
        list.splice(i, 1);
        setRows(list);
        setShowConfirm(false);
    };

    const handleAdd = () => {
        let target = appState.selected;
        let targetDiv = document.getElementById("custom-editor" + target);
        let targetText = targetDiv?.textContent;
        // rows.forEach((row:any)=>if(row.id === ))
        // if ((rows.length !== 0 || appState.selected))
        setRows([
            ...rows,
            {
                id: appState.data.find((item: any) => item.id === target)
                    ?.segmentCount,
                translation: targetText,
                revision: targetText,
                category: "Accuracy",
                severity: "Minor",
                isSaved: false,
                segmentId: appState.data.find((item: any) => item.id === target)?.id,
            },
        ]);
        // setEdit(true);
        setShowConfirm(false);
    };

    useEffect(() => {
        let dataRows = [];

        for (let i = 0; i < appState.qaReport.length; i++) {
            dataRows.push({
                id: i + 1,
                segmentId: appState.selectedRow.id,
                translation: appState.qaReport[i].translation,
                revision: appState.qaReport[i].suggestedRevision,
                category: appState.qaReport[i].errorCategory,
                severity: appState.qaReport[i].errorSeverity,
                isSaved: true,
            });
        }

        setRows(dataRows);

    }, [appState.qaReport]);

    const handleSave = (index: any) => {
        // setEdit(!isEdit);
        const list: any = [...rows];
        list[index].isSaved = true;
        setRows(list);

        let data: any = [];

        data = {
            segmentId: list[index].segmentId,
            tl: appState.selectedLanguage,
            translation: list[index].translation,
            suggestedRevision: list[index].revision,
            errorCategory: list[index].category,
            errorSeverity: list[index].severity,
        }

        saveQAReport({ variables: { data: data } });

        // setDisable(true);
        // setOpenRow(true);
    };

    return (
        <TabPanel value={value} index="qaReport">
            <>
                <Box height="100%">

                    <Paper className={classes.boxWrap} elevation={1}>
                        <Box className={classes.qaFields} mb={4}>
                            <Table>
                                <TableBody>
                                    <Box>
                                        <Table
                                            className={`${classes.table} innerTable`}
                                            size="small"
                                            aria-label="a dense table"
                                        >
                                            <TableHead>
                                                <TableRow>

                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('qa.no')}
                                                    </TableCell>
                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('common.translation')}
                                                    </TableCell>
                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('qa.suggestedRevision')}
                                                    </TableCell>
                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('qa.errorCategory')}
                                                    </TableCell>
                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('qa.errorSeverity')}
                                                    </TableCell>
                                                    <TableCell style={{ textTransform: 'capitalize' }} className={classes.cellStyles}>
                                                        {t('qa.actions')}
                                                    </TableCell>
                                                </TableRow>
                                            </TableHead>

                                            <TableBody>
                                                {rows.map((row: any, i: any) => {
                                                    return (
                                                        <TableRow className="tableRow">
                                                            <>
                                                                <TableCell className={classes.cellStyles}>
                                                                    <Box>{row.id}</Box>
                                                                </TableCell>
                                                                {/* Translation */}
                                                                <TableCell className={classes.cellStyles}>
                                                                    {row.isSaved === false ? (
                                                                        <TextField
                                                                            variant="outlined"
                                                                            size="small"
                                                                            style={{ width: "100%" }}
                                                                            value={row.translation}
                                                                            name="translation"
                                                                            onChange={(e) =>
                                                                                handleInputChange(e, i)
                                                                            }
                                                                        />
                                                                    ) : (
                                                                        <Box maxWidth={"440px"}>
                                                                            {row.translation}
                                                                        </Box>
                                                                    )}
                                                                </TableCell>
                                                                {/* Rivision */}
                                                                <TableCell className={classes.cellStyles}>
                                                                    {row.isSaved === false ? (
                                                                        <TextField
                                                                            variant="outlined"
                                                                            size="small"
                                                                            style={{ width: "100%" }}
                                                                            //
                                                                            value={row.revision}
                                                                            name="revision"
                                                                            onChange={(e) =>
                                                                                handleInputChange(e, i)
                                                                            }
                                                                        />
                                                                    ) : (
                                                                        <Box maxWidth={"440px"}>
                                                                            {row.revision}
                                                                        </Box>
                                                                    )}
                                                                </TableCell>

                                                                {/* Category */}
                                                                <TableCell className={classes.cellStyles}>
                                                                    {row.isSaved === false ? (
                                                                        <FormControl
                                                                            className={classes.qaSelect}
                                                                            variant="outlined"
                                                                        >
                                                                            <Select
                                                                                name="category"
                                                                                onChange={(e) =>
                                                                                    handleInputChange(e, i)
                                                                                }
                                                                                value={row.category}
                                                                                className="selectInput"
                                                                            >
                                                                                <MenuItem value="Accuracy" selected>
                                                                                    {t('qa.accuracy')}
                                                                                </MenuItem>
                                                                                <MenuItem value="Language">
                                                                                    {t('qa.language')}
                                                                                </MenuItem>
                                                                                <MenuItem value="Instruction">
                                                                                    {t('qa.instruction')}
                                                                                </MenuItem>
                                                                            </Select>
                                                                        </FormControl>
                                                                    ) : (
                                                                        row.category
                                                                    )}
                                                                </TableCell>

                                                                {/* Error severity*/}
                                                                <TableCell className={classes.cellStyles}>
                                                                    {row.isSaved === false ? (
                                                                        <FormControl
                                                                            className={classes.qaSelect}
                                                                            variant="outlined"
                                                                        >
                                                                            <Select
                                                                                name="severity"
                                                                                onChange={(e) =>
                                                                                    handleInputChange(e, i)
                                                                                }
                                                                                value={row.severity}
                                                                                className="selectInput"
                                                                            >
                                                                                <MenuItem value="Minor">
                                                                                    {t('qa.minor')}
                                                                                </MenuItem>
                                                                                <MenuItem value="Major">
                                                                                    {t('qa.major')}
                                                                                </MenuItem>
                                                                                <MenuItem value="Critical">
                                                                                    {t('qa.critical')}
                                                                                </MenuItem>
                                                                            </Select>
                                                                        </FormControl>
                                                                    ) : row.severity === "Minor" ? (
                                                                        <Box className={classes.minorSeverity}>
                                                                            {row.severity}
                                                                        </Box>
                                                                    ) : row.severity === "Major" ? (
                                                                        <Box className={classes.majorSeverity}>
                                                                            {row.severity}
                                                                        </Box>
                                                                    ) : row.severity === "Critical" ? (
                                                                        <Box className={classes.criticalSeverity}>
                                                                            {row.severity}
                                                                        </Box>
                                                                    ) : (
                                                                        ""
                                                                    )}
                                                                </TableCell>

                                                                {/* Icon save or delete */}
                                                                <TableCell
                                                                    align="center"
                                                                    className={classes.cellStyles}
                                                                >
                                                                    {row.isSaved === false ? (
                                                                        <Box mr={1}>
                                                                            <IconButton
                                                                                size="medium"
                                                                                onClick={() => handleSave(i)}
                                                                            >
                                                                                <SaveIcon
                                                                                    fontSize="small"
                                                                                    style={{ color: "#212121" }}
                                                                                />
                                                                            </IconButton>
                                                                        </Box>
                                                                    ) : (
                                                                        // delete icon
                                                                        <IconButton
                                                                            size="medium"
                                                                            onClick={handleConfirm}
                                                                        >
                                                                            <DeleteIcon
                                                                                fontSize="small"
                                                                                style={{ color: "#212121" }}
                                                                            />
                                                                        </IconButton>
                                                                    )}
                                                                </TableCell>
                                                            </>

                                                            {showConfirm && (
                                                                <Box>
                                                                    <Dialog
                                                                        open={showConfirm}
                                                                        onClose={handleNo}
                                                                        aria-labelledby="alert-dialog-title"
                                                                        aria-describedby="alert-dialog-description"
                                                                        classes={{ paper: classes.paper }}
                                                                        className={classes.dialogBoxWrap}
                                                                        BackdropProps={{
                                                                            style: { backgroundColor: 'transparent', boxShadow: 'none' }
                                                                        }}
                                                                    >
                                                                        <DialogTitle
                                                                            className={classes.dialogTitle}
                                                                            id="alert-dialog-title"
                                                                        >
                                                                            {t('qa.confirmDelete')}
                                                                        </DialogTitle>

                                                                        <DialogContent
                                                                            className={classes.dialogContent}
                                                                        >
                                                                            <DialogContentText id="alert-dialog-description">
                                                                                {t('verify.areYouSure')}
                                                                            </DialogContentText>
                                                                        </DialogContent>

                                                                        <DialogActions
                                                                            className={classes.dialogActions}
                                                                        >
                                                                            <Button
                                                                                onClick={() => handleRemoveClick(i)}
                                                                                color="primary"
                                                                                variant="contained"
                                                                                autoFocus
                                                                            >
                                                                                {t('verify.yes')}
                                                                            </Button>
                                                                            <Button onClick={handleNo} autoFocus>
                                                                                {t('qa.no')}
                                                                            </Button>
                                                                        </DialogActions>
                                                                    </Dialog>
                                                                </Box>
                                                            )}
                                                        </TableRow>
                                                    );
                                                })}
                                            </TableBody>

                                            <Box
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                }}
                                            >
                                                <Box display="flex">
                                                    <IconButton onClick={handleAdd}>
                                                        <AddIcon
                                                            style={{ color: "#4b8ac7" }}
                                                            fontSize={"medium"}
                                                        />
                                                    </IconButton>
                                                </Box>
                                            </Box>
                                        </Table>
                                    </Box>
                                </TableBody>
                            </Table>
                        </Box>
                    </Paper>
                </Box>
            </>
        </TabPanel>
    );
};

export default React.memo(QAReport);


