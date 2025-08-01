import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardContent,
  Button,
  ButtonGroup,
  MenuItem,
  Menu,
  Fade,
  Box,
  IconButton,
  Modal,
  FormControlLabel,
  Checkbox,
  Tooltip,
  Snackbar,
  Divider,
  Paper,
  Typography,
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import { ExpandMoreIcon } from "src/material-ui";
import { IButton } from "./Interfaces";
import { IAppState } from "src/interfaces";
import useStyles from "./EditorMenuStyles";
import { IState } from "./ActionReducer";
import LaunchIcon from "@material-ui/icons/Launch";
import CheckBoxBasic from "./CheckBoxBasic";
import CheckBoxCommon from "./CheckBoxCommon";
import CheckBoxAdvance from "./CheckBoxAdvance";
import { withStyles, Theme } from "@material-ui/core/styles";
import { useLazyQuery, useMutation } from '@apollo/client';
import SAVE_SEGMENTS from 'src/helpers/mutations/saveSegmentTranslation';
import UPDATE_PROJECT_SETTINGS from 'src/helpers/mutations/updateProjectSettings';
import { useTranslation } from "react-i18next";
import CloseIcon from '@material-ui/icons/Close';
import VERIFY_SEGMENT from "src/helpers/mutations/verifySegment";
import { Alert } from "@material-ui/lab";
import APPLY_MACHINE_TRANSLATION_ALL_PAGES from "src/helpers/mutations/applyMachineTranslationOnAllPages";
import PROJECT_DETAIL from "src/helpers/queries/ProjectDetailsById";
import SplitSegment from "./SplitSegment";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";
import LOCK_OR_UNLOCK from "src/helpers/mutations/lockOrUnlock";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import ConfirmationDialogue from "./ConfirmationDialogue";
import { handleTooltip, tooltipTitle } from "src/helpers/custom-hooks/HandleTooltip";
import { handleEditorMenuActions } from "src/helpers/custom-hooks/HandleEditorMenuActions";
import { getQueryParam } from "src/helpers/custom-hooks/GetQueryParam";

interface IProps {
  actionButtons: IButton[];
  appState: IAppState;
  actionState: IState;
  btnClick: Function;
  appDispatch: Function;
  headerData: any,
  setVerify: any,
  verify: any,
  setNotConfirmed: Function;
  setTempPage: Function;
  rowsPerPage: any,
  searchedId: any,
  currentPage: any,
  actionDispatch: any,
  splitLimitAlert: any,
  setSplitLimitAlert: any,
  splitError: any,
  setSplitError: any,
}
interface IAnchor {
  [x: number]: Element | ((element: Element) => Element) | null | undefined;
}

const ActionWraper = ({
  actionButtons,
  btnClick,
  appState,
  actionState,
  appDispatch,
  headerData,
  setVerify,
  verify,
  setNotConfirmed,
  setTempPage,
  rowsPerPage,
  searchedId,
  currentPage,
  actionDispatch,
  splitLimitAlert,
  setSplitLimitAlert,
  splitError,
  setSplitError,
}: IProps) => {
  // const [app, setApp]: any = React.useState(appState);
  const classes = useStyles();
  const [anchorEl, setAnchorEl]: any = useState<IAnchor>();
  // const [state1, dispatch] = useReducer(AppReducer, initialState);
  const [open, setOpen] = useState(false);
  const [SaveSegments, { data, loading }] = useMutation(SAVE_SEGMENTS, { errorPolicy: 'all' });

  const [saveAlert, setSaveAlert] = useState('');
  const [isActive, setIsActive] = useState(0.5);
  const [mtAlert, setMTAlert] = React.useState(false);
  const [splitAlert, setSplitAlert] = React.useState(false);
  const [splitLock, setSplitLock] = React.useState(false);
  const [splitModalOpen, setSplitModalOpen] = useState(false);

  const { selectedObj, handleSelect } = useSelectedObj();

  const {
    gqlError,
    gqlErrorSnackBar,
    handleErrorSnackBarClose,
    handleError,
  } = useErrorHandler();

  const [snackBarOpen, setSnackBarOpen] = React.useState(false);

  const [copyCurrentPage, setCopyCurrentPage] = React.useState(false);
  const [clearCurrentPage, setClearCurrentPage] = React.useState(false);

  const [snackBarState, setSnackBarState]: any = useState({
    vertical: 'bottom',
    horizontal: 'right',
  });

  const { vertical, horizontal }: any = snackBarState;
  const prevFiltersRef: any = useRef([]);

  const disableBtn = ["COPY", "CLEAR", "TRANSLATE_SEGMENT", "ACCEPT_AND_MOVE", "REJECT_AND_MOVE"]

  const handleModalOpen = () => {
    setOpen(true);
    // setMenuItemClicked(true);
  };

  let isRO = getQueryParam('ro');
  let role = getQueryParam('role');
  let fileId = getQueryParam('fileId');
  let tl = getQueryParam('tl');
  let type = getQueryParam('type');


  // const [getCurrentUserDetails, { data: userData, error: userError }] = useLazyQuery(
  //   GET_CURRENT_USER_DETAILS, { fetchPolicy: 'no-cache' }
  // );

  const [GetProjectDetailById, { data: projectSettingsData, error: peojectSettingsError }] = useLazyQuery(
    PROJECT_DETAIL, { fetchPolicy: 'no-cache' }
  );
  // useEffect(() => {
  //   if (userData) {
  //     appDispatch({ type: "SET_CURRENT_USER", payload: userData?.getCurrentUserDetails });
  //   }
  // }, [userData]);

  useEffect(() => {
    appDispatch({ type: "SET_PROJECT_SETTINGS", payload: projectSettingsData?.getProjectDetailById?.settings });
  }, [projectSettingsData]);

  const handleModalClose = () => {
    setOpen(false);

    // getCurrentUserDetails();

    GetProjectDetailById({
      variables: {
        id: headerData?.id,
        readonly: isRO == "1" ? 1 : 0,
        role: role,
        fileId: fileId + "",
        tl: tl ? tl : "",
        service: type?.toLowerCase(),
        jobId: getQueryParam('jobId') ? parseInt(getQueryParam('jobId') + "") : null
      }
    });

    // setMenuItemClicked(false);
  };

  const [menuItemClicked, setMenuItemClicked] = useState(false);

  useEffect(() => {
    const handleBodyClick = () => {
      if (document.body.classList.contains("open")) {
        document.body.classList.remove("fixed-position");
        document.body.classList.remove("sticky-position");
        document.body.classList.remove("open");
      }
    };

    document.body.addEventListener("click", handleBodyClick);

    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, []);

  useEffect(() => {
    if (menuItemClicked) {
      setTimeout(function () {
        document.body.removeAttribute("style");
        document.body.classList.add("sticky-position");
        document.body.classList.add("open");
        setMenuItemClicked(true);

      }, 1);
    } else {
      setTimeout(function () {
        document.body.removeAttribute("style");
        document.body.classList.remove("sticky-position");
        document.body.classList.remove("open");
        setMenuItemClicked(false);

      }, 1);
    }
  }, [menuItemClicked]);

  useEffect(() => {
    if (open) {
      setTimeout(function () {
        document.body.removeAttribute("style");
        document.body.classList.add("fixed-position");
        document.body.classList.add("open");
      }, 1);
    } else {
      setTimeout(function () {
        document.body.removeAttribute("style");
        document.body.classList.remove("fixed-position");
        document.body.classList.remove("open");
      }, 1);
    }
  }, [open]);

  const advance: any = localStorage.getItem("advance");
  const [applyMachineTranslationOnAllPages, { loading: loadingMachineTranslation }] = useMutation(APPLY_MACHINE_TRANSLATION_ALL_PAGES, {
    errorPolicy: 'all',
    variables: {
      data: {
        sl: headerData?.sl?.code,
        projectId: headerData?.id,
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        engine: advance ? JSON.parse(advance)[1].children[0].inputValue + " Translate" : 'Google Translate',
        segmentIds: [],
        ignoreTags: false,
        isTrackOn: actionState.trackChanges,
        start: appState.data[0]?.key + "",
        end: appState.data[appState.data.length - 1]?.key + ""
      }
    },
    onCompleted: (data: any) => {
      // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      if (appState.searchFilters?.queryExecute === true || appState.searchFilters?.queryExecute === 1) {
        appDispatch({
          type: "QUERY_EXECUTE_FILTERS",
          payload: 2
        });
      } else {
        appDispatch({
          type: "QUERY_EXECUTE_FILTERS",
          payload: 1
        });
      }

      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const startVal = getQueryParam('start');

  const endVal = getQueryParam('end');

  let startParam: any = 0;
  let endParam: any = 0;

  if (typeof startVal != "undefined" && startVal) {
    startParam = parseInt(startVal);
  }
  if (typeof endVal != "undefined" && endVal) {
    endParam = parseInt(endVal);
  }

  const [LockOrUnlock, { loading: isLockLoading }] = useMutation(LOCK_OR_UNLOCK, {
    errorPolicy: 'all',
    onCompleted: (data: any) => {
      setVerify(!verify);
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
      handleError(error);
    }
  });

  const [verifySegment, { loading: loadingCopySegments }] = useMutation(VERIFY_SEGMENT, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        segmentIds: [],
        service: appState.selectedService.code,
        start: startParam ? startParam : 0,
        end: endParam ? endParam : 0,
      }
    },
    onCompleted: (data: any) => {
      setVerify(!verify);
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const LightTooltip = withStyles((theme: Theme) => ({
    tooltip: {
      backgroundColor: theme.palette.common.white,
      color: "#494949",
      border: "1px solid #E0E0E0",
      fontSize: 12,
      margin: "2px 0",
    },
  }))(Tooltip);

  const { t } = useTranslation();


  const dotCount: any = () => {
    let selectedSegment = selectedObj?.selectedRow?.source;
    let dot = (selectedSegment?.match(/\./g) || []).length;
    return dot;
  }


  const handleClick = (
    event: React.MouseEvent<HTMLElement>,
    index: number,
    val: any
  ) => {

    const resetHistory: any = [
      'MERGE',
      'SPLIT',
      'SHOW_CODE',
      // 'PRE_TRANSLATION',
      'VERIFY',
    ];

    if (val !== "SHOW_CODE" && val !== "UNDO" && val !== "REDO" && val !== "MERGE" && val !== "SPLIT" && val !== "WHITE_SPACES" && val !== "PRE_TRANSLATION" && val !== "REPLACE" && val !== "SEARCH" && val !== "VERIFY") {
      setMenuItemClicked(val);
    }

    if (val === "MACHINE_TRANSLATION") {
      setIsActive(1);
    }

    if (val === "VERIFY") {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      verifySegment();
    }

    if (val === "SPLIT") {

      if (selectedObj?.selectedSegments?.length > 1) {
        setSplitAlert(true);
      }
      else if (selectedObj?.selectedRow.isLocked) {
        setSplitLock(true);
      }
      else if (selectedObj?.selectedSegments?.length === 1) {
        setSplitModalOpen(true);
      }
      else {
        setSnackBarOpen(true);
      }

      // if (selectedObj?.selected) {
      //   if (dotCount() > 1) {
      //     // There are more than one dot in the source
      //     // Only then you can perform split
      //     appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      //     localStorage.setItem("current_segment", JSON.stringify(selectedObj?.selectedRow.id));
      //     splitSegment();
      //   }
      //   else {
      //     setSnackBarOpen(true);
      //   }
      // }
      // else {
      //   setSnackBarOpen(true);
      // }
    }

    if (val) {
      btnClick(val);
    }

    setAnchorEl({ ...anchorEl, [index]: event.currentTarget });

    if (resetHistory.includes(val)) {
      appDispatch({ type: "RESET_HISTORY" })
    }

  };

  const handleClose = (index: number) => {
    setAnchorEl({ ...anchorEl, [index]: null });
  };


  useEffect(() => {
    if (saveAlert !== '') {
    }
  }, [saveAlert]);

  if (data?.saveSegmentTranslation?.status === 'ok' && !loading) {
    if (saveAlert === '')
      setSaveAlert(data?.saveSegmentTranslation?.status);
  }

  const [currentFilters, setCurrentFilters] = useState([
    {
      name: t('filters.segmentFiltering'),
      status: true,
    },
  ]);

  useEffect(() => {
    setCurrentFilters([
      {
        name: t('filters.segmentFiltering'),
        status: true,
      }
    ]);
  }, [t]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    name: string,
    index: number
  ) => {
    const check = event.target.checked;
    const data: any = { name: name, status: check };
    // if (name === t('filters.allSegments') && event.target.checked === false) {
    //   setCurrentFIlters([{ name: t('filters.segmentFiltering'), status: true }]);
    // }


    if (name === t('filters.allSegments')) {
      setCurrentFilters([{ name: t('filters.allSegments'), status: true }]);
    }
    else if (name !== t('filters.allSegments') && event.target.checked === true) {
      currentFilters.push(data);
      setCurrentFilters((prev) => {
        const newState = prev.filter((prev) => prev.name !== t('filters.allSegments'));
        return newState;
      });
    } else if (event.target.checked === false) {
      const updatedFilters = currentFilters.filter((prev) => prev.name !== data.name);
      setCurrentFilters(updatedFilters);

      // if (selectedObj?.selectedRow?.id && selectedObj?.selectedRow?.selectedKey) {
      //   handleSelect({ id: selectedObj?.selectedRow?.id, key: selectedObj?.selectedRow?.selectedKey, data: appState.data, segmentFilters: appState.segmentFilters });
      // }

      if (currentFilters.length === 1) {
        setCurrentFilters([{ name: t('filters.allSegments'), status: true }]);
      }
    }
  };

  const isTag = (text: string) => {
    return /^(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})$/ig.test(text);
  }

  useEffect(() => {
    const filters: any = currentFilters.map((item: any) => item.name);

    let isEmpty = filters.includes(t('filters.empty')) ? true : false;
    let targetSameAsSource = filters.includes(t('common.targetSame')) ? true : false;
    let isLocked = filters.includes(t('filters.locked')) ? true : false;
    let isUnLocked = filters.includes(t('filters.unlocked')) ? true : false;
    let isTranslated = filters.includes(t('common.translated')) ? true : false;
    let isReviewed = filters.includes(t('common.reviewed')) ? true : false;
    let isRejected = filters.includes(t('filters.rejected')) ? true : false;
    let isUnconfirmed = filters.includes(t('filters.unconfirmed')) ? true : false;
    let isNotTranslated = filters.includes(t('filters.notTranslated')) ? true : false;
    let isDraft = filters.includes(t('filters.draft')) ? true : false;
    let isApproved = filters.includes(t('filters.approved')) ? true : false;
    let isAT = filters.includes(t('filters.autoTranslate')) ? true : false;
    let isContainTags = filters.includes(t('filters.containsTags')) ? true : false;
    let isTrackChanges = filters.includes(t('common.trackChanges')) ? true : false;
    let isHundredMatches = filters.includes(t('filters.hundredMatches')) ? true : false;
    let fuzzyMatches = filters.includes(t('filters.fuzzyMatches')) ? true : false;
    let contextMatches = filters.includes(t('filters.contextMatches')) ? true : false;
    let errorWarning = filters.includes(t('filters.errorWarning')) ? true : false;

    appDispatch({
      type: "SET_SEGMENT_FILTERS",
      payload: {
        isEmpty: isEmpty,
        targetSameAsSource: targetSameAsSource,
        isLocked: isLocked,
        isUnLocked: isUnLocked,
        isTranslated: isTranslated,
        isReviewed: isReviewed,
        isRejected: isRejected,
        isUnconfirmed: isUnconfirmed,
        isNotTranslated: isNotTranslated,
        isDraft: isDraft,
        isApproved: isApproved,
        isAT: isAT,
        isContainTags: isContainTags,
        isTrackChanges: isTrackChanges,
        hundredPercentMatch: isHundredMatches,
        fuzzyMatch: fuzzyMatches,
        contextMatch: contextMatches,
        isErrorWarning: errorWarning,
      }
    });

    const lastTurnedOff = prevFiltersRef.current.find((filter: any) =>
      filter.status === true && !currentFilters.some(f => f.name === filter.name && f.status === true)
    );
    prevFiltersRef.current = currentFilters;

    if (lastTurnedOff && (!filters.length || (filters.length === 1 && [t('filters.segmentFiltering'), t('filters.allSegments')].includes(filters[0]))) && selectedObj?.selectedKey > 0) {
      // To jump on the selected segment page after clearing filters:
      const calculatedPage = Math.ceil(selectedObj?.selectedKey / rowsPerPage);
      setTempPage(calculatedPage == 1 ? 0 : calculatedPage);
      handleClose(0);
    } else {
      if (appState.hitSearchFilters != 1) {
        appDispatch({
          type: "SEARCH_HIT_FILTERS",
          payload: 1
        });
      } else {
        appDispatch({
          type: "SEARCH_HIT_FILTERS",
          payload: 2
        });
      }
    }
  }, [currentFilters]);

  const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackBarOpen(false);
    setMTAlert(false);
    setSplitAlert(false);
    setSplitLock(false);
    setSplitLimitAlert(false);
  };

  const isTrackChangeDisabled = () => {
    const { selectedService } = appState;
    const { trackChanges } = actionState;

    if ((selectedService.isAssigned === 0 && selectedService.code === 'proofreading') || trackChanges === false) {
      return true;
    }

    return (selectedService.isAssigned === 1 && selectedService.code !== 'proofreading');
  };

  const isButtonDisabled = (type: any) => {
    const isSelected = selectedObj?.selectedSegments?.length === 0;
    // if ((disableBtn.includes(type) && isSelected) || (type === "CONFIRM" && checkInnerHtmlNotEmpty())) {
    if (((disableBtn.includes(type) && selectedObj?.selected === 0)
      || (type === "CONFIRM" && isSelected)
      || (type === "COPY" && !selectedObj?.selectedSegments?.some((item: any) => item.isLocked === false))
      || (type === "CLEAR" && !selectedObj?.selectedSegments?.some((item: any) => item.isLocked === false))
      || (type === "COPY_ALL" && !appState.data.some((item: any) => item.isLocked === false))
      || (type === "CLEAR_ALL" && !appState.data.some((item: any) => item.isLocked === false)
      ))) {
      return true;
    }
    return false;
  };

  const borderedButtons = ["CLEAR_TEXT", "UNDO", "WHITE_SPACES", "PRE_TRANSLATION", "LOCK", "MERGE", "REJECT", "BATCH_TASK", "ADD_TERM", "VERIFY", "ALL_SEGMENTS"]

  const getBtnClass = (type: any) => {
    const classesList = [];

    if (["MERGE", "SPLIT", "VERIFY"].includes(type)) classesList.push(classes.singleActionBtn); else classesList.push(classes.singleBtn);
    if (type === "WHITE_SPACES" && actionState.showWhiteSpace) classesList.push(classes.activeBtn);
    if (type === "TRACK" && actionState.trackChanges) classesList.push(classes.activeBtn);
    if (type === "REPLACE" && appState.expandReplace && appState.expandSearch) classesList.push(classes.activeBtn);
    if (type === "SEARCH" && appState.expandSearch) classesList.push(classes.activeBtn);
    if (type === "TRACK")
      classesList.push(classes.bigBtn);

    return classesList.join(' ');
  };

  const handleMenuClick = (index: number, type: string) => {
    handleEditorMenuActions({
      index, type, selectedObj, appState, appDispatch, headerData,
      handleSelect, actionDispatch, setNotConfirmed,
      setCopyCurrentPage, setSaveAlert, setClearCurrentPage, setMTAlert,
      handleClose, LockOrUnlock
    })
  }

  return (
    <>
      <Box
        className={classes.actionWrap}
        sx={{
          flexDirection: 'column',
          borderRight: borderedButtons.includes(actionButtons[0]?.type) ? '1px solid #DBDBDB' : ''
        }}
      >
        {actionButtons.map((item: IButton, index) => (
          !(item.type === "MACHINE_TRANSLATION") && (
            <Box sx={{ width: '100%', height: actionButtons.length === 2 ? 'auto' : '100%', display: 'flex', justifyContent: 'center' }} key={index} className={'main-button'}>
              <Button
                disabled={appState.selectedService.isAssigned == 0
                  || (item.type === "SPLIT" && (appState.translationDataLoading || selectedObj?.selected === 0))
                  || (item.type === "MERGE" && (appState.translationDataLoading || selectedObj?.selected === 0))
                  || (item.type === "UNDO" && (appState.undoHistory.length === 0))
                  || (item.type === "LOCK" && selectedObj?.selectedSegments?.every((item: any) => item.isLocked))
                  || (item.type === "UNLOCK" && selectedObj?.selectedSegments?.every((item: any) => !item.isLocked))
                  || (item.type === "REDO" && appState.redoHistory.length === 0) ? true : false
                || (item.type === "REPLACE" && (!appState.expandSearch))
                }
                disableRipple
                className={getBtnClass(item.type)}
                style={{ padding: item.type === "SPLIT" ? '6px 3px 6px 10px' : item.type === "MERGE" ? '6px 10px 6px 3px' : '6px 10px' }}
                onClick={(e: React.MouseEvent<HTMLElement>) => handleClick(e, index, item.type)}
              >
                <LightTooltip
                  title={t(tooltipTitle(item.type)) as any}
                  placement="bottom-start"
                  open={handleTooltip(item)}
                >
                  <Box
                    display={'flex'}
                    flexDirection={actionButtons.length === 2 ? 'row' : 'column'}
                    alignItems="center"
                    justifyContent="center"
                    width="100%"
                    className={item.type === "MERGE" || item.type === "SPLIT" || item.type === "VERIFY" ? classes.actionBtn : ''}
                    style={{
                      opacity:
                        appState.selectedService.isAssigned == 0 ||
                          (item.type === "SPLIT" && (appState.translationDataLoading || selectedObj?.selected === 0)) ||
                          (item.type === "MERGE" && (appState.translationDataLoading || selectedObj?.selected === 0)) ||
                          (item.type === "UNDO" && appState.undoHistory.length === 0) ||
                          (item.type === "LOCK" && selectedObj?.selectedSegments?.every((item: any) => item.isLocked)) ||
                          (item.type === "UNLOCK" && selectedObj?.selectedSegments?.every((item: any) => !item.isLocked)) ||
                          (item.type === "REDO" && appState.redoHistory.length === 0) ||
                          (item.type === "REPLACE" && !appState.expandSearch)
                          ? 0.5
                          : 1
                    }}
                  >
                    {actionButtons.length === 2 ? (
                      <Box className={classes.rowButton}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>{item.icon}</Box>
                        <Typography id="actionBtnLabel" className={classes.doubleBtnLabel}>{t(item.name)}</Typography>
                      </Box>
                    ) : (
                      <>
                        <Box sx={{ display: 'flex' }}>
                          {item.icon}
                        </Box>
                        <Typography id="actionBtnLabel1" className={classes.buttonLabel}>
                          {t(item.name)}
                        </Typography>
                        {item.options && (
                          <Box id="arrowDownIcon" sx={{ display: 'flex' }}>
                            <Icons.ArrowDown className="ignore-fill" />
                          </Box>
                        )}
                      </>
                    )}

                    {
                      item.type === "VERIFY" && (
                        <React.Fragment key="item.type">
                          <IconButton
                            disabled={appState.selectedService.isAssigned == 0 ? true : false}
                            onClick={handleModalOpen}
                            size={"small"}
                            className={classes.verifyBadge}
                          >
                            <Icons.ArrowIcon className={classes.iconBtn} />
                          </IconButton>
                        </React.Fragment>
                      )
                    }
                  </Box>
                </LightTooltip>
              </Button>

              {anchorEl && item.options && (
                <Menu
                  id="UserMenu"
                  className={classes.headerMenu}
                  anchorEl={anchorEl[index]}
                  getContentAnchorEl={null}
                  keepMounted
                  // disableScrollLock={true}
                  open={Boolean(anchorEl[index])}
                  onClose={() => handleClose(index)}
                  TransitionComponent={Fade}
                  anchorOrigin={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                        vertical: "bottom",
                        horizontal: "left",
                      }
                      : {
                        vertical: "bottom",
                        horizontal: "right",
                      }
                  }
                  transformOrigin={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                        vertical: "top",
                        horizontal: "left",
                      }
                      : {
                        vertical: "top",
                        horizontal: "right",
                      }
                  }
                  PaperProps={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                        style: {
                          minWidth: 200,
                        },
                      }
                      : {
                        style: {
                          minWidth: 200,
                          height: "305px",
                          overflowY: "scroll",
                          paddingLeft: "15px",
                        },
                      }
                  }
                >
                  {item.type === "BATCH_TASK" &&
                    <Box>
                      <Box paddingX={2} marginBottom={0.5} color={'black'} fontSize={13}>
                        {t('editorMenu.allPagesActions')}
                      </Box>
                      <Divider />
                    </Box>
                  }
                  {item.options.map((option: any, optionIndex: number) => (
                    <Box key={optionIndex}>
                      {item.type === "ALL_SEGMENTS" ? (
                        <Box display={"flex"} flexDirection={"row"}>
                          <FormControlLabel
                            className={classes.labelStyle}
                            control={
                              <Checkbox
                                checked={currentFilters.some((item) => {
                                  if (item.name === t(option.name)) return true;
                                })}
                                onChange={(e) => handleChange(e, t(option.name), optionIndex)}
                                inputProps={{
                                  "aria-label": "primary checkbox",
                                }}
                                className={classes.checkboxColor}
                              />
                            }
                            label={
                              window?.navigator.userAgent.indexOf("Mac") !== -1
                                ? t(option.name).replace("Ctrl", "Cmd")
                                : t(option.name)
                            }
                          />
                        </Box>
                      ) : (
                        <React.Fragment key={"menu-" + optionIndex}>
                          <MenuItem
                            // onClick={() => handleEditorMenuActions({ index, option.type, })}
                            onClick={() => handleMenuClick(index, option.type)}
                            disabled={isButtonDisabled(option.type)}
                          >
                            {window?.navigator.userAgent.indexOf("Mac") !== -1
                              ? t(option.name).replace("Ctrl", "Cmd")
                              : option.type === "HIDE_DELETED_CONTENT"
                                ? (appState.hideDeletedContent ? t('editorMenu.showDeletedContent') : t("editorMenu.hideDeletedContent"))
                                : t(option.name)
                            }
                          </MenuItem>
                          {item.type === "BATCH_TASK" && optionIndex % 2 !== 0 ? <Divider /> : null}
                        </React.Fragment>
                      )}
                    </Box>
                  ))
                  }
                </Menu>
              )}

            </Box>
          )
        ))}

        <Modal
          open={open}
          onClose={handleModalClose}
          aria-labelledby="parent-modal-title"
          aria-describedby="parent-modal-description"
          className="MuiModal-root"
        >
          <Box className={classes.parentModalStyles}>
            <Box borderBottom={'1px solid #dedede'} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
              <Box className={classes.modalTitle} key={0}>
                {t('verify.listOfChecks')}
              </Box>
              <IconButton className={classes.closeButton} onClick={handleModalClose}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box className={classes.modalBody} key={1}>
              <Box
                sx={{ display: "flex", justifyContent: "space-between" }}
              >
                <CheckBoxBasic actionState={actionState} appState={appState} appDispatch={appDispatch} />
                <CheckBoxCommon actionState={actionState} appState={appState} appDispatch={appDispatch} projectId={headerData?.id} />
                <CheckBoxAdvance headerData={headerData} actionState={actionState} appState={appState} appDispatch={appDispatch} />

              </Box>
            </Box>
            <Box className={classes.modalFooter} key={2}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleModalClose}
              >
                {t('verify.close')}
              </Button>
            </Box>
          </Box>
        </Modal>
      </Box >

      {splitModalOpen &&
        <SplitSegment currentPage={currentPage} projectId={headerData?.id} searchedId={searchedId} rowsPerPage={rowsPerPage} setSplitLimitAlert={setSplitLimitAlert} setSplitError={setSplitError} splitModalOpen={splitModalOpen} setSplitModalOpen={setSplitModalOpen} appState={appState} appDispatch={appDispatch} />
      }

      {
        (copyCurrentPage || clearCurrentPage) && (
          <ConfirmationDialogue
            showConfirmModal={copyCurrentPage || clearCurrentPage}
            title={copyCurrentPage ? t('editorMenu.copyAllTitle') : t('editorMenu.clearAllTitle')}
            message={copyCurrentPage ? t('editorMenu.areYouSureCopyAll') : t('editorMenu.areYouSureClearAll')}
            handleYes={() => {
              appDispatch({
                type: copyCurrentPage ? "COPY_ALL" : "CLEAR_ALL",
                payload: appState
              });
              copyCurrentPage ? setCopyCurrentPage(false) : setClearCurrentPage(false);
            }}
            handleNo={() => { copyCurrentPage ? setCopyCurrentPage(false) : setClearCurrentPage(false); }}
          />
        )
      }


      <Snackbar className={classes.snackBarStyles} key={vertical + horizontal} anchorOrigin={{ vertical, horizontal }} open={snackBarOpen}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {(!(dotCount() > 1) && selectedObj?.selected) && t('editorMenu.noSplit')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.mtEnableAlert')} anchorOrigin={{ vertical, horizontal }} open={mtAlert}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.mtEnableAlert')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.splitAlert')} anchorOrigin={{ vertical, horizontal }} open={splitAlert}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.splitAlert')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.splitLocked')} anchorOrigin={{ vertical, horizontal }} open={splitLock}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.splitLocked')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={splitLimitAlert}
        autoHideDuration={4000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {splitError}
        </Alert>
      </Snackbar>

      <CustomSnackbar
        error={gqlError}
        open={gqlErrorSnackBar}
        onClose={handleErrorSnackBarClose}
      />
    </>
  );
};

export default React.memo(ActionWraper);
