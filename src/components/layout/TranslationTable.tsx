import React, { useEffect, useState, useCallback, useRef, useMemo } from "react";
import {
  Box,
  Divider,
  IconButton,
  Paper,
  Tooltip,
  Button,
  Snackbar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
  Link
} from "@material-ui/core";

import { withStyles, Theme } from '@material-ui/core/styles';
import { useLazyQuery, useMutation } from '@apollo/client';
import SAVE_SEGMENTS from 'src/helpers/mutations/saveSegmentTranslation';
import HandleFormatButtons from '../translation-table/HandleFormatButtons'
import CloseIcon from '@material-ui/icons/Close';

// @ts-ignore
import Mark from 'mark.js';
import { useTranslation } from "react-i18next";
import { Alert } from "@material-ui/lab";

import { useRenderTags } from "src/helpers";
import { IAppState, ISegment } from "src/interfaces";
import useStyles from "../../pages/home/HomeStyles";
import Menu from "../../components/menu/Menu";
import {
  RightClickFunction,
  TargetKeyDown,
  MakePropArray,
  ReplaceSearch,
} from "src/components/index";

import REPLACE_SEGMENT_TRANSLATION from "src/helpers/mutations/replaceSegmentTranslation";
import COPY_ALL_PAGES_SEGMENTS from "../../helpers/mutations/copyAllPagesSegmentTranslation";
import SEGMENT_TRANSLATIONS from "src/helpers/queries/GetSegmentTranslations";
import ACCEPT_REJECT_ALL_PAGES_SEGMENTS from "src/helpers/mutations/acceptRejectSegmentsOnAllPages";
import CREATE_PRE_TRANSLATION from "../../helpers/mutations/preTranslation";
import APPLY_MACHINE_TRANSLATION_ALL_PAGES from "src/helpers/mutations/applyMachineTranslationOnAllPages";
import CREATE_SINGLE_TERM_BASE from "../../helpers/mutations/createSingleTermBase";
import MERGE_SEGMENT from "src/helpers/mutations/mergeSegment";
import CONFIRM_SEGMENTS from "src/helpers/mutations/confirmSegments";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import VirtualizedTable from "./VirtualizedTable";
import CLEAR_ALL_SEGMENTS from "src/helpers/mutations/clearAllSsegments";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import SplitSegment from "../editor-menu/SplitSegment";

interface IProps {
  appState: IAppState;
  appDispatch: Function;
  actionDispatch: Function;
  toggle: any;
  setToggle: Function;
  // totalPages: any,
  currentPage: any,
  setTbRowData: any,
  headerData: any,
  setcurretPage: any,
  rowsPerPage: any,
  setRowsPerPage: any,
  projectId: any,
  setTempPage: any,
  actionState: any,
  // fromEditorMenu: any,
  // setFromEditorMenu: any,
  notConfirmed: any,
  setNotConfirmed: Function,
  setSearchedId: Function,
  expanded: any,
  fileProgress: any,
  preTranslateStatus: any,
  setPreTranslateStatus: any,
  progressData: any,
  searchedId: any,
  GetFileProgress: any,
  toggleTabs: any;
  setToggleTabs: any;
  setIsNumber: any;
  isNumber: any;
  preTranslationValue: any;
  setPretranslationValue: any,
  splitLimitAlert: any,
  setSplitLimitAlert: any,
  splitError: any,
  setSplitError: any,
  skipNextFocusUpdate: any,
  setSkipNextFocusUpdate: any,
}

const TranslationTable = ({ appState, appDispatch, actionDispatch, toggle, setToggle, currentPage, setTbRowData, headerData, setcurretPage, rowsPerPage,
  setRowsPerPage, projectId, setTempPage, actionState, notConfirmed, setNotConfirmed, setSearchedId, expanded, isNumber, fileProgress, preTranslateStatus,
  setPreTranslateStatus, progressData, searchedId, GetFileProgress, toggleTabs, setToggleTabs, setIsNumber, preTranslationValue,
  setPretranslationValue, splitLimitAlert, setSplitLimitAlert, splitError, setSplitError, skipNextFocusUpdate, setSkipNextFocusUpdate }: IProps) => {

  const classes = useStyles({});

  const { selectedObj, handleSelect } = useSelectedObj();

  const [caseSensitive, setCaseSensitive] = useState(false);
  const [propagaionData, setPropagaionData]: any = useState([]);
  const [translationData, setTranslationData]: any = useState([]);
  const [translationDataCount, setTranslationDataCount] = useState(0);
  const [selected, setSelected] = useState<string | number>(0);
  const [previousTarget, setPreviusTarget] = useState("");

  const [sourceText, setSourceText] = React.useState("");
  const [targetText, setTargetText] = React.useState("");
  const [tbComment, setTbComment]: any = useState("");
  const [tags, setTags]: any = useState(false);
  const [isReplaceAll, setIsReplaceAll]: any = useState(false);

  const [restrictSave, setRestrictSave]: any = useState(false);

  const [renderLock, setRenderLock]: any = useState(false);

  const isFocusInsideTable = useRef(true); // Track if focus is inside the table

  const [x, setX] = useState<any>(0);
  const [y, setY] = useState<any>(0);

  const [lock, setLock]: any = useState(false);
  const { t } = useTranslation();
  const { renderTags } = useRenderTags();

  const [value, setValue] = useState("");
  const [targetValue, setTargetValue] = useState("");

  const [flag, setFlag]: any = useState();

  const [draft, setDraft]: any = useState(false);
  const [isLocked, setIsLocked]: any = useState(false);

  const [scrollTop, setScrollTopState] = useState(0);

  const [anchorPoint, setAnchorPoint] = useState({ x: 0, y: 0 });
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [isEngineData, setIsEngineData] = useState(false);

  const [save, setSave] = useState(true);
  const [load, setLoad] = useState(false);
  const [lastFocusedRow, setLastFocusedRow] = useState<number | null>(null);
  const [changedRows, setChangedRows] = useState<number[]>([]);
  const [saveErrors, setSaveErrors] = useState<number[]>([]);

  const [pasteAlert, setPasteAlert] = useState(false);
  const [snackBarState, setSnackBarState]: any = useState({
    vertical: 'bottom',
    horizontal: 'right',
  });

  const { vertical, horizontal }: any = snackBarState;

  const [mtAlert, setMTAlert] = React.useState(false);

  const [firstSelectedRow, setFirstSelectedRow]: any = useState(null);

  const [toggleTag, setToggleTag] = useState(false);

  const [mergeError, setMergeError] = useState("");
  const [mergeErrorSnackBar, setMergeErrorSnackBar] = useState(false);
  const [boxHeight, setBoxHeight] = useState(0);

  const [visibleNotifications, setVisibleNotifications]: any = useState({});

  const [replacedSegments, setReplacedSegments]: any = useState([]);
  const [isFirstSegmentSelected, setIsFirstSegmentSelected] = useState(false);
  // const prevTmProgressRef = useRef(-1);  // Ref to store the previous tmProgress value


  const [toggleSplitModal, setToggleSplitModal] = useState(false);

  // Function to calculate the height dynamically
  const calculateHeight = () => {
    // Example: Subtracting 100px for any margin, padding, or other offsets
    const calculatedHeight = window.innerHeight;
    setBoxHeight(calculatedHeight);
  };

  useEffect(() => {
    // Initial height calculation
    calculateHeight();

    // Update the height when the window is resized
    window.addEventListener('resize', calculateHeight);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener('resize', calculateHeight);
  }, []);

  const getQueryParam = (parameterName: any) => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(parameterName);
  };

  const notifications = [
    { key: 'mtConverted', text: t('translationTable.mtInProgress'), condition: translationData.length > 1 && !visibleNotifications.dispatchJob && visibleNotifications.mtConverted },
    { key: 'tmInProgress', text: t('translationTable.tmInProgress'), condition: translationData.length > 1 && !visibleNotifications.dispatchJob && visibleNotifications.tmInProgress },
    { key: 'dispatchJob', text: t('translationTable.dispatchThisJob'), condition: translationData.length > 1 && visibleNotifications.dispatchJob },
  ];

  const isReadOnly: any = getQueryParam('ro');

  let rowHeight = 50;
  const notificationBarHeight = 37;
  const maxNotificationBars = 3;
  const visibleNotificationCount = Object.values(visibleNotifications).filter((val: any) => val).length;
  const notificationHeightAdjustment = Math.min(visibleNotificationCount, maxNotificationBars) * notificationBarHeight;

  // Calculate containerHeight with useMemo to optimize performance
  const containerHeight = useMemo(() => {
    if (expanded) {
      return Object.values(visibleNotifications).some((val: any) => val)
        ? boxHeight - (512 + notificationHeightAdjustment)
        : boxHeight - (512 + notificationHeightAdjustment);
    } else {
      if (Object.values(visibleNotifications).some((val: any) => val)) {
        return appState.selectedService.isAssigned === 1 ||
          (appState.selectedService.isAssigned === 0 && isReadOnly === "0")
          ? boxHeight - (262 + notificationHeightAdjustment)
          : boxHeight - 180;
      } else {
        return appState.selectedService.isAssigned === 1 ||
          (appState.selectedService.isAssigned === 0 && isReadOnly === "0")
          ? boxHeight - (262 + notificationHeightAdjustment)
          : boxHeight - 180;
      }
    }
  }, [expanded, visibleNotifications, appState.selectedService.isAssigned, isReadOnly, boxHeight, notificationHeightAdjustment]);

  // Adjust containerHeight based on expandReplace flag
  const adjustedContainerHeight: any = useMemo(() => {
    if (appState.expandReplace) {
      return (appState.expandReplace) ? containerHeight - 134 : containerHeight;
    }
    else if (appState.expandSearch) {
      return (appState.expandReplace || appState.expandSearch) ? containerHeight - 90 : containerHeight;
    }
    else {
      return containerHeight;
    }

  }, [appState.expandReplace, appState.expandSearch, containerHeight]);

  const visibleCount = useMemo(() => Math.ceil(adjustedContainerHeight / rowHeight), [adjustedContainerHeight, rowHeight]);
  const totalHeight = useMemo(() => translationData.length * rowHeight, [translationData.length, rowHeight]);
  const startIndex = useMemo(() => Math.floor(scrollTop / rowHeight), [scrollTop, rowHeight]);
  const endIndex = useMemo(() => Math.min(startIndex + visibleCount, translationData.length), [startIndex, visibleCount, translationData.length]);

  const containerRef: any = useRef<HTMLDivElement>(null);

  const {
    gqlError,
    gqlErrorSnackBar,
    handleErrorSnackBarClose,
    handleError,
  } = useErrorHandler();

  const [GetSegmentTranslations, { data, error }]: any = useLazyQuery(
    SEGMENT_TRANSLATIONS,
  );

  const [markOption, setMarkOption]: any = useState({
    'separateWordSearch': false,
    diacritics: true,
    accuracy: "partially",
    debug: false,
    caseSensitive: false,
    'done': function (totalMatches: any) {
      if (totalMatches) {
        setTranslationDataCount(totalMatches);
      }
      else {
        setTranslationDataCount(0);
      }
    }
  });

  const fetchFileProgress = async () => {
    if (appState.selectedFile.id && appState.selectedLanguage) {
      let start = null;
      let end = null;

      if (typeof startVal !== "undefined" && startVal) {
        start = parseInt(startVal);
      }
      if (typeof endVal !== "undefined" && endVal) {
        end = parseInt(endVal);
      }

      await GetFileProgress({
        variables: {
          projectId: projectId,
          fileId: appState.selectedFile.id,
          tl: appState.selectedLanguage,
          start: start,
          end: end,
          fromEditor: 1,
          state: appState.selectedService.code === "translation" || appState.mtpeService ? 'translated' : 'reviewed',
          jobId: getQueryParam('jobId') ? parseInt(getQueryParam('jobId') + "") : null
        }
      });
    }
  };


  const [ConfirmSegments, { loading: confirmLoading }] = useMutation(CONFIRM_SEGMENTS, {
    errorPolicy: 'all',
    onCompleted: (data: any) => {

      setTimeout(() => {
        handleSelect({ id: 0, key: 0, data: [], segmentFilters: [], resetSelected: true });

        if (appState.isConfirmed == 1) {
          appDispatch({ type: "CONFIRM_BIT_UPDATE", payload: 2 })
        }

        if (actionState.trackChanges) {
          setTimeout(() => {
            actionDispatch({ type: "REINITIALIZE_TRACK_CHANGES", payload: translationData });
          }, 500);
        }
        appDispatch({ type: "UPDATE_HISTORY" })
        setTranslationData([])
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

        fetchFileProgress();
      }, 2000);

    }, onError: (error: any) => {
      // setSaveErrors(true);
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
      setSave(false);

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const [SaveSegments, { loading: loadingSegments }] = useMutation(SAVE_SEGMENTS, {
    errorPolicy: 'all',
    onCompleted: (data: any) => {

      if (appState.isConfirmed == 1) {

        appDispatch({ type: "CONFIRM_BIT_UPDATE", payload: 2 })

      }

      if (actionState.trackChanges) {
        setTimeout(() => {
          actionDispatch({ type: "REINITIALIZE_TRACK_CHANGES", payload: translationData });
        }, 500);
      }

      appDispatch({ type: "UPDATE_HISTORY" });

      // if (data.saveSegmentTranslation.refresh === true) {
      //   appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });

      //   if (appState.searchFilters?.queryExecute === true || appState.searchFilters?.queryExecute === 1) {
      //     appDispatch({
      //       type: "QUERY_EXECUTE_FILTERS",
      //       payload: 2
      //     });
      //   } else {
      //     appDispatch({
      //       type: "QUERY_EXECUTE_FILTERS",
      //       payload: 1
      //     });
      //   }
      // }

      // if (!appState.updatedSegment?.id) {
      //   appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
      // }

    }, onError: (error: any) => {
      // setSaveErrors(true);
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
      setSave(false);

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);

    }
  });

  const [clearAllSourceSegment, { loading: loadingClearSegments }] = useMutation(CLEAR_ALL_SEGMENTS, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        segmentIds: appState.data.map((segment: any) => segment.id) || [],
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        isTrackOn: actionState.trackChanges,
        service: appState.selectedService.code,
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
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const [copyAllPagesSegments, { loading: loadingCopySegments }] = useMutation(COPY_ALL_PAGES_SEGMENTS, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        segmentIds: appState.data.map((segment: any) => segment.id) || [],
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        isTrackOn: actionState.trackChanges,
        service: appState.selectedService.code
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
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const [createPreTranslation, { loading: loadingPRESegments }] = useMutation(CREATE_PRE_TRANSLATION, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        isTrackOn: actionState.trackChanges,
        start: appState?.data && parseFloat(appState?.data[0]?.key + ""),
        end: appState?.data && parseFloat(appState?.data[appState?.data.length - 1]?.key + ""),
        preTranslationPercentage: parseInt(preTranslationValue),
        autoPopulateInteger: appState.autoPopulateIntegerVal,
      }
    },
    onCompleted: (data: any) => {
      // if (appState.data.length > 150) {
      //   const minusOne: any = -1;
      //   prevTmProgressRef.current = minusOne;
      // } else 
      if (appState.data.length <= 150) {
        setPreTranslateStatus(0)
        applyPreTranslation()
      }

      setPretranslationValue(headerData?.preTranslationPercentage);

    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  const [createTermBase, { loading: loadingAddTermBase }] = useMutation(CREATE_SINGLE_TERM_BASE, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        sl: headerData?.sl?.code,
        tl: appState.selectedLanguage,
        sourceTerm: sourceText,
        targetTerm: targetText,
        comment: tbComment,
      }
    },
    onCompleted: (data: any) => {
      // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });


    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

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
        segmentIds: selectedObj?.selectedSegments?.length > 1 && !appState.hitMachineTranslationAllPages ? selectedObj?.selectedSegments.map((segment: any) => segment.id) : [],
        ignoreTags: tags ? false : true,
        isTrackOn: actionState.trackChanges,
        start: appState.data[0]?.key,
        end: appState.data[appState.data.length - 1]?.key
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

  const getCurrentSegment: any = () => {
    let selected: any = selectedObj?.selectedRow?.id;
    let selectedIndex = appState.data.findIndex((row: any) => row.id === selected);
    if ((selectedIndex + 1) !== appState.data.length) {
      let nextSegment: any = appState.data[selectedIndex + 1]?.id;
      return [parseInt(selected), parseInt(nextSegment)];
    }
    return 0;
  }


  const startVal = getQueryParam('start');

  const endVal = getQueryParam('end');

  let startParam: any = null;
  let endParam: any = null;

  if (typeof startVal != "undefined" && startVal) {
    startParam = parseInt(startVal);
  }
  if (typeof endVal != "undefined" && endVal) {
    endParam = parseInt(endVal);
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
          start: startParam,
          end: endParam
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

  useEffect(() => {
    setVisibleNotifications({
      mtConverted: appState?.selectedFile?.mtConverted == 0,
      tmInProgress: preTranslateStatus !== 0,
      dispatchJob: getQueryParam('jobId') ? progressData?.getFileProgress?.allDone : fileProgress === 100,
    })
  }, [appState?.selectedFile?.mtConverted, preTranslateStatus, fileProgress, progressData?.getFileProgress?.allDone])



  useEffect(() => {
    setPreTranslateStatus(progressData?.getFileProgress?.tmProgress);
  }, [progressData])

  useEffect(() => {
    if (headerData?.id && appState.selectedFile.id && appState.selectedLanguage) {
      const url: any = new URL(process.env.REACT_APP_MERCURE_ENDPOINT + '/.well-known/mercure');
      url.searchParams.append('topic', `confirmSegments/${appState.selectedFile.id}/${appState.selectedLanguage}`);
      const eventSource = new EventSource(url);
      // The callback will be called every time an update is published
      eventSource.onmessage = () => {
        console.log("confirmSegments mercure hit...")

        let tempService = appState.selectedService;
        tempService = { ...tempService, isAssigned: 1 }
        appDispatch({ type: "SELECTED_SERVICE", payload: tempService, pagination: null });
        // Used to refresh data 
        setTimeout(() => {
          applyPreTranslation()
        }, 100);

      };
    }
  }, [headerData?.id, appState.selectedFile.id, appState.selectedLanguage]);

  useEffect(() => {
    localStorage.setItem("sl", headerData?.sl?.code);
    if (headerData?.id && appState.selectedFile.id && appState.selectedLanguage) {

      const url: any = new URL(process.env.REACT_APP_MERCURE_ENDPOINT + '/.well-known/mercure');
      url.searchParams.append('topic', `preTranslateStatus/${appState.selectedFile.id}/${appState.selectedLanguage}`);
      const eventSource = new EventSource(url);
      // The callback will be called every time an update is published
      eventSource.onmessage = () => {
        console.log("preTranslateStatus mercure hit...")

        let tempService = appState.selectedService;
        tempService = { ...tempService, isAssigned: 1 }
        appDispatch({ type: "SELECTED_SERVICE", payload: tempService, pagination: null });
        setPreTranslateStatus(0); // Remove pretranslation notification
        setTimeout(() => {
          applyPreTranslation()
        }, 100);
      };
    }
  }, [headerData?.id, appState.selectedFile.id, appState.selectedLanguage]);


  // useEffect(() => {
  //   actionDispatch({ type: "REINITIALIZE_TRACK_CHANGES", payload: translationData });
  //   if (appState.searchFilters.source !== "" || appState.searchFilters.target !== "") {
  //     handleBothSearches([".sourceText", ".targetText"], [value, targetValue], markOption);
  //   }
  // }, [translationData]);

  useEffect(() => {
    if (selectedObj?.selectedSegments.length > 1) {
      applyMachineTranslationOnAllPages();
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
    }
  }, [toggleTag])

  useEffect(() => {
    if (appState.hitCopyAllPages == 1 || appState.hitCopyAllPages == 2) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      copyAllPagesSegments();
    }
  }, [appState.hitCopyAllPages]);

  useEffect(() => {
    if (appState.hitClearAllSegments == 1 || appState.hitClearAllSegments == 2) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      clearAllSourceSegment();
    }
  }, [appState.hitClearAllSegments]);

  useEffect(() => {
    if (appState.hitConfirmAllSegments == 1 || appState.hitConfirmAllSegments == 2) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      handleConfirmSegments("ALL");
    } else if (appState.hitConfirmAllSegments == 3 || appState.hitConfirmAllSegments == 4) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      handleConfirmSegments("BATCH");
    }
  }, [appState.hitConfirmAllSegments]);


  useEffect(() => {
    if (appState.hitPreTranslationAllPages == 1 || appState.hitPreTranslationAllPages == 2) {

      if (appState.data.length <= 150) {
        appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      } else if (appState.data.length > 150) {
        let tempService = appState.selectedService;
        tempService = { ...tempService, isAssigned: 0 }

        appDispatch({ type: "SELECTED_SERVICE", payload: tempService, pagination: null });

        // const minusOne: any = -1;
        // prevTmProgressRef.current = minusOne;
      }
      createPreTranslation();
    }
  }, [appState.hitPreTranslationAllPages]);

  useEffect(() => {
    if ((appState.data && appState.selectedService.code && appState.selectedService.code.toLowerCase() === 'proofreading' && !actionState.trackChanges)) {
      actionDispatch({ type: "TRACK_CHANGES", payload: appState.data });
    }
  }, [appState.selectedService.isAssigned, appState.selectedService.code, appState.data])

  const [acceptRejectAllPagesSegments, { loading: loadingAcceptRejectSegments }] = useMutation(ACCEPT_REJECT_ALL_PAGES_SEGMENTS, {
    errorPolicy: 'all',
    variables: {
      data: {
        projectId: headerData?.id,
        fileId: appState.selectedFile.id,
        tl: appState.selectedLanguage,
        type: (appState.hitTrackChanges === 1 || appState.hitTrackChanges === 3) ? "accept" : "reject",
        segmentsIds: appState.acceptRejectCurrentPage == 1 ? appState.data.map((segment: any) => segment.id) : [],
      }
    },
    onCompleted: (data: any) => {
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


    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  // Apply keydown event listener to the whole document
  useEffect(() => {
    const handlePaginationShortcut = (event: KeyboardEvent) => {
      const code = event?.keyCode;
      const { currentPage, totalPages }: any = appState?.pagination;

      if (currentPage && totalPages) {
        if ((code === 38 || code === 40) && (event?.ctrlKey || event.metaKey) && totalPages > 1) {
          event?.preventDefault()

          if (currentPage && code === 38 && currentPage !== 1) {
            // Previous Page               
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
            setTempPage(currentPage - 1);
            window.scrollTo(0, 0);
          }
          else if (currentPage && code === 40 && currentPage !== totalPages) {
            // Next Page               
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
            setTempPage(currentPage + 1);
            window.scrollTo(0, 0);
          }
        }
      }
    };

    document.addEventListener("keydown", handlePaginationShortcut);

    return () => {
      document.removeEventListener("keydown", handlePaginationShortcut);
    };
  }, [appState.pagination]);

  useEffect(() => {
    const fetchData = async () => {
      if ([1, 2, 3, 4].includes(appState.hitTrackChanges)) {
        appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
        await acceptRejectAllPagesSegments();
      }
    }
    fetchData();

  }, [appState.hitTrackChanges]);

  const [ReplaceSegmentTranslation, { loading: loadingReplace }] = useMutation(REPLACE_SEGMENT_TRANSLATION, {
    errorPolicy: 'all',
    onCompleted: (data: any) => {

      let replacedData = data.replaceSegmentTranslation.getFileSegmentsByLanguage.segments;

      if (isReplaceAll) {
        setTargetValue('');
        setReplaceValue('');
        appDispatch({ type: "FILTERS", payload: { queryExecute: false, source: value, target: '', case: caseSensitive, isEmpty: (appState.hitSearchFilters == 1) } });
      }

      const replacedSegIds: any = [...replacedSegments];

      appState.data.forEach((row: any) => {
        if (replacedData.find((item: any) => item.target !== row.target && item.sSegmentId === row.id)) {

          let translatedText = replacedData.find((item: any) => item.target !== row.target && item.sSegmentId === row.id).target;

          const doc = document.getElementById('custom-editor' + row.id);
          if (doc) {
            doc.innerHTML = renderTags(translatedText, true);
          }
          row.target = translatedText;
          row.state = "draft";
          row.isConfirmed = false;
          replacedSegIds.push(row.id)
        }
      })

      setReplacedSegments("custom-editor" + replacedSegIds)

      appDispatch({
        type: 'CONVERT_DATA',
        isFromReplace: true,
        replacedData: appState.data,
        pagination: data.replaceSegmentTranslation.getFileSegmentsByLanguage.pagination,
        searchCounts: data.replaceSegmentTranslation.getFileSegmentsByLanguage.searchCounts,
        segments: data.replaceSegmentTranslation.getFileSegmentsByLanguage.segments,
        rowsPerPage: rowsPerPage
      })
    }, onError: (error: any) => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

      {/* To handle GraphQl errors in SnackBar */ }
      handleError(error);
    }
  });

  useEffect(() => {
    const handleBodyClick = () => {
      if (document.body.classList.contains("open")) {
        document.body.classList.remove("fixed-position");
        document.body.classList.remove("open");
      }
    };

    document.body.addEventListener("click", handleBodyClick);

    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, []);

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

  const changeTab = (id: any) => {
    setToggleTabs(!toggleTabs);
    setToggle({ seg: "queryLog", id, textInput: toggle.textInput });
  };

  useEffect(() => {
    setTimeout(() => {
      const input1: any = document.getElementById('qlText');
      if (input1) {
        input1.value = '';
        input1.innerHTML = '';
        input1.focus();
      }
    }, 500);
    // window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [toggleTabs, toggle.seg]); // Or whatever state indicates the DOM is ready

  const LightTooltipError = withStyles((theme: Theme) => ({
    tooltip: {
      backgroundColor: theme.palette.common.white,
      color: 'red',
      border: '1px solid #E0E0E0',
      fontSize: 12,
      margin: '2px 0'
    },
  }))(Tooltip);


  // useEffect(() => {
  //   let userAgent = navigator.userAgent;

  //   if (userAgent.match(/firefox|fxios/i) && show) {
  //     $('body').removeClass("fixed-position");
  //     $('body').addClass("fixed-menu");

  //     var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  //     document.body.style.top = -scrollTop + 'px';
  //     setScrollTo(scrollTop);
  //     // $('body').addClass("fixed-position");
  //     $('#segmentBox').css("height", "87vh");

  //   }
  //   else if (userAgent.match(/chrome|chromium|crios/i) && show) {
  //     var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  //     document.body.style.top = -scrollTop + 'px';
  //     setScrollTo(scrollTop);
  //     // $('body').addClass("fixed-position");
  //     $('#segmentBox').css("height", "87vh");
  //   }
  //   else {
  //     $('body').removeClass("fixed-position");
  //     $('body').removeClass("fixed-menu");
  //     $('#segmentBox').css("height", "100vh");
  //     window.scrollTo(0, scrollTo);
  //   }
  // }, [show]);

  // useEffect(() => {
  //   handleBothSearches([".sourceText", ".targetText"], [value, targetValue], markOption);
  //
  //   // Filtered Search
  //   const dataArray = appState.data;
  //   const idArray: any = [];
  //
  //   if (value !== "" || targetValue !== "") {
  //     dataArray.forEach((row: any, index: number) => {
  //       const sourceHTML: any = document.getElementById('source-td' + row.id);
  //       const targetHTML: any = document.getElementById('custom-editor' + row.id);
  //
  //       const sourceElement: any = sourceHTML?.querySelector('mark');
  //       const targetElement: any = targetHTML?.querySelector('mark');
  //
  //       if ((sourceElement || targetElement) && !idArray.find((item: any) => item === row.id)) {
  //         idArray.push(row.id);
  //       }
  //
  //     })
  //     dataArray.forEach((row: any) => {
  //       let editorHTML = document.getElementById("row" + row.id);
  //       if (editorHTML)
  //         if (idArray.some((elem: any) => elem === row.id))
  //           editorHTML.style.display = "table-row";
  //         else
  //           editorHTML.style.display = "none";
  //     });
  //   } else dataArray.forEach((row: any) => {
  //     let editorHTML = document.getElementById("row" + row.id);
  //     if (editorHTML) editorHTML.style.display = "table-row";
  //   });
  //
  //
  // }, [value, targetValue, markOption.caseSensitive])

  useEffect(() => {
    // setTranslationData([]);
    setTimeout(() => {
      setTranslationData(appState.data);

      // console.log('appState.data', appState.data);
    }, 500);
    checkPropagation();
    // appDispatch({ type: "RESET_HISTORY" })

    if (appState.isConfirmed != 1 && appState.ignoreScroll != 1) {
      setScrollTopState(0);

      appDispatch({ type: "RESET_IGNORE_SCROLL" })
    }
  }, [appState.data, appState.selectedLanguage]);


  useEffect(() => {
    actionDispatch({ type: "REINITIALIZE_TRACK_CHANGES", payload: translationData });
    if (appState.searchFilters.source !== "" || appState.searchFilters.target !== "") {
      handleBothSearches([".sourceText", ".targetText"], [value, targetValue], markOption);
    }

    // **Check if focus is inside the table before applying focus**
    if (!isFocusInsideTable.current) return;

    // To focus the selected segment after clearing filters:
    const rowId = translationData.find((item: any) => item.key === selectedObj?.selectedKey)?.id;
    const selectedSegment = document.getElementById('custom-editor' + rowId);
    if (selectedSegment) {

      // selectedSegment.scrollIntoView({
      //   behavior: 'smooth', // Optional: smooth scrolling
      //   block: 'center',    // Scrolls the element to the center of the viewport
      //   inline: 'nearest',  // Horizontal alignment (use 'nearest' to avoid unnecessary horizontal scrolling)
      // });

      const selectedRowIndex = appState.data.findIndex((row: any) => row.id === selectedObj?.selectedKey);
      const targetScrollTop = selectedRowIndex * rowHeight;
      const selectedRow: any = appState.data.find((row: any) => row.id === selectedObj?.selectedKey);
      const firstPageCount: any = appState.data[visibleCount];
      const container = document.getElementById('virtualized-table');

      if (targetScrollTop >= 0 && (selectedRow?.key > firstPageCount?.key) && containerRef.current) {
        setScrollTopState(targetScrollTop);
        if (container) {
          container.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth', // Optional for smooth scrolling
          });
        }
      }

      // selectedSegment.focus();
    }
  }, [translationData]);

  // **Handle focus events globally**
  useEffect(() => {
    const handleFocusChange = (event: FocusEvent) => {
      const tableContainer = document.getElementById("virtualized-table");
      if (tableContainer && tableContainer.contains(event.target as Node)) {
        isFocusInsideTable.current = true;
      } else {
        isFocusInsideTable.current = false;
      }
    };

    document.addEventListener("focusin", handleFocusChange);
    return () => document.removeEventListener("focusin", handleFocusChange);
  }, []);

  // useEffect(() => {
  //   appDispatch({
  //     type: "SELECTED",
  //     payload: { handleProp: handleInput, handleSav: onSaveSegments, menuData: menuData, currentPage: currentPage, isTrackChanges: actionState.trackChanges },
  //   });
  // }, [actionState.trackChanges]);

  useEffect(() => {
    appDispatch({
      type: "DEFAULT_SELECTION",
      payload: { handleProp: handleInput, handleSav: onSaveSegments, menuData: menuData, currentPage: currentPage, isTrackChanges: actionState.trackChanges },
    });
  }, [actionState.trackChanges]);



  useEffect(() => {
    // console.log("-->", appState.filters);
  }, [appState.filters]);

  useEffect(() => {
    const handleClick = () => {
      setShow(false);
      setRestrictSave(false);
    };
    if (document)
      document.addEventListener("click", handleClick);
    // document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, [show]);

  useEffect(() => {
    if (appState.translationDataLoading === false && appState.data && selectedObj?.selectedRow) {
      const selectedRowIndex = appState.data.findIndex((row: any) => row.id === selectedObj?.selectedRow?.id);
      const targetScrollTop = selectedRowIndex * rowHeight;
      const selectedRow: any = appState.data.find((row: any) => row.id === selectedObj?.selectedRow.id);
      const firstPageCount: any = appState.data[visibleCount];
      const container = document.getElementById('virtualized-table');

      if (targetScrollTop >= 0 && (selectedRow?.key > firstPageCount?.key) && containerRef.current) {
        // setScrollTopState(targetScrollTop);
        if (container) {
          container.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth', // Optional for smooth scrolling
          });
        }
      }

      appDispatch({
        type: "SET_UPDATED_SEGMENT",
        payload: {}
      })
    }

  }, [appState.translationDataLoading]);

  const handleScroll = useCallback(() => {
    //   requestAnimationFrame(() => {
    if (containerRef && containerRef.current) {
      const newScrollTop = containerRef.current.scrollTop;
      setScrollTopState(newScrollTop);
    }
    //  });
  }, []);

  // Effect for scroll event listener
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll); //wheel scroll
      // container.addEventListener('wheel', handleScroll, { passive: true });
    }
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll); //wheel scroll
        // container.removeEventListener('wheel', handleScroll);
      }
    };
  }, [translationData]);

  useEffect(() => {
    const temp = appState.addNewTerm;
    if (temp.flag === 's') {
      setSourceText(temp.text);
      setTargetText("");
    }
    else {
      setTargetText(temp.text);
      setSourceText("");
    }
  }, [appState.addNewTerm.text, appState.addNewTerm.flag, open]);

  useEffect(() => {
    if (appState.hitSearchFilters == 1 || appState.hitSearchFilters == 2) {
      handleSearchFilters(1);
    }
  }, [appState.hitSearchFilters]);

  const normalizePozition = (mouseX: any, mouseY: any) => {
    let scope: any = document.querySelector("#custom-table");

    let scopeHeight = window.innerHeight - 300;

    if (window.scrollY) {
      scopeHeight = window.innerHeight - 103 + window.scrollY;
    }

    let menuHeight = 515;
    const menuWidth = 347;

    if (lock) {
      menuHeight = 50;
    }

    let {
      left: scopeOffsetX,
      top: scopeOffsetY,
    } = scope.getBoundingClientRect();

    scopeOffsetX = scopeOffsetX < 0 ? 0 : scopeOffsetX;
    scopeOffsetY = scopeOffsetY < 0 ? 0 : scopeOffsetY;

    const scopeX = mouseX - scopeOffsetX;
    const scopeY = mouseY - scopeOffsetY;
    const outOfBoundsOnX = scopeX + menuWidth > scope?.clientWidth;
    const outOfBoundsOnY = scopeY + menuHeight > scopeHeight;

    let normalizedX = mouseX;
    let normalizedY = mouseY;

    if (outOfBoundsOnX) {
      normalizedX = scopeOffsetX + scope?.clientWidth - menuWidth;
    }

    if (outOfBoundsOnY) {
      normalizedY = scopeOffsetY + scopeHeight - menuHeight;
    }
    return { normalizedX, normalizedY };
  };

  const handleContextMenu = useCallback(
    (event: { preventDefault: () => void; pageX: any; pageY: any; }) => {

      event.preventDefault();

      let cordinates: any = normalizePozition(event.pageX, event.pageY);

      setAnchorPoint({ x: cordinates.normalizedX, y: cordinates.normalizedY });

      setShow(true);

      setRestrictSave(true);

      getCursorPosition(event);
    },
    [setAnchorPoint, selectedObj?.selected, lock, restrictSave]
  );

  const cleanSave = (docContent: any) => {
    let oldContent: any = docContent?.replace(new RegExp(escapeRegExp('<div>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('</div>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('<br>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('</br>'), 'g'), '');

    const parser = new DOMParser();
    const newContent = parser.parseFromString(oldContent, "text/html");

    if (newContent.nodeType !== Node.DOCUMENT_NODE) {
      throw new Error("Invalid document content");
    }
    newContent.querySelectorAll("mark").forEach((mark: any) => {
      mark.outerHTML = mark.innerHTML;
    });
    return newContent.documentElement.outerHTML;
  }

  const handleConfirmSegments = (type: string) => {
    // const rowsToConfirm = rows.map((row: any) => row.id);
    const isBatchTask = type === "BATCH";
    const projectId = getQueryParam('projectId');
    const targetLanguage = getQueryParam('tl');
    const service = getQueryParam('type');

    const confirmRows = async () => {
      try {
        await ConfirmSegments({
          variables: {
            data: {
              segmentIds: appState.data.map((segment: any) => segment.id) || [],
              tl: targetLanguage?.toString(),
              projectId: headerData?.id || projectId?.toString(),
              state: appState.mtpeService ? 'translated' : service === 'proofreading' ? 'reviewed' : 'translated',
              isBatchTask: isBatchTask,
              service: appState.selectedService.code,
              fileId: appState.selectedFile.id,
            }
          }
        });
      } catch (error: any) {
      } finally {
        setLoad(false);
      }
    };

    // Call the async function directly
    confirmRows();
  }

  const unwrapSpans = (html: string): string => {
    const div = document.createElement('div');
    div.innerHTML = html;

    const unwrap = (el: HTMLElement) => {
      const spans = el.querySelectorAll('span');
      spans.forEach(span => {
        const parent = span.parentNode;
        while (span.firstChild) {
          parent?.insertBefore(span.firstChild, span);
        }
        parent?.removeChild(span);
      });
    };

    unwrap(div);
    return div.innerHTML.trim() === "" ? " " : div.innerHTML;
  };

  const onSaveSegments = (rows: ISegment | ISegment[], flag: number) => {

    // Conditionally handle confirm all or confirm 5 or more segments
    // if (flag === 2) {
    //   handleConfirmSegments(rows);
    //   return;
    // }

    let data: any[] = [];
    let target1;
    if (Array.isArray(rows)) {
      // For Multiple Segments Save
      rows.map((row: ISegment) => {
        let docContent: any = document?.getElementById("custom-editor" + row.id)?.innerHTML || row.target;
        let textContent: any = document?.getElementById("custom-editor" + row.id)?.textContent || row.target;
        // docContent = docContent?.replace(/•+/g, (match: any) => '&nbsp;'.repeat(match.length));
        // target1 = cleanSave(docContent);

        // Remove <mark> tags
        docContent = docContent?.replace(/<\/?mark[^>]*>/g, "");

        docContent = docContent?.replace(/\u21B5/g, "");

        textContent = textContent?.replace(/\u21B5/g, "");

        if (typeof docContent != "undefined" && docContent?.trim() == '<br/>') {
          docContent = '';
        }

        target1 = docContent;

        // while (/<span[^>]*>.*?<\/span>/g.test(target1)) {
        //   target1 = target1.replace(/<span[^>]*>(.*?)<\/span>/g, '$1');
        // }

        target1 = unwrapSpans(target1);

        data.push({
          target: target1,
          tSegmentId: row.tSegmentId ?? 0,
          sSegmentId: row.sSegmentId ?? 0,
          tl: row.tl,
          state: row.state,
          isLocked: row.isLocked,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
          isPropagationOn: row.isPropagationOn,
          isAT: (row.tStatusType === 'MT' || row.tStatusType === 'cMT'),
          isConfirmed: row.isConfirmed ? true : false,
          targetPlain: textContent && textContent,
          service: appState.selectedService.code,
          start: startParam,
          end: endParam,
        });

        if (!changedRows.includes(row.id)) {
          setChangedRows([...changedRows, row.id]);
        }

      });
    } else {
      // For Single Segment Save
      // let docContent = document?.getElementById("custom-editor" + rows?.id)?.innerHTML || rows?.target;
      let textContent: any = document?.getElementById("custom-editor" + rows?.id)?.textContent || rows?.target;
      let doc: any = document?.getElementById("custom-editor" + rows?.id);
      let docContent: any = '';
      if (doc) {
        docContent = doc.innerHTML;
      } else {
        docContent = rows?.target;
      }

      if (docContent || docContent?.trim() === "") {
        // Remove <mark> tags
        docContent = docContent?.replace(/<\/?mark[^>]*>/g, "");
        docContent = docContent?.replace(/\u21B5/g, "");
        textContent = textContent?.replace(/\u21B5/g, "");

        if (typeof docContent != "undefined" && docContent?.trim() == '<br/>') {
          docContent = '';
        }
        target1 = docContent;

        // Remove any extra spans on the translation
        target1 = unwrapSpans(target1);

        // Remove class attribute on <ins> or <img> tags in the translation
        target1 = target1.replace(/<ins[^>]*class="[^"]*"([^>]*)>/g, '<ins$1>')
          .replace(/<img[^>]*class="[^"]*"([^>]*)>/g, '<img$1>');

        data.push({
          target: target1,
          tSegmentId: rows.tSegmentId ?? 0,
          sSegmentId: rows.sSegmentId ?? 0,
          tl: rows.tl,
          state: rows.state,
          isLocked: rows.isLocked,
          tStatusType: rows.tStatusType,
          tStatusValue: rows.tStatusValue,
          isPropagationOn: rows.isPropagationOn,
          isAT: (rows.tStatusType === 'MT' || rows.tStatusType === 'cMT'),
          isConfirmed: rows.isConfirmed ? true : false,
          targetPlain: textContent,
          service: appState.selectedService.code,
          start: startParam,
          end: endParam,
        });

        if (!changedRows.includes(rows?.id)) {
          setChangedRows([...changedRows, rows.id]);
        }

        // To save changes and setTranslationData on scroll (Format Buttons Save)
        setTimeout(() => {
          setTranslationData((prevRows: any) =>
            prevRows.map((item: any) =>
              item.id === rows.id ? { ...item, target: docContent } : item
            )
          );
        }, 500);

      }
    }
    if (data.length > 0 && (flag === 1 || target1 !== previousTarget)) {
      setSave(false);
      setLoad(true);

      data = data.map(item => ({
        ...item,
        target: item.target.replace(/<img\s+alt="(.*?)"[^>]*>/g, '$1'),
      }));

      const saveData = async () => {
        try {
          await SaveSegments({ variables: { data } });
          // Save is successful, reset the list of changed rows
          if (!Array.isArray(rows)) {
            setSaveErrors(prevSaveErrors => prevSaveErrors.filter(id => id !== rows?.id));
          }
          setChangedRows([]);
          setSave(true);
        } catch (error: any) {
          console.error('Save error:', error);
          if (!Array.isArray(rows)) {
            setSaveErrors(prevSaveErrors => [...prevSaveErrors, rows.id]);
          }
        } finally {
          setLoad(false);
        }
      };

      // Call the async function directly
      saveData();
    }
  };

  const checkPropagation = () => {
    let temp2: any = [];
    for (let index = 0; index < appState?.data.length; index++) {
      const element = appState.data[index];
      let propFlag = 0;
      appState.data.forEach((element2: any) => {
        if (element.source === element2.source) propFlag++;
      });
      if (propFlag > 1) {
        temp2.push({ propagation: true, id: element.id, source: element.source });
      }
    }
    let res = MakePropArray(temp2);
    setPropagaionData(res);
  };

  const handleCaseCheck = () => {
    setCaseSensitive(!caseSensitive);
    setMarkOption({ ...markOption, caseSensitive: !markOption.caseSensitive });
  };

  const checkDraft = (row: ISegment) => {
    appState.data.forEach((item: any) => {
      if (item.id === row.id) {
        item.state = "draft";
      }
    });
    // setTranslationData(appState.data);
    setDraft(!draft);
  }

  const handleInput = (
    e: any,
    row: ISegment
  ) => {

    if (row?.isLocked === false && !load) {
      let rowHTML: any;
      let rowState: any;
      let keyCode: any;
      let keyName: any;
      const currentRow: any = document.getElementById('custom-editor' + row.id);

      setSave(false);

      if (!changedRows.includes(row.id)) {
        setChangedRows([...changedRows, row.id]);
      }

      if (e !== "isForState")
        row.state = "draft";
      if (e === "clear") {
        row.state = "";
        setDraft(!draft);
      }

      row.isConfirmed = false;

      if ((e?.target?.innerHTML == '' || e?.target?.innerHTML == ' ' || e?.target?.innerHTML == '<br>')) {
        row.tStatusType = '';
        row.tStatusValue = '';
        currentRow.innerHTML = "";
      }
      if (e && e !== "clear" && e !== "isForState" && e !== "fromTM") {
        if (e?.nativeEvent?.data) {
          keyCode = e?.nativeEvent?.data?.charCodeAt(0);
          keyName = String.fromCharCode(keyCode);
        }

        if (row.tStatusType === 'TM' || row.tStatusType === 'TB' || row.tStatusType === 'MT') {
          row.tStatusType = 'c' + row.tStatusType;

          if (row.target == '' || row.target == ' ') {

            row.tStatusType = '';
            row.tStatusValue = '';
          }
          setDraft(!draft);
        } else if (row.tStatusType === 'HM') {
          row.tStatusType = 'cTM';
        }
        rowHTML = e?.target.innerHTML;
      }
      else {
        rowHTML = renderTags(row.target);
      }

      rowHTML = rowHTML.replace(/<font[^>]*>(.*?)<\/font>/g, '$1').replace(/<strike[^>]*>|<\/strike>/g, '').replace(/<u[^>]*>|<\/u>/g, '');
      rowState = row.state;

      // const tempRow = row;

      // let newTranslationData = translationData.map((item: any) =>
      //   item.id === row.id ? { ...row, target: rowHTML } : item // Update the row with matching id
      // );
      // setTranslationData(newTranslationData); // Update state with modified array

      // const isGermanLang = row.tl === 'de-DE'
      // if (isGermanLang && e.nativeEvent?.data === `"`) {
      //   const selection = window.getSelection();
      //   const range = selection?.getRangeAt(0);

      //   if (range && range.startContainer.nodeType === Node.TEXT_NODE) {
      //     const textNode = range.startContainer as Text;
      //     const textBeforeCursor: any = textNode.textContent?.slice(0, range.startOffset - 1);

      //     // Only replace if the previous character is a space
      //     if (textBeforeCursor === "" || textBeforeCursor.endsWith(" ")) {
      //       // Remove the incorrect upper quote added by default
      //       range.setStart(textNode, range.startOffset - 1);
      //       range.deleteContents();

      //       // Insert the correct lower double quote
      //       const newTextNode = document.createTextNode("„");
      //       range.insertNode(newTextNode);

      //       // Move the caret after the inserted character
      //       range.setStartAfter(newTextNode);
      //       range.setEndAfter(newTextNode);
      //       selection?.removeAllRanges();
      //       selection?.addRange(range);
      //     }
      //   }
      // }

      if (row.tStatusType === "AP") {
        row.tStatusType = "";
        row.tStatusValue = "";
      }

      setTimeout(() => {
        setTranslationData((prevRows: any) =>
          prevRows.map((item: any) =>
            item.id === row.id ? { ...item, target: rowHTML, state: rowState, tStatusType: row.tStatusType, tStatusValue: row.tStatusValue } : item
          )
        );
      }, 500);

      if (rowHTML === row.source)
        onSaveSegments(row, 1)

      if (e && e !== "clear") {
        let lastRedoH = appState.redoHistory[appState.redoHistory.length - 1];
        let lastUndoH = appState.undoHistory[appState.undoHistory.length - 1];
        let redoFound = lastRedoH && lastRedoH.history === rowHTML;
        let undoFound = lastUndoH && lastUndoH.history === rowHTML;

        // Optional: skip history if input is purely English during composition
        const isChinese = /[\u4e00-\u9fff]/.test(rowHTML);
        if (!isChinese && navigator.language.startsWith("zh")) return;

        if (!redoFound && !undoFound) {

          appDispatch({
            type: "ADD_HISTORY",
            payload: {
              id: row.id,
              history: rowHTML.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue),
              state: row.state,
              tStatusType: row.tStatusType,
              tStatusValue: row.tStatusValue,
            },
          });
        }
      }
    }
  };

  const handleBeforeInput = (e: any, row: any) => {
    const inputEvent = e.nativeEvent as InputEvent;
    const isGermanLang = row.tl === 'de-DE';

    if (!isGermanLang || inputEvent.data !== `"`) return;

    const selection = window.getSelection();
    const range = selection?.getRangeAt(0);

    if (!range) return;

    let insertLowerQuote = false;
    const container = range.startContainer;
    const offset = range.startOffset;

    if (container.nodeType === Node.TEXT_NODE) {
      const textNode = container as Text;
      const textBeforeCursor = textNode.textContent?.slice(0, offset);

      if (!textBeforeCursor || textBeforeCursor.endsWith(" ")) {
        insertLowerQuote = true;
      }
    } else if (container.nodeType === Node.ELEMENT_NODE) {
      const el = container as Element;
      const childBefore = el.childNodes[offset - 1];

      if (childBefore) {
        if (childBefore.nodeType === Node.TEXT_NODE) {
          const text = childBefore.textContent ?? "";
          if (text === "" || text.endsWith(" ")) {
            insertLowerQuote = true;
          }
        } else if (childBefore.nodeName === "IMG") {
          const nextNode = el.childNodes[offset];
          if (
            nextNode?.nodeType === Node.TEXT_NODE &&
            nextNode.textContent?.startsWith(" ")
          ) {
            insertLowerQuote = true;
          }
        }
      } else {
        // Typing at beginning of container
        insertLowerQuote = true;
      }
    }

    if (insertLowerQuote) {
      e.preventDefault(); // Prevent the default double quote from being inserted

      const quoteNode = document.createTextNode("„");

      range.deleteContents();
      range.insertNode(quoteNode);

      range.setStartAfter(quoteNode);
      range.setEndAfter(quoteNode);
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };

  const parseEngines = () => {
    let engineResult = headerData?.engines.find((itm: any) => (itm.sl == headerData?.sl?.code && itm.tl == appState.selectedLanguage));
    let engines = engineResult ? engineResult?.engines : [];
    let parsedEngines = [];

    for (let i = 0; i < engines.length; i++) {
      parsedEngines.push({ name: engines[i] });
    }
    return parsedEngines;
  };

  const menuData = async (exec: any, selectedRow?: number) => {
    let targetDivContent: any = document?.getElementById(
      "custom-editor" + selected
    );

    let res: any
    if (!exec.includes("machineTranslation")) {
      res = await RightClickFunction(
        exec,
        translationData,
        targetDivContent,
        selected,
        checkPropagation,
        appState,
        appDispatch,
        setNotConfirmed,
        selectedObj,
        handleSelect,
        selectedRow
      );
      if (res && res.length > 0) {
        setTranslationData(res);
        let result = res.filter((row: any) => row.id === selected || selectedObj?.selectedSegments.some((item: any) => item.id === row.id));
        if (result[0]) {
          // we are commenting this line as it does not allow editor to rerender the state changes instantly but works on scroll.
          // handleInput('isForState', result[0]);   // Hamid Ali - 19 months ago [Auto Translation and Key Term]
          if (exec !== 'translated' && exec !== 'reviewed') {
            onSaveSegments(result, 1);
          }
          if (exec === 'lock' || exec === 'unlock') {
            setRenderLock(!renderLock);
          }
        }
      }
    }
    else {
      const selectedRow = translationData.find((row: any) => row.id === selectedObj?.selectedRow.id);
      let tl = selectedRow?.tl;
      let source = selectedRow?.source;

      if (tl && source && !exec.includes("all") && (selectedObj?.selectedSegments.length === 1 || exec.includes("1"))) {
        setLastFocusedRow(selectedRow?.id);
        GetSegmentTranslations({
          variables: {
            segmentId: selectedObj?.selectedRow.id,
            sourceText: source,
            tl: appState.selectedLanguage,
            projectId: headerData?.id,
            sl: headerData?.sl?.code,
            engines: parseEngines(),
            isTrackOn: actionState.trackChanges
          }
        });
        exec.includes("Tags") ? setTags(false) : setTags(true);
        setIsEngineData(true);
      }
      else {
        exec.includes("Tags") ? setTags(false) : setTags(true);
        setToggleTag(!toggleTag);
      }
    }
  };

  useEffect(() => {
    if (data && isEngineData) {
      // const advance: any = localStorage.getItem("advance");
      const settings = appState?.projectSettings;
      let advance: any = JSON.parse(settings);

      advance = advance.find((itm: any) => itm.value == 'advance').children[1];
      if (advance) {
        const engine = (advance && advance.children && typeof advance.children[0].inputValue != "undefined") ? advance.children[0].inputValue : 'Google';
        const machineData = data.getSegmentTranslations.machineTranslation;
        const engineData = machineData?.find((translation: any) => translation.engine === (engine + " Translate"));

        appDispatch({
          type: "TM",
          payload: { ...engineData, withTags: tags, isTrackChanges: actionState.trackChanges }
        });

        // setTimeout(()=>{
        let row: any = appState.data.find((row: any) => row.id === selected);
        onSaveSegments(row, 1)
        setIsEngineData(false);
        // },1000)

      }
    }

  }, [data, isEngineData])


  const handlePropagation = () => {
    if (selected === 0) {
      appDispatch({
        type: "SELECTED",
        payload: { handleProp: handleInput, handleSav: onSaveSegments, focus: selectedObj?.selectedRow?.id, menuData: menuData, isTrackChanges: actionState.trackChanges, currentPage: currentPage },
      });
    }
  };

  const handleFocus = (
    e: any,
    row: ISegment
  ) => {

    let element = document.getElementById("custom-editor" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    // fault
    handlePropagation();
    appDispatch({
      type: "ADD_HISTORY",
      payload: {
        id: row.id,
        history: e.target.innerHTML,
        state: row.state,
        tStatusType: row.tStatusType,
        tStatusValue: row.tStatusValue,
      },
    });
    setSelected(row.id);
    setFirstSelectedRow(row);

    setIsLocked(row.isLocked);
    setFlag("t");

    // fault:
    // Multiple Selection
    // appDispatch({
    //   type: 'MULTIPLE_SELECTION', payload: [row]
    // });


  };

  const handleFocusRowId = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    handlePropagation();
    // selectedObj?.selected = row.id;
    setSelected(row.id);

    setIsLocked(row.isLocked);

    let element = document.getElementById("row-id" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    if (findRow === undefined) {
      let rowHtml: any = document.getElementById("custom-editor" + row.id)
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHtml.innerHTML,
          state: row.state,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
        },
      });
    }
    setFlag("s");
  };

  const handleFocusStatusCell = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    handlePropagation();
    // selectedObj?.selected = row.id;
    setSelected(row.id);

    setIsLocked(row.isLocked);

    let element = document.getElementById("status-cell" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    if (findRow === undefined) {
      let rowHtml: any = document.getElementById("custom-editor" + row.id)
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHtml.innerHTML,
          state: row.state,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
        },
      });
    }
    setFlag("s");
  };

  const handleFocusInfo = (
    e: any,
    row: ISegment
  ) => {
    handlePropagation();
    // appDispatch({
    //   type: "SET_SELECTED", payload: [row.id, row.key]
    // });


    handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });
    // selectedObj?.selected = row.id;
    setSelected(row.id);
    setIsLocked(row.isLocked);

    // let element: any = document.getElementById("info-cell" + row.id);
    // element?.addEventListener("contextmenu", handleContextMenu);

    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    if (findRow === undefined) {
      let rowHtml: any = document.getElementById("custom-editor" + row.id)
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHtml.innerHTML,
          state: row.state,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
        },
      });
    }
    setFlag("s");
  };

  const handleFocusSource = (
    e: any,
    row: ISegment
  ) => {
    // selectedObj?.selected = row.id;
    setFlag("s");
    setSelected(row.id);
    setIsLocked(row.isLocked);
    handlePropagation();
    // setOnRightClickData(row.source);
    let element = document.getElementById("source-td" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);
    // element?.addEventListener("paste", function (e: any) {
    //   var text = e.clipboardData.getData("text/plain");
    //   document.execCommand("insertHTML", false, renderTags(text));
    //   e.preventDefault();
    // });
    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    if (findRow === undefined) {
      let rowHtml: any = document.getElementById("custom-editor" + row.id);
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHtml.innerHTML,
          state: row.state,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
        },
      });
    }
  };

  const handleBothSearches = (selectors: any, values: any, options: any) => {
    const [sourceText, targetText] = selectors;
    const [value, targetValue] = values;
    let totalMatches = 0;

    handleTextMarking(sourceText, value, {
      ...options,
      done: function (count: number) {
        totalMatches += count;
      }
    });
    handleTextMarking(targetText, targetValue, {
      ...options,
      done: function (count: number) {
        totalMatches += count;
      }
    });
    setTranslationDataCount(totalMatches);
  }

  const handleTextMarking = (selector: any, value: any, options: any) => {
    var context: any = document.querySelectorAll(selector);
    var filteredContext: any = Array.from(context).filter((element: any) => {
      // Get the element ID and check if it's in the replacedSegments array
      const elementId: any = element.id;
      return !replacedSegments.includes(elementId);
    });

    var instance = new Mark(filteredContext);
    instance.unmark({
      done: function () {
        if (value !== "")
          instance.mark(value, options);
      }
    })
  }

  const searchTargetText = (e: any) => {
    setTargetValue(e.target.value);
  };

  const searchSourceText = (e: any) => {
    setValue(e.target.value);
  };

  const [replaceValue, setReplaceValue] = useState("");
  const replaceText = (e: any) => {
    const newValue = e.currentTarget.value;
    setReplaceValue(newValue);
  };

  function escapeRegExp(string: any) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
  }

  const start = getQueryParam('start');
  const end = getQueryParam('end');

  const handleReplaceWith = async (e: any) => {
    // if (targetValue !== "") {
    //   let replacedData: any = await HandleReplaceWith({
    //     targetValue,
    //     translationData,
    //     replaceValue,
    //     markOption,
    //     onSaveSegments
    //   });
    //   if (replacedData && replacedData.length > 0) {
    //     setTranslationData(replacedData);
    //     handleBothSearches([".sourceText", ".targetText"], [value, targetValue], markOption)
    //   }
    // }

    let startParam: any = null;
    let endParam: any = null;

    if (typeof start != "undefined" && start) {
      startParam = parseInt(start);
    }
    if (typeof end != "undefined" && end) {
      endParam = parseInt(end);
    }

    setIsReplaceAll(false);

    let data: any = [];

    data = {
      projectId: headerData.id,
      fileId: appState.selectedFile.id,
      isReplaceAll: false,
      caseSensitive: caseSensitive,
      find: targetValue,
      tl: appState.selectedLanguage,
      replace: replaceValue,
      isTrackOn: actionState.trackChanges,
      perPage: rowsPerPage,
      currentPage: currentPage,
      start: startParam || null,
      end: endParam || null,
      source: appState.searchFilters?.source,
      target: appState.searchFilters?.target,
      segmentFilters: appState.segmentFilters,
    }

    ReplaceSegmentTranslation({ variables: data });

  };

  const handleReplaceAll = async (e: any) => {
    // if (value !== "" || targetValue !== "") {
    //   let replacedData: any = await HandleReplaceAll({
    //     targetValue,
    //     translationData,
    //     replaceValue,
    //     markOption,
    //     onSaveSegments
    //   });
    //   if (replacedData && replacedData.length > 0) {
    //     setTranslationData(replacedData);
    //     handleBothSearches([".sourceText", ".targetText"], [value, targetValue], markOption)
    //   }
    // }
    let startParam: any = null;
    let endParam: any = null;

    if (typeof start != "undefined" && start) {
      startParam = parseInt(start);
    }
    if (typeof end != "undefined" && end) {
      endParam = parseInt(end);
    }
    setIsReplaceAll(true);

    let data: any = [];

    data = {
      projectId: headerData.id,
      fileId: appState.selectedFile.id,
      isReplaceAll: true,
      caseSensitive: caseSensitive,
      find: targetValue,
      tl: appState.selectedLanguage,
      replace: replaceValue,
      isTrackOn: actionState.trackChanges,
      perPage: rowsPerPage,
      currentPage: currentPage,
      start: startParam || null,
      end: endParam || null,
      source: appState.searchFilters?.source,
      target: appState.searchFilters?.target,
      segmentFilters: appState.segmentFilters,
    }


    const result = await ReplaceSegmentTranslation({ variables: data });

    if (result && result.data && result.data.replaceSegmentTranslation) {
      const replacedData = result.data.replaceSegmentTranslation.data;
      const newData = appState.data.map((row: any) => {
        const replacedItem = replacedData?.find((item: any) => item.segmentId === row.id);
        if (replacedItem) {
          const translatedText = replacedItem.translatedText;
          row.target = translatedText;
          row.state = "draft"; // Update the status directly for the row
          row.isConfirmed = false;
        }
        return row;
      });

      appDispatch({ type: "SET_DRAFT", payload: { data: newData } });
      appDispatch({ type: "FILTERS", payload: { queryExecute: false, source: value, target: "", case: caseSensitive, isEmpty: appState.hitSearchFilters === 1 } });
    }
  };

  const handleClearFilters = (e: any) => {
    setSearchedId("")
    setValue("");
    setTargetValue("");
    setReplaceValue("");
    appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
    appDispatch({ type: "FILTERS", payload: { queryExecute: true, source: '', target: '', case: caseSensitive, isEmpty: (appState.hitSearchFilters == 1) } });


    // var contxt = document.querySelectorAll(".targetText");
    // var instance1 = new Mark(contxt);
    // instance1.unmark(markOption);
    //
    // var contxt = document.querySelectorAll(".sourceText");
    // var instance1 = new Mark(contxt);
    // instance1.unmark(markOption);
  };

  const handleSearchFilters = (e: any) => {
    setcurretPage(1);

    setTempPage(1);

    setReplacedSegments([]);

    setTimeout(() => {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
    }, 500);

    appDispatch({ type: "FILTERS", payload: { queryExecute: true, source: value, target: targetValue, case: caseSensitive, isEmpty: (appState.hitSearchFilters == 1) } });

  };



  const style = (): any => {
    return {
      WebkitUserModify: "read-only",
    };
  };

  const handleChange = (event: any, textType: any) => {
    if (textType === 's') {
      setSourceText(event.target.value);
    }
    else {
      setTargetText(event.target.value);
    }
  };

  const addRow = () => {

    createTermBase();

    setTbRowData({
      source: sourceText,
      target: targetText,
      comment: tbComment
    });
  };

  // This function will allow tags and text to drop into the translation
  const handleDrop = (event: any, row: any) => {
    if (!row.isLocked) {
      const dropX = event.clientX;
      const dropY = event.clientY;
      const draggedRowId = localStorage.getItem('dragRowId');
      const draggedSegment = appState.data.find((item: any) => item.id == draggedRowId);

      appDispatch({
        type: "TAG_DROPPED", payload: { id: row.id, handleSelect }
      });

      setTimeout(() => {
        const dom = document.getElementById('custom-editor' + row.id);
        const updatedTranslation = renderTags(
          dom?.innerHTML?.replaceAll(
            /<img\s+alt="(.*?)"[^>]*>/g,
            (_: any, altValue: any) => altValue
          ) as string,
          true
        );

        if (draggedSegment && !draggedSegment.isLocked) {
          appDispatch({
            type: "UPDATE_TRANSLATION_DATA",
            payload: {
              id: draggedSegment.id,
              target: draggedSegment.target,
              tStatusType:
                draggedSegment.tStatusType === "TM"
                  ? "cTM"
                  : draggedSegment.tStatusType === "MT"
                    ? "cMT"
                    : draggedSegment.tStatusType,
              tStatusValue: draggedSegment.tStatusValue,
              isStateUpdated: true,
            },
          });
        }

        handleInput(event, row);
        handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters, });
        appDispatch({ type: 'UPDATE_TRANSLATION_DATA_TAGS', payload: { segment: row, updatedTranslation }, });
        onSaveSegments(row, 1);
        if (actionState.trackChanges) {
          setTimeout(() => {
            const dropped: any = dom?.querySelector('.dropped-temp');
            if (dropped) {
              const selRange = document.createRange();
              selRange.setStartAfter(dropped);
              selRange.collapse(true);

              const sel = window.getSelection();
              sel?.removeAllRanges();
              sel?.addRange(selRange);

              dropped.removeAttribute('class');
              // if (dropped.tagName === 'SPAN') {
              //   const parent: any = dropped.parentNode;
              //   while (dropped.firstChild) {
              //     parent.insertBefore(dropped.firstChild, dropped);
              //   }
              //   parent.removeChild(dropped);
              // }
            }
          }, 0);

        } else {
          setTimeout(() => {
            // drop from another row (no .dropped-temp available)
            const sel = window.getSelection();
            const range =
              document.caretRangeFromPoint?.(dropX, dropY) ||
              (document as any).caretPositionFromPoint?.(dropX, dropY);

            if (range) {
              const fixedRange = document.createRange();
              if ("offsetNode" in range) {
                fixedRange.setStart(range.offsetNode, range.offset);
              } else {
                fixedRange.setStart(range.startContainer, range.startOffset);
              }
              fixedRange.collapse(true);
              sel?.removeAllRanges();
              sel?.addRange(fixedRange);
            }
          }, 300);
        }
      }, 300);
    }
  };




  const getCursorPosition = (e: any) => {
    let sel = document.getSelection();
    let pos: any = sel?.anchorOffset;
    localStorage.setItem('cursor_position', pos);

    let cordinates: any = { start: sel?.anchorOffset, end: sel?.focusOffset }
    localStorage.setItem('coordinates', JSON.stringify(cordinates));

    let selectedText: any = window.getSelection();
    localStorage.setItem('selection', selectedText);
  }

  const preventInput = (event: any) => {
    if (event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.key === 'F1' ||
      event.key === 'F2' ||
      event.key === 'F3' ||
      event.key === 'F4') {
      TargetKeyDown(selectedObj, handleSelect, event, appDispatch, appState, flag, menuData, setToggle, mergeSegment, getCurrentSegment, setRestrictSave,
        setNotConfirmed, headerData, setMTAlert, changeTab, setValue, setTargetValue, setTempPage, actionState, toggleTabs, setToggleTabs)
    }
    else {
      event.preventDefault();
    }
  }

  const handleCopySourceToTarget = (row: any) => {
    if (appState.selectedService.isAssigned !== 0 && !row.isLocked) {
      const selected_obj = { selectedKey: row.key, selected: row.id, selectedRow: row, selectedSegments: [row] }
      appDispatch({ type: 'COPY', payload: { data: appState.data, selectedObj: selected_obj } });

      let rowHTML: any = "";
      if (rowHTML) {
        rowHTML = document.getElementById("custom-editor" + row.id);
      }

      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHTML?.innerHTML,
          state: row.state,
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
          isCopy: 2
        },
      });
    }
  };

  const handleIconClick = (row: any) => {
    handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });
    // Using a setTimeout to ensure the state is updated before calling the function
    setTimeout(() => handleCopySourceToTarget(row), 0);
  };
  const getLanguageDirection = (str: string) => {
    if (str) {
      const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
        'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
      const lang = str?.split("-");
      if (rightLang.find((item: any) => item === lang[0])) {
        return 'rtl';
      } else {
        return 'ltr';
      }
    }
  }

  const handlePasteText = (e: any, row: any) => {
    e.preventDefault();
    const text: any = e.clipboardData.getData('text/plain');

    if (text !== "" && !row.isLocked && appState.selectedService.isAssigned === 1) {
      // Remove span tags with specific color and prevent HTML tags from being rendered
      const filterSpanTag = text.replace(/<span\s+style=["']color:\s*rgb\(180,\s*180,\s*180\);\s*["']>(.*?)<\/span>/gi, '$1');
      const escapedText = filterSpanTag.replace(/</g, '&lt;').replace(/>/g, '&gt;');

      const selection: any = document.getSelection();
      const range = selection.getRangeAt(0);

      if (actionState.trackChanges) {

        const tl: any = getQueryParam('tl');
        const langDirection: any = getLanguageDirection(tl);
        const sl: any = localStorage.getItem('sl');
        const srcLangDirection: any = getLanguageDirection(sl);

        if (!selection.isCollapsed) {
          const selectedText = range.extractContents();
          const isAlreadyMarked = selectedText.querySelector('ins') !== null;

          if (!isAlreadyMarked) {
            const deletedText = document.createElement("del");
            deletedText.appendChild(selectedText);
            range.deleteContents();
            range.insertNode(deletedText);
          }

          const pastedNode = document.createElement("ins");
          pastedNode.innerHTML = renderTags(escapedText);

          // Conditionally apply rtl=1 in img src if different direction languages exists.
          if (langDirection !== srcLangDirection) {
            pastedNode.querySelectorAll('img').forEach(img => {
              const src = img.src;
              if (!src.includes('rtl=1')) {
                img.src = `${src}&rtl=1`;
              }
            });
          }

          range.insertNode(pastedNode);
        } else {
          // No selection, insert the pasted text with <ins> tags:
          const parentNode = range.commonAncestorContainer?.parentElement?.nodeName;
          const modifiedText = parentNode === 'INS' ? renderTags(escapedText) : `<ins>${renderTags(escapedText)}</ins>`;
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = modifiedText;
          // Conditionally apply rtl=1 in img src if different direction languages exists.
          if (langDirection !== srcLangDirection) {
            tempDiv.querySelectorAll('img').forEach((img: any) => {
              const src = img.src;
              if (!src.includes('rtl=1')) {
                img.src = `${src}&rtl=1`;
              }
            });
          }
          const nodes = Array.from(tempDiv.childNodes);
          nodes.forEach(node => range.insertNode(node));
        }
      } else {
        // When track changes are off, insert plain text

        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = renderTags(escapedText, true);

        // Handle the insertion carefully to avoid disrupting the content order
        const fragment = document.createDocumentFragment();
        while (tempDiv.firstChild) {
          fragment.appendChild(tempDiv.firstChild);
        }

        // If there's no selection, insert the text at the cursor position

        range.deleteContents();
        range.insertNode(fragment);
      }

      range.collapse();

      if (row.state !== "draft") {
        checkDraft(row);
      }

      if (row.tStatusType === "MT") {
        row.tStatusType = "cMT";
      } else if (row.tStatusType === "TM") {
        row.tStatusType = "cTM";
      }

      const selectedRow = document.getElementById('custom-editor' + row.id);
      updateSegmentTarget(row);

      const rowHTML = selectedRow?.innerHTML;
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: selectedObj?.selectedRow?.id,
          history: rowHTML?.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue),
          state: "draft",
          tStatusType: row.tStatusType,
          tStatusValue: row.tStatusValue,
        },
      });
    }
  };


  function CustomNoRowsOverlay() {
    return (
      <div className={classes.noRecordFoundContainer}>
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

  const getLanguageStyle = (str: string) => {
    const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
      'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
    const lang = str?.split("-");
    if (typeof lang != "undefined" && lang.length > 0 && rightLang.find((item: any) => item === lang[0])) {
      const styl: any = { direction: 'rtl', textAlign: 'right' };
      return styl;
    } else {
      const styl: any = { direction: 'ltr', textAlign: 'left' };
      return styl;
    }
  }

  const getSegmentTitle: any = (id: any) => {
    const matchedSeg = appState.segments.find((row: any) => row.sSegmentId === id);

    if (matchedSeg) {
      const messageList = matchedSeg.verifyResult.map((msg: any) => {
        if (msg.message && !msg.message.startsWith("Extra:"))
          return <li style={{ marginLeft: '-2em', listStylePosition: "outside", padding: '0 !important', margin: '0 !important' }} key={msg.message}>{msg.message}</li>;
        return null;
      });

      if (messageList.length > 0) {
        return (
          <span>
            <ul style={{ padding: '0 !important', margin: '0 !important' }}>
              {messageList}
            </ul>
          </span>
        );
      }
    }
    return null;
  }

  const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setNotConfirmed(false);
    setPasteAlert(false);
    setMTAlert(false);
    setMergeErrorSnackBar(false);
  };

  const handleTrackChange = (event: any, id: any) => {
    if (((event.key === "Backspace" || event.key === 'Delete') || ((event.ctrlKey || event.metaKey) && event.key === "d")) && actionState.trackChanges) {
      const segment: any = document.getElementById("custom-editor" + id);
      if (segment) {
        setTimeout(() => {
          const delTagsWithImg = segment.querySelectorAll('del img');
          delTagsWithImg.forEach((img: any) => {
            const div = document.createElement('div');
            div.className = 'delClass';
            if (img.parentNode) {
              img.parentNode.insertBefore(div, img);
              div.appendChild(img);
            }
          });
          const selectedRow: any = appState.data?.find((item: any) => item.id === id);
          handleInput(event, selectedRow)
        }, 200);
      }
    }
  };

  const multipleSelection = (e: any, row: any) => {
    let temp: any = [...selectedObj?.selectedSegments];

    if (e.ctrlKey) {
      const isRowSelected = temp.some((item: any) => item.id === row.id);
      if (isRowSelected) {
        temp = temp.filter((el: any) => el.id !== row.id);
      } else {
        temp.push(row);
      }
    } else if (e.shiftKey && firstSelectedRow) {
      temp = []
      const firstSelectedIndex = appState.data.findIndex((item: any) => item.id === firstSelectedRow.id);
      const endIndex = appState.data.findIndex((item: any) => item.id === row.id);

      if (firstSelectedIndex >= 0 && endIndex >= 0) {
        const start = Math.min(firstSelectedIndex, endIndex);
        const end = Math.max(firstSelectedIndex, endIndex);

        for (let i = start; i <= end; i++) {
          const selectedRow = appState.data[i];
          if (!temp.some((item: any) => item.id === selectedRow?.id)) {
            temp.push(selectedRow);
          }
        }
      }
    } else {
      temp = [row];
    }

    // appDispatch({
    //   type: 'MULTIPLE_SELECTION',
    //   payload: temp,
    // });

    handleSelect({ multiSelection: true, selectedSegments: temp });

    if (!e.ctrlKey) {
      setFirstSelectedRow(row);
    }
  };

  // {/* To mark out XML tags in source: */ }
  // const markXMLTags = (source: any) => {
  //   return source.replace(/(&lt;\/?[\w\s="'“”\-:;#,.]+&gt;)/g, '<span style="color:#b4b4b4">$1</span>');
  // }

  // {/* To remove XML tags in target: */ }
  // const renderXMLTags = (target: any) => {

  //   let updatedTarget = target.replace(/&lt;p&gt;/g, '');
  //   updatedTarget = updatedTarget.replace(/&lt;(\/|&sol;)p&gt;/g, '');
  //   updatedTarget = updatedTarget.replace(/&lt;strong&gt;/g, '');
  //   updatedTarget = updatedTarget.replace(/&lt;(\/|&sol;)strong&gt;/g, '');
  //   updatedTarget = updatedTarget.replace(/&lt;br&gt;/g, '');
  //   updatedTarget = updatedTarget.replace(/&lt;(\/|&sol;)br&gt;/g, '');

  //   return updatedTarget.trim();
  // }

  function removeDisableInputDiv(target: any) {
    // Create a temporary DOM container
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = target;

    // Find and remove disableInput divs
    const disableInputDivs = tempDiv.querySelectorAll(".disableInput");
    disableInputDivs.forEach((div) => {
      const parent: any = div.parentNode;
      if (parent) {
        while (div.firstChild) {
          parent.insertBefore(div.firstChild, div); // Move the content out
        }
        parent.removeChild(div); // Remove the empty div
      }
    });

    // Return the updated HTML as a string
    return tempDiv.innerHTML;
  }

  const check_apply_lock = (row: any, target: any) => {


    // Create a temporary DOM element to parse the `target` string
    const tempElement = document.createElement('div');
    tempElement.innerHTML = target;

    // Check if the `target` contains a div with the `disableInput` class
    const hasDisableInputDiv: any = tempElement.querySelector('.disableInput') !== null;


    // check if there is ni div with class disableInput in target
    if (row.isLocked == 1 && !hasDisableInputDiv) {
      return "<div class='disableInput'>" + target + "</div>";
    }

    // Remove the div with class disableInput if it exists and isLocked is 0
    if (row.isLocked == 0 && hasDisableInputDiv) {
      return removeDisableInputDiv(target);
    }

    return target;
  };

  const handleTargetClick = (e: any, row: any) => {

    {/* To Copy Integer Values from Source to Target */ }

    // const value = row.source?.trim();

    // const isNumberOnly = /^-?\d+(\.\d+)?$/.test(value);

    // let textContent: any = document?.getElementById("custom-editor" + row.id)?.textContent;

    // if (isNumberOnly && textContent.trim() === "") {
    //   setIsNumber(true);
    // } else {
    //   setIsNumber(false);
    // }

    { /* */ }

    const selection = window.getSelection();
    const { clientX, clientY } = e;

    if ((selection && selection.rangeCount > 0 && !selection.isCollapsed) || e.detail === 2) {
      return;
    }

    const isFirstSegment = selectedObj?.selectedRow.id === row.id && selectedObj?.selectedRow.key === row.key;

    if (!isFirstSegment || !isFirstSegmentSelected) {
      setTimeout(() => {
        handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });
      });

      if (isFirstSegment) {
        setIsFirstSegmentSelected(true);
      }

      // setTimeout(() => {
      //   const selection: any = window.getSelection();
      //   if (selection && selection.rangeCount > 0 && !selection.isCollapsed) return;

      //   requestAnimationFrame(() => {
      //     const element = document.elementFromPoint(clientX, clientY);
      //     if (element && element instanceof HTMLElement && element.isContentEditable) {
      //       let range: any = null;

      //       if ('caretRangeFromPoint' in document) {
      //         const caretRange = document.caretRangeFromPoint(clientX, clientY);
      //         if (caretRange) range = caretRange;
      //       } else if ('caretPositionFromPoint' in document) {
      //         const pos = (document as any).caretPositionFromPoint(clientX, clientY);
      //         if (pos) {
      //           range = (document as Document).createRange(); // 👈 Fix is here
      //           range.setStart(pos.offsetNode, pos.offset);
      //           range.collapse(true);
      //         }
      //       }

      //       if (range) {
      //         selection.removeAllRanges();
      //         selection.addRange(range);
      //       }
      //     }
      //   });
      // }, 0);
    } else {
      setPreviusTarget(row.target);
    }
  };

  const applyPreTranslation = () => {

    appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
    setTimeout(() => {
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

    }, 500);
  }

  const updateSegmentTarget = (row: any) => {
    const tableData = translationData.map((item: any) => {
      if (item.id === row.id) {
        const doc = document.getElementById("custom-editor" + row.id);
        if (doc) {
          item.target = doc.innerHTML;
        }
      }
      return item;
    });

    setTranslationData(tableData);
  };

  const jobPageURL = process.env.REACT_APP_JOBS_ENDPOINT;
  let role: any = getQueryParam('role');

  if (error) {
    console.log('error ==>', error?.message);

    return <div>
      Error {error?.message}
    </div>
  }

  return (
    <Box id="table-id">

      {show ? (
        <Menu
          id="context-menu"
          x={x} y={y}
          menuData={menuData}
          flag={flag}
          isLocked={isLocked}
          appDispatch={appDispatch}
          appState={appState}
          anchorPoint={anchorPoint}
          show={show}
          setOpen={setOpen}
          setToggle={setToggle}
          setRestrictSave={setRestrictSave}
          setLoad={setLoad}
          mergeSegment={mergeSegment}
          getCurrentSegment={getCurrentSegment}
          setPasteAlert={setPasteAlert}
          headerData={headerData}
          setMTAlert={setMTAlert}
          actionState={actionState}
          toggleTabs={toggleTabs}
          setToggleTabs={setToggleTabs}
          splitModalOpen={toggleSplitModal}
          setSplitModalOpen={setToggleSplitModal}
          currentPage={currentPage}
          searchedId={searchedId}
          rowsPerPage={rowsPerPage}
          splitLimitAlert={splitLimitAlert}
          setSplitLimitAlert={setSplitLimitAlert}
          splitError={splitError}
          setSplitError={setSplitError}
        />
      ) : (
        ""
      )}
      <Paper className={classes.boxWrapTranslation} elevation={1}>
        {ReplaceSearch(
          classes,
          value,
          searchSourceText,
          searchTargetText,
          targetValue,
          replaceText,
          handleReplaceWith,
          handleCaseCheck,
          handleReplaceAll,
          handleClearFilters,
          handleSearchFilters,
          translationDataCount,
          markOption,
          appState,
          replaceValue,
          handleBothSearches,
          caseSensitive,
          loadingReplace
        )}

        {appState.expandSearch === true &&
          <Divider />
        }

        {notifications && notifications
          .filter((notif) => notif.condition)
          .map((notif) => (
            <Box
              key={notif.key}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#cde5f8",
                padding: "10px",
                textAlign: "center",
                position: "relative",
                color: "#4949ce",
                marginBottom: "1px",
              }}
            >
              {notif.key === "tmInProgress" && preTranslateStatus > 0 &&
                <Typography style={{ marginRight: "10px", fontSize: "12px", fontWeight: 700 }}>
                  {preTranslateStatus > 0 ? `${preTranslateStatus > 1 ? preTranslateStatus : 0}/${progressData?.getFileProgress?.totalSegments}` : ""}
                </Typography>
              }
              <Typography
                style={{
                  fontSize: "12px",
                  textTransform: notif.key !== "dispatchJob" ? "uppercase" : "none",
                }}
              >

                {notif.key === "dispatchJob" && getQueryParam('jobId') ?
                  <>
                    Please return to the job details page on {" "}
                    {(jobPageURL && getQueryParam('role') !== "PM" && isReadOnly === "0") ?
                      <Link style={{ color: "#4949ce", textDecoration: "underline" }} href={jobPageURL + getQueryParam('jobId')}>MarsCloud</Link>
                      :
                      'MarsCloud'
                    }
                    {" "}to deliver this job.
                  </>
                  : notif.text}
              </Typography>
              <IconButton
                size="small"
                style={{
                  position: "absolute",
                  right: "5px",
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
                onClick={() =>
                  setVisibleNotifications((prev: any) => ({ ...prev, [notif.key]: false }))
                }
              >
                <CloseIcon style={{ fontSize: "16px" }} />
              </IconButton>
            </Box>

          ))}

        <VirtualizedTable
          // data props:
          translationData={translationData}
          setTranslationData={setTranslationData}
          containerRef={containerRef}
          // virtualized table props:
          startIndex={startIndex}
          endIndex={endIndex}
          rowHeight={rowHeight}
          containerHeight={adjustedContainerHeight}
          totalHeight={totalHeight}
          // action props:
          actionState={actionState}
          actionDispatch={actionDispatch}
          appState={appState}
          appDispatch={appDispatch}
          handleBothSearches={handleBothSearches}
          // target focus props:
          handleFocus={handleFocus}
          handlePropagation={handlePropagation}
          previousTarget={previousTarget}
          setPreviusTarget={setPreviusTarget}
          HandleFormatButtons={HandleFormatButtons}
          // target blur props:
          restrictSave={restrictSave}
          setRestrictSave={setRestrictSave}
          onSaveSegments={onSaveSegments}
          setLastFocusedRow={setLastFocusedRow}
          // target input props:
          handleTargetClick={handleTargetClick}
          checkDraft={checkDraft}
          handleInput={handleInput}
          handleDrop={handleDrop}
          check_apply_lock={check_apply_lock}

          // target keydown props:
          handleTrackChange={handleTrackChange}
          TargetKeyDown={TargetKeyDown}
          flag={flag}
          menuData={menuData}
          setOpen={setOpen}
          setToggle={setToggle}
          mergeSegment={mergeSegment}
          getCurrentSegment={getCurrentSegment}
          setNotConfirmed={setNotConfirmed}
          headerData={headerData}
          setMTAlert={setMTAlert}
          changeTab={changeTab}
          setTempPage={setTempPage}
          setLock={setLock}
          handlePasteText={handlePasteText}
          load={load}
          lastFocusedRow={lastFocusedRow}
          changedRows={changedRows}
          save={save}
          saveErrors={saveErrors}

          // Search and Replace
          value={value}
          targetValue={targetValue}
          setValue={setValue}
          setTargetValue={setTargetValue}


          // id cell props
          handleFocusRowId={handleFocusRowId}

          // source cell props
          handleFocusSource={handleFocusSource}
          handleIconClick={handleIconClick}

          // status cell props:
          handleFocusStatusCell={handleFocusStatusCell}
          multipleSelection={multipleSelection}
          preventInput={preventInput}

          // info cell props
          getSegmentTitle={getSegmentTitle}
          LightTooltipError={LightTooltipError}
          handleContextMenu={handleContextMenu}
          handleFocusInfo={handleFocusInfo}

          boxHeight={boxHeight}
          expanded={expanded}
          fileProgress={fileProgress}
          renderLock={renderLock}
          setIsLocked={setIsLocked}
          toggleTabs={toggleTabs}
          setToggleTabs={setToggleTabs}

          handleBeforeInput={handleBeforeInput}

          isFirstSegmentSelected={isFirstSegmentSelected}
          setIsFirstSegmentSelected={setIsFirstSegmentSelected}
          isNumber={isNumber}
          setIsNumber={setIsNumber}

          skipNextFocusUpdate={skipNextFocusUpdate}
          setSkipNextFocusUpdate={setSkipNextFocusUpdate}
        />
        {/* {JSON.stringify(selectedObj?.selectedSegments)} */}
        {/* </> */}
        {/* } */}
        {/* </Box> */}
      </Paper>

      {toggleSplitModal &&
        <SplitSegment currentPage={currentPage} projectId={headerData?.id} searchedId={searchedId} rowsPerPage={rowsPerPage} setSplitLimitAlert={setSplitLimitAlert} setSplitError={setSplitError} splitModalOpen={toggleSplitModal} setSplitModalOpen={setToggleSplitModal} appState={appState} appDispatch={appDispatch} />
      }

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.emptyCannotConfirmed')} anchorOrigin={{ vertical, horizontal }} open={notConfirmed}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.emptyCannotConfirmed')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={t('menu.pasteShortcut')} anchorOrigin={{ vertical, horizontal }} open={pasteAlert}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('menu.pasteShortcut')}
        </Alert>
      </Snackbar>

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.mtEnableAlert')} anchorOrigin={{ vertical, horizontal }} open={mtAlert}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.mtEnableAlert')}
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

export default React.memo(TranslationTable);
