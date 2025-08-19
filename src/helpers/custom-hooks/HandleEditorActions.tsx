
const scrollIntoDOM = async (rowId: any, appState: any) => {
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

export const handleEditorActions = ({
    type, appState, appDispatch, selectedObj, handleSelect, setOpenPretranslation, getCurrentSegment, mergeSegment,
    setSnackBarOpen, setSkipNextFocusUpdate, actionDispatch, actionState, toggle, setToggle, setToggleTabs, toggleTabs, selectedFrom
}: any) => {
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
            scrollIntoDOM(undoRowId, appState).then(() => {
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

        appDispatch({ type: "UPDATE_FORMATTER", payload: { format: x, active: act } })

        // console.log("else   xxxx: ", x.includes(type))
        // console.log("else   actt: ", act.find((i: any) => { if (i.name === type) return i.active })?.active)
        // appState.formatter.format = x;
        // appState.formatter.active = act;
        // setTimeout(() => {
        //   const currentRow = appState.data.find((row: any) => row.id === selectedObj?.selectedRow?.id);
        //   if (currentRow)
        //     appDispatch({ type: 'UPDATE_TRANSLATION_DATA', payload: currentRow });
        // }, 500);

    }
    else if (type === "LOCK" || type === "UNLOCK") {
        appDispatch({
            type: "TOGGLE_SEGMENT_LOCK",
            payload: {
                data: appState.data,
                isLocked: type === "LOCK",
                selectedRow: selectedObj.selectedRow,
                selectedSegments: selectedObj.selectedSegments,
                handleSelect
            }
        });
    }
    else if (type === "ADD_TERM") {
        const text: any = window.getSelection()?.toString();
        appDispatch({
            type: "ADD_NEW_TERM",
            payload: { flag: selectedFrom, text },
        });
        setToggleTabs(!toggleTabs);
        setToggle({ seg: "tmtb", id: '', textInput: '' });
    }
    else if (type === "ASK_QUESTION") {
        setToggleTabs(!toggleTabs);
        setToggle({ seg: "queryLog", id: selectedObj.selectedRow.id || 0, textInput: toggle.textInput });
        setTimeout(() => {
            document.getElementById("qlText")?.focus();
        }, 500);
    }
    else {
        if (!selectedObj?.selectedRow?.isLocked) {
            actionDispatch({ type: type });
        }
    }
};