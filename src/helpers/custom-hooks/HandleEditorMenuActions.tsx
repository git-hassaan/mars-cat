import { useMutation } from "@apollo/client";
import LOCK_OR_UNLOCK from "../mutations/lockOrUnlock";
import { getQueryParam } from "./GetQueryParam";

export const handleEditorMenuActions = ({
    index,
    type,
    selectedObj,
    appState,
    appDispatch,
    headerData,
    handleSelect,
    actionDispatch,
    setNotConfirmed,
    verify,
    setVerify,
    setCopyCurrentPage,
    setSaveAlert,
    setClearCurrentPage,
    setMTAlert,
    handleClose,
    handleError,
    LockOrUnlock

}: any) => {

    const confirmSelectedSegments = (flag: number) => {
        setSaveAlert('');
        let selectedRows: any;

        // Flag to confirm selected rows or data shorter than 11 rows.
        if (flag === 0) {
            selectedRows = selectedObj?.selectedSegments?.length > 1
                ? selectedObj?.selectedSegments
                : [selectedObj?.selectedRow];
        } else {
            selectedRows = appState.data;
        }

        if (selectedRows.length > 0) {
            appDispatch({
                type: "CONFIRM_DATA",
                payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj },
            });
        } else {
            setNotConfirmed(true);
        }

    }

    const confirmAllSegments = (type: string) => {
        appDispatch({
            type: "CONFIRM_DATA",
            payload: { rowsToConfirm: appState.data, handleSelect, selectedObj, isBatch: type === "BATCH" },
        });
    }

    const handleHundredMatches = (type: string) => {
        appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });

        LockOrUnlock({
            variables: {
                data: {
                    fileId: appState.selectedFile.id,
                    tl: appState.selectedLanguage,
                    isLocked: !type.includes("UNLOCK"),
                },
            },
        });
    }

    const track = ["ACCEPT_AND_MOVE", "REJECT_AND_MOVE", "ACCEPT_CHANGES", "REJECT_CHANGES", "ACCEPT_ALL_CHANGES", "REJECT_ALL_CHANGES"];
    handleClose(index);

    const resetHistory: any = [
        'CONFIRM_SEGMENT',
        'CONFIRM_CURRENT',
        'COPY_ALL',
        'COPY_ALL_PAGES',
        'CLEAR_ALL',
        'TRANSLATE_ALL',
        "PRE_TRANSLATION",
        'ACCEPT_AND_MOVE',
        'ACCEPT_CHANGES',
        'ACCEPT_ALL_CHANGES',
        'REJECT_AND_MOVE',
        'REJECT_CHANGES',
        'REJECT_ALL_CHANGES',
        'TRACK_CHANGES',
        'HIDE_DELETED_CONTENT'
    ];

    let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
    let rowVal: any;
    if (rowHtml) {
        rowVal = rowHtml.innerHTML;
    } else {
        rowVal = selectedObj?.selectedRow.target;
    }
    let rowState = selectedObj?.selectedRow.state;

    if (type === "CONFIRM") {
        confirmSelectedSegments(0)
    } else if (type === "CONFIRM_CURRENT") {
        confirmAllSegments("ALL")
    } else if (type.includes("LOCK_HUNDRED_MATCHES") && appState.data.length) { // will also work for UNLOCK_HUNDRED_MATCHES
        handleHundredMatches(type);
    } else if (type === "CONFIRM_HUNDRED_MATCHES" && appState.data.length) { // will also work for UNLOCK_HUNDRED_MATCHES
        confirmAllSegments("BATCH");
    } else if (track.includes(type)) {
        appDispatch({
            type: "HANDLE_TRACK_CHANGES",
            payload: { isAccept: type.startsWith("ACCEPT_"), isMove: type.endsWith("AND_MOVE"), toAll: type.endsWith("_ALL_CHANGES"), data: appState.data, selectedObj, handleSelect }
        });
    } else if (type === "TRANSLATE_SEGMENT") {
        if (headerData.isMTEnabled) {

            let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);

            appDispatch({
                type: "ADD_HISTORY",
                payload: {
                    id: selectedObj?.selectedRow.id,
                    history: rowHtml.innerHTML,
                    state: selectedObj?.selectedRow.state,
                    tStatusType: selectedObj?.selectedRow.tStatusType,
                    tStatusValue: selectedObj?.selectedRow.tStatusValue,
                    isMT: 1
                },
            });

            appDispatch({
                type: "MACHINE_TRANSLATION",
                payload: selectedObj?.selectedSegments?.length > 1 ? "all" : "1",
            });

        } else {
            setMTAlert(true)
        }


    } else if (type === "COPY_ALL_PAGES") {
        let copyVal = 1;
        if (appState.hitCopyAllPages == 1) {
            copyVal = 2
        }
        else if (appState.hitCopyAllPages == 2) {
            copyVal = 1
        }
        appDispatch({ type: type, payload: copyVal });
    } else if (type === "CLEAR") {

        appDispatch({
            type: "CLEAR",
            payload: { data: appState.data, selectedObj },
        });

        setTimeout(() => {
            appDispatch({
                type: "ADD_HISTORY",
                payload: {
                    id: selectedObj?.selectedRow?.id,
                    history: rowVal == "" ? " " : rowVal,
                    state: rowState,
                    tStatusType: selectedObj?.selectedRow.tStatusType,
                    tStatusValue: selectedObj?.selectedRow.tStatusValue,
                    isClear: 1,
                    isRemovePrev: 1
                },
            }, 100);
        });

    } else if (type === "CLEAR_ALL") {
        setClearCurrentPage(true)
    } else if (type === "COPY") {
        appDispatch({ type: type, payload: { data: appState.data, selectedObj: selectedObj } });
        // let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
        appDispatch({
            type: "ADD_HISTORY",
            payload: {
                id: selectedObj?.selectedRow.id,
                history: rowVal,
                state: selectedObj?.selectedRow.state,
                tStatusType: selectedObj?.selectedRow.tStatusType,
                tStatusValue: selectedObj?.selectedRow.tStatusValue,
                isCopy: 1
            },
        });
    } else if (type === "COPY_ALL") {
        setCopyCurrentPage(true)
    }
    else if (type === "TRACK_CHANGES") {
        let service = getQueryParam('type');

        if (service !== "proofreading") {
            actionDispatch({ type: type, payload: appState.data });
        }
    }
    else if (type === "HIDE_DELETED_CONTENT") {
        appDispatch({ type: "SET_HIDE_DELETED_CONTENT", payload: !appState.hideDeletedContent })
    }
    else {
        appDispatch({
            type: type,
            payload: appState,
        });
    }

    if (resetHistory.includes(type)) {
        appDispatch({ type: "RESET_HISTORY" })
    }
};