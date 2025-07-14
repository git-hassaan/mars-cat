import React, { useReducer, useEffect, useState } from "react";
import { Box, Button, ButtonGroup, Card, CardContent, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, InputAdornment, Snackbar, TextField, Typography } from "@material-ui/core";
import { IAppState } from "src/interfaces";
import { IState } from "./ActionReducer";
import ActionWraper from "./ActionWraper";
import ButtonsList from "./ButtonsList";
import useStyles from "./EditorMenuStyles";
import MERGE_SEGMENT from "src/helpers/mutations/mergeSegment";
import { useMutation } from "@apollo/client";
import { Alert } from "@material-ui/lab";
import { t } from "i18next";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import { IButton } from "./Interfaces";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import UPDATE_PROJECT_SETTINGS from "src/helpers/mutations/updateProjectSettings";
interface IProps {
  appState: IAppState;
  appDispatch: Function;
  actionDispatch: Function;
  actionState: IState;
  headerData: any;
  setVerify: any;
  verify: any;
  setNotConfirmed: Function;
  setTempPage: Function;
  setPreTranslateStatus: any,
  rowsPerPage: any,
  searchedId: any,
  currentPage: any,
  preTranslationValue: any,
  setPretranslationValue: any,
  splitLimitAlert: any,
  setSplitLimitAlert: any,
  splitError: any,
  setSplitError: any,
  setSkipNextFocusUpdate: any,
}
const EditorMenu = ({
  appState, appDispatch, actionDispatch, actionState, headerData, setVerify, verify, setNotConfirmed,
  setTempPage, setPreTranslateStatus, rowsPerPage, searchedId, currentPage, preTranslationValue, setPretranslationValue,
  splitLimitAlert, setSplitLimitAlert, splitError, setSplitError, setSkipNextFocusUpdate }: IProps) => {
  const classes = useStyles();
  const [snackBarOpen, setSnackBarOpen] = React.useState(false);

  const [autoPopulateIntegerVal, setAutoPopulateIntegerVal] = useState(false);

  const [snackBarState, setSnackBarState]: any = useState({
    vertical: 'bottom',
    horizontal: 'right',
  });
  const { selectedObj, handleSelect } = useSelectedObj();

  const {
    gqlError,
    gqlErrorSnackBar,
    handleErrorSnackBarClose,
    handleError,
  } = useErrorHandler();

  const [mergeError, setMergeError] = useState("");
  const [mergeErrorSnackBar, setMergeErrorSnackBar] = useState(false);
  const [openPretranslation, setOpenPretranslation] = React.useState(false);

  const { vertical, horizontal }: any = snackBarState;

  const getCurrentSegment: any = () => {
    let selected = selectedObj?.selectedRow?.id;
    let selectedIndex = appState.data.findIndex((row: any) => row.id === selected);
    if ((selectedIndex + 1) !== appState.data.length) {
      let nextSegment: any = appState.data[selectedIndex + 1]?.id;
      return [parseInt(selected), parseInt(nextSegment)];
    }
    return 0;
  }

  const getQueryParam = (parameterName: any) => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(parameterName);
  };

  let startVal = getQueryParam('start');
  let endVal = getQueryParam('end');

  let start = null;
  let end = null;

  if (startVal && typeof startVal !== "undefined") {
    start = parseInt(startVal);
  }

  if (endVal && typeof endVal !== "undefined") {
    end = parseInt(endVal);
  }


  const [mergeSegment, { loading: loadingMergeSegments }] = useMutation(MERGE_SEGMENT, {
    errorPolicy: 'all',
    variables: {
      data: {
        sourceSegmentId: getCurrentSegment()[0],
        key: selectedObj?.selectedRow?.key,
        tl: appState.selectedLanguage,
        isTrackOn: actionState.trackChanges,
        segmentPayload: {
          id: searchedId || 0,
          fileId: +appState.selectedFile.id,
          projectId: headerData?.id,
          tl: appState.selectedLanguage,
          perPage: rowsPerPage,
          currentPage: searchedId ? 1 : (currentPage == 0 ? 1 : currentPage),
          source: appState.searchFilters?.source,
          target: appState.searchFilters?.target,
          caseSensitive: appState.searchFilters?.case,
          segmentFilters: appState.segmentFilters,
          start: start,
          end: end
        }
      }
    },
    onCompleted: (data: any) => {
      // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      if (data.mergeSegment.error !== "") {
        appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
        setMergeError(data.mergeSegment.error);
        setMergeErrorSnackBar(true);
      } else {

        let mergedData: any = [];
        let segments = data.mergeSegment.segmentsResponse.segments
        segments.forEach((segments: any, idx: number) => {
          let segmentCount = 1;
          if (currentPage === 1) {
            segmentCount = currentPage * (idx + 1);
          } else {
            segmentCount = ((currentPage - 1) * rowsPerPage) + (idx + 1);
          }
          let segments_data = {
            id: segments?.sSegmentId,
            key: segments?.key,
            segmentCount: segmentCount,
            isPropagationOn: segments.isPropagationOn,
            source: segments.source,
            sourcePlain: segments.sourcePlain,
            target: segments.target,
            state: segments.state,
            isLocked: segments.isLocked,
            tSegmentId: segments.tSegmentId,
            sSegmentId: segments.sSegmentId,
            tl: appState.selectedLanguage,
            tStatusType: segments.tStatusType,
            tStatusValue: (segments.tStatusValue != 'draft' && segments.tStatusValue != 'translated') ? segments.tStatusValue : '',
          }
          mergedData.push(segments_data)
        });


        if (data.mergeSegment?.sourceSegmentId && data.mergeSegment?.key) {
          handleSelect({ id: data.mergeSegment?.sourceSegmentId, key: data.mergeSegment?.key, data: mergedData, segmentFilters: appState.segmentFilters });
        }
        setTimeout(() => {
          appDispatch({
            type: 'CONVERT_DATA',
            isFromReplace: false,
            replacedData: [],
            pagination: data.mergeSegment.segmentsResponse.pagination,
            searchCounts: data.mergeSegment.segmentsResponse.searchCounts,
            segments: data.mergeSegment.segmentsResponse.segments,
            rowsPerPage: rowsPerPage
          })
        }, 500);


      }
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const [updateProjectSettings, { data: verifydata, loading: verifyLoading }] = useMutation(UPDATE_PROJECT_SETTINGS, { errorPolicy: 'all' });

  useEffect(() => {
    if (appState.isActionStateChanged != 0) {
      updateProjectSettings({
        variables: {
          data: {
            projectId: headerData?.id,
            settings: [
              {
                title: 'Basic',
                checked: actionState.basic.find((itm: any) => itm.checked === false) ? false : true,
                value: 'basic',
                children: actionState.basic
              }, {
                title: 'Common',
                checked: actionState.common.find((itm: any) => itm.checked === false) ? false : true,
                value: 'common',
                children: actionState.common
              }, {
                title: 'Advance',
                checked: actionState.advance.find((itm: any) => itm.checked === false) ? false : true,
                value: 'advance',
                children: actionState.advance
              }, {
                title: 'Exclude Segments',
                checked: actionState.excludeSegments.find((itm: any) => itm.checked === false) ? false : true,
                value: 'excludeSegments',
                children: actionState.excludeSegments
              }
            ]

          }
        }
      })

      // Prevent multiple API calls (12) when verify settings change
      appDispatch({ type: 'SET_ACTION_STATE_CHANGED', payload: 0 });

    }

  }, [appState.isActionStateChanged]);

  useEffect(() => {
    setPretranslationValue(headerData?.preTranslationPercentage);
  }, [headerData?.preTranslationPercentage]);


  useEffect(() => {
    const handleKeyDown = (e: any) => {
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault(); // Prevent the browser's default behavior
        handleClick('BOLD');
      }
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        handleClick('UNDERLINE');
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  });

  const scrollIntoDOM = async (rowId: any) => {
    if (appState.translationDataLoading === false && appState.data) {
      const selectedRowIndex = appState.data.findIndex((row: any) => row.id === rowId);
      const targetScrollTop = selectedRowIndex * 50;
      const container = document.getElementById('virtualized-table');

      if (targetScrollTop >= 0 && container) {
        await new Promise<void>((resolve) => {
          container.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth',
          });
          const checkRowInDOM = () => {
            const isRowInDOM = document.getElementById('custom-editor' + rowId);
            if (isRowInDOM) {
              resolve();
            } else {
              requestAnimationFrame(checkRowInDOM);
            }
          };
          checkRowInDOM();
        });
      }
    }
  }

  const handleClick = (type: string) => {
    let service = getQueryParam('type');
    const undoRowId = appState.undoHistory[appState.undoHistory.length - 1]?.id;
    const isRowInDOM = document.getElementById('custom-editor' + undoRowId);
    const isFormatting = type === "BOLD" || type === "ITALIC" || type === "SUPERSCRIPT" || type === "SUBSCRIPT" || type === "UNDERLINE" || type === "STRIKE_THROUGH";

    const selection = window.getSelection();
    let isInsideDel = false;

    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      let node: any = range.commonAncestorContainer;

      if (node.nodeType === 3) {
        node = node.parentNode;
      }

      while (node && node !== document) {
        if (node.nodeName === 'DEL') {
          isInsideDel = true;
          break;
        }
        node = node.parentNode;
      }
    }


    if (type === "REDO" || type === "UNDO") {
      const dispatchAction = () => {
        appDispatch({ type: type, payload: { selectedObj, handleSelect } });
      };

      if (!isRowInDOM) {
        scrollIntoDOM(undoRowId).then(() => {
          setTimeout(() => {
            dispatchAction()
          }, 500);
        });
      } else {
        dispatchAction();
      }
    }
    else if (type === "PRE_TRANSLATION") {
      setOpenPretranslation(true);
    }
    else if (type === "SHOW_CODE") {
      appDispatch({
        type: "SHOW_CODE", payload: false,
      });
    }
    else if (type === "CONFIRM" && selectedObj?.selected === 0) {
      // selectedObj?.selected === 0
    }
    else if (type === "MERGE") {
      if (selectedObj?.selectedRow) {
        if (getCurrentSegment().length > 0) {
          // Blur triggers save call; wait for it to complete, then merge.
          setTimeout(() => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
            mergeSegment();
          }, 1000);
        }
        else {
          setSnackBarOpen(true);
        }
      }
    }
    else if (type === "REPLACE") {
      appDispatch({ type: "REPLACE", payload: appState.expandReplace ? false : true });
    }
    else if (type === "SEARCH") {
      appDispatch({ type: "SEARCH", payload: appState.expandSearch ? false : true });
    }
    else if (isFormatting && !selectedObj?.selectedRow?.isLocked && !isInsideDel) {
      // actionDispatch({ type: type, payload: appState.formatter });
      // const isFormatting = type === "BOLD" || type === "ITALIC" || type === "SUPERSCRIPT" || type === "SUBSCRIPT" || type === "UNDERLINE" || type === "STRIKE_THROUGH";

      setSkipNextFocusUpdate(true);

      setTimeout(() => {
        appDispatch({ type: "FORMATTER", payload: { selectedRow: selectedObj?.selectedRow, type: type, isTrackChanges: actionState.trackChanges } })
      }, 100);

      let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
      if (rowHtml) {
        appDispatch({
          type: "ADD_HISTORY",
          payload: {
            id: selectedObj?.selectedRow.id,
            history: rowHtml.innerHTML, // Updated HTML with <del>
            state: selectedObj?.selectedRow.state,
            tStatusType: selectedObj?.selectedRow.tStatusType,
            tStatusValue: selectedObj?.selectedRow.tStatusValue,
          },
        });
      }

      let x = appState.formatter.format;
      let act: any = appState.formatter.active;
      if (x.includes(type) && act.find((i: any) => { if (i.name === type) return i.active })?.active) {
        x = x.filter((i: any) => i !== type)
        act.forEach((el: any) => {
          if (el.name === type) {
            el.active = false;
          }
        });
      } else {
        x.push(type);
        act.forEach((el: any) => {
          if (el.name === 'SUPERSCRIPT' && el.active === true && type === 'SUBSCRIPT') {
            el.active = false;
          } else if (el.name === 'SUBSCRIPT' && el.active === true && type === 'SUPERSCRIPT') {
            el.active = false;
          }
        });
        act.forEach((el: any) => {
          if (el.name === type) {
            el.active = true;
          }
        });
      }
      // console.log("else   xxxx: ", x.includes(type))
      // console.log("else   actt: ", act.find((i: any) => { if (i.name === type) return i.active })?.active)
      appState.formatter.format = x;
      appState.formatter.active = act;
      // setTimeout(() => {
      //   const currentRow = appState.data.find((row: any) => row.id === selectedObj?.selectedRow?.id);
      //   if (currentRow)
      //     appDispatch({ type: 'UPDATE_TRANSLATION_DATA', payload: currentRow });
      // }, 500);

    }
    else {
      actionDispatch({ type: type });
    }
  };

  const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackBarOpen(false);
    setMergeErrorSnackBar(false);
  };

  const handlePretranslation = () => {
    if (appState.data.length > 150) {
      setPreTranslateStatus(1);
    }
    let copyVal = 1;
    if (appState.hitPreTranslationAllPages == 1) {
      copyVal = 2
    } else if (appState.hitPreTranslationAllPages == 2) {
      copyVal = 1
    }
    // appDispatch({ type: 'PRE_TRANSLATION_ALL_PAGES', payload: copyVal });

    appDispatch({
      type: 'PRE_TRANSLATION_ALL_PAGES',
      payload: {
        copyVal,
        autoPopulateInteger: autoPopulateIntegerVal, // this will be true or false
      },
    });
    setOpenPretranslation(false);
  }

  const handlePretranslationClose = () => {
    setOpenPretranslation(false);
  };

  return (
    <Box className={classes.sticky}>
      {/*{appState.selectedService.isAssigned == 1 && }*/}
      {appState.selectedService.isAssigned == 1 ? ButtonsList.map((item: any, idx1: number) => {
        if (item.length > 3) {
          if (['docx', 'xlsx', 'pptx'].some(ext => appState.selectedFile.filename.endsWith(ext))) {
            return <Card className={classes.actionWrap}
              key={idx1}
            >
              <CardContent>
                <ButtonGroup
                  className={classes.buttonGroup}
                  variant="outlined"
                  color="default"
                >
                  {item.map((btn: IButton, idx2: number) => {
                    return <Button
                      disabled={appState.selectedService.isAssigned == 0 ? true : false}
                      id={"btn-id" + btn.type}
                      className={(appState.formatter.format.includes(btn.type)
                        && appState.formatter?.active.find((i: any) => { if (i.name === btn.type) return i })?.active) ? "btn-active" : ""}
                      onClick={(e) => handleClick(btn.type)} key={idx2}>
                      {btn.icon}
                    </Button>
                  }
                  )}
                </ButtonGroup>
              </CardContent>
            </Card>
          }
        }
        else {
          return <ActionWraper
            actionState={actionState}
            appState={appState}
            appDispatch={appDispatch}
            headerData={headerData}
            setVerify={setVerify}
            verify={verify}
            actionButtons={item}
            btnClick={handleClick}
            key={idx1}
            setNotConfirmed={setNotConfirmed}
            setTempPage={setTempPage}
            rowsPerPage={rowsPerPage}
            searchedId={searchedId}
            currentPage={currentPage}
            actionDispatch={actionDispatch}
            splitLimitAlert={splitLimitAlert}
            setSplitLimitAlert={setSplitLimitAlert}
            splitError={splitError}
            setSplitError={setSplitError}
          />
        }
      }
      ) : ButtonsList.map((item: any, idx1: number) => {
        if (item.length > 3) {
          // return <Card className={classes.actionWrap}
          //   key={idx1}
          // >
          //   <CardContent>
          //     <ButtonGroup
          //       className={classes.buttonGroup}
          //       variant="outlined"
          //       color="default"
          //     >
          //       {item.map((btn: IButton, idx2: number) => {
          //         return <Button
          //           disabled={appState.selectedService.isAssigned == 0 ? true : false}
          //           id={"btn-id" + btn.type}
          //           className={(appState.formatter.format.includes(btn.type)
          //             && appState.formatter?.active.find((i: any) => { if (i.name === btn.type) return i })?.active) ? "btn-active" : ""}
          //           onClick={(e) => handleClick(btn.type)} key={idx2}>
          //           {btn.icon}
          //         </Button>
          //       }
          //       )}
          //     </ButtonGroup>
          //   </CardContent>
          // </Card>
        } else {
          return <ActionWraper
            actionState={actionState}
            appState={appState}
            appDispatch={appDispatch}
            headerData={headerData}
            setVerify={setVerify}
            verify={verify}
            actionButtons={item}
            btnClick={handleClick}
            key={idx1}
            setNotConfirmed={setNotConfirmed}
            setTempPage={setTempPage}
            rowsPerPage={rowsPerPage}
            searchedId={searchedId}
            currentPage={currentPage}
            actionDispatch={actionDispatch}
            splitLimitAlert={splitLimitAlert}
            setSplitLimitAlert={setSplitLimitAlert}
            splitError={splitError}
            setSplitError={setSplitError}
          />
        }
      }
      )}

      {openPretranslation && (
        <Box>
          <Dialog
            open={openPretranslation}
            onClose={handlePretranslationClose}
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
              {t('editorMenu.preTranslationMatching')}
            </DialogTitle>

            <DialogContent
              className={classes.dialogContent}
            >
              {/* <DialogContentText id="alert-dialog-description">
                    {t('verify.areYouSure')}
                  </DialogContentText> */}
              <TextField
                fullWidth
                variant="outlined"
                type="number"
                inputProps={{
                  min: 70,
                  max: 100,
                }}
                className={classes.textField}
                value={preTranslationValue}
                onChange={(e: any) => {
                  const re = /^[0-9]+$/;
                  if (e.target.value === "" || re.test(e.target.value)) {
                    setPretranslationValue(e.target.value);
                  }
                }}
                InputProps={{
                  endAdornment: <InputAdornment position="end">%</InputAdornment>,
                }}
              />
              <Typography color="error" style={{ marginTop: "8px", marginBottom: '20px', fontSize: "12px" }}>
                {t('editorMenu.matchingValue')}
              </Typography>

              <FormControlLabel
                control={
                  <Checkbox
                    checked={autoPopulateIntegerVal}
                    onChange={(event: any) => {
                      setAutoPopulateIntegerVal(event.target.checked)
                    }}
                    name="autoPopulateIntegerVal"
                    size="small"
                    style={{ color: "#f77d3d !important" }}
                  />
                }
                label="Auto-populate the integer or decimal segments"
              />
            </DialogContent>

            <DialogActions
              className={classes.dialogActions}
            >
              <Button
                onClick={() => handlePretranslation()}
                color="primary"
                variant="contained"
                autoFocus
                disabled={!(preTranslationValue >= 70 && preTranslationValue <= 100)}
              >
                {t('editorMenu.apply')}
              </Button>
              <Button onClick={handlePretranslationClose} autoFocus>
                {t('editorMenu.close')}
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      )
      }

      <Snackbar className={classes.snackBarStyles} anchorOrigin={{ vertical, horizontal }} open={snackBarOpen}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {(!(getCurrentSegment().length > 0) && selectedObj?.selected) && t('editorMenu.lastSegMerge')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={mergeErrorSnackBar}
        autoHideDuration={3000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {mergeError}
        </Alert>
      </Snackbar>

      <CustomSnackbar
        error={gqlError}
        open={gqlErrorSnackBar}
        onClose={handleErrorSnackBarClose}
      />
    </Box >
  );
};

export default React.memo(EditorMenu);