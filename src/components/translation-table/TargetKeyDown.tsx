import { IAppState } from "src/interfaces";
const TargetKeyDown = (
  selectedObj: any,
  handleSelect: Function,
  event: any,
  appDispatch: any,
  appState: IAppState,
  flag: any,
  menuData: Function,
  setToggle: Function,
  mergeSegment: any,
  getCurrentSegment: any,
  setRestrictSave: any,
  setNotConfirmed: any,
  headerData: any,
  setMTAlert: any,
  changeTab: Function,
  setValue: Function,
  setTargetValue: Function,
  setTempPage: Function
) => {

  var code = event?.keyCode;
  const refreshFocus = (id: any) => {
    const divToFocus = document.getElementById('custom-editor' + id);
    if (divToFocus) {
      setTimeout(() => {
        // divToFocus.blur();
        divToFocus.focus();
      }, 100);
    }
  };

  // Merge Segments (Ctrl + M)
  if (code === 77 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    setRestrictSave(true);
    if (getCurrentSegment().length > 0) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      mergeSegment();
    }
  }

  // Copy Source to Target (Ctrl + I)
  if (code === 73 && (event?.ctrlKey || event.metaKey)) {
    event.preventDefault();
    appDispatch({ type: 'COPY', payload: { data: appState.data, selectedObj } });

    let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
    setTimeout(() => {

      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: selectedObj?.selectedRow.id,
          history: rowHtml?.innerHTML || selectedObj?.selectedRow?.target,
          state: selectedObj?.selectedRow.state,
          tStatusType: selectedObj?.selectedRow.tStatusType,
          tStatusValue: selectedObj?.selectedRow.tStatusValue,
          isCopy: 1
        },
      });
    }, 100);
  }

  // Clear Target (Ctrl + D)
  if (code === 68 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
    let rowVal = rowHtml?.innerHTML || selectedObj?.selectedRow?.target;
    let rowState = selectedObj?.selectedRow.state;
    appDispatch({
      type: "CLEAR",
      payload: { data: appState.data, selectedObj },
    });
    appDispatch({
      type: "ADD_HISTORY",
      payload: {
        id: selectedObj?.selectedRow.id,
        history: rowVal == "" ? " " : rowVal,
        state: rowState,
        tStatusType: selectedObj?.selectedRow.tStatusType,
        tStatusValue: selectedObj?.selectedRow.tStatusValue,
        isClear: 1
      },
    });
  }

  // Concordance Search (F3)
  if (code === 114) {
    event?.preventDefault();
    const text: any = window.getSelection()?.toString();
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text, selectedRow: selectedObj?.selectedRow },
    });
  }

  // Next Text Range (Tab)
  if (code === 9) {
    event?.preventDefault();
    menuData("next_text_range");
  }

  // Extend Selection (Ctrl + E)
  if ((event?.ctrlKey || event.metaKey) && code === 69) {
    event?.preventDefault();
    menuData("extendSelection");
  }

  // Stop this functionality if project is MTPE (Temporarily)
  // Apply Machine Transition (F1)
  if (code === 112 && !headerData.isMTEnabled) {
    event?.preventDefault();
    if (headerData.isMTEnabled) {
      menuData('machineTranslation');
    } else {
      setMTAlert(true);
    }
  }

  // Lock Segment (Ctrl + L) 
  if (code === 76 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    menuData("lock");
    refreshFocus(selectedObj?.selected)
  }

  // Unlock Segment (Ctrl + K)
  if (code === 75 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    menuData("unlock");
    refreshFocus(selectedObj?.selected)
  }

  // Confirm Segment (Ctrl + Enter)
  if (code === 13 && (event?.ctrlKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();

    const selectedRows = selectedObj?.selectedSegments.length > 1
      ? selectedObj?.selectedSegments
      : [selectedObj?.selectedRow];

    if (selectedObj?.selectedSegments.length > 0) {
      appDispatch({
        type: "CONFIRM_DATA",
        payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj },
      });
    } else {
      setNotConfirmed(true);
    }
  }

  // Reviewed Segment (Alt + Enter)
  if (code === 13 && (event?.altKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();

    const selectedRows = selectedObj?.selectedSegments.length > 1
      ? selectedObj?.selectedSegments
      : [selectedObj?.selectedRow];

    if (selectedObj?.selectedSegments.length > 0) {
      appDispatch({
        type: "CONFIRM_DATA",
        payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj },
      });
    } else {
      setNotConfirmed(true);
    }
    // menuData("reviewed");
  }

  // Rejected Segment (Alt + P)
  if (code === 80 && (event?.altKey || event.metaKey)) {
    event?.preventDefault();
    menuData("rejected");
  }

  // Approved Segment (Alt + A)
  if (code === 65 && (event?.altKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();
    menuData("approved");
  }

  // Unlock Segment (Ctrl + K)
  if (code === 120 && (event?.ctrlKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();
    appDispatch({
      type: "HANDLE_TRACK_CHANGES",
      payload: { isAccept: true, isMove: true, toAll: false, data: appState.data, selectedObj, handleSelect }
    });
  }

  // Toggle Trackchanges (Alt + F9)
  if (code === 120 && (event?.altKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();
    appDispatch({
      type: "HANDLE_TRACK_CHANGES",
      payload: { isAccept: false, isMove: true, toAll: false, data: appState.data, selectedObj, handleSelect }
    });
  }

  // Add New Term in TB (F4)
  if (code === 115) {
    event?.preventDefault();
    const text: any = window.getSelection()?.toString();
    appDispatch({
      type: "ADD_NEW_TERM",
      payload: { flag, text },
    });
    setToggle({ seg: "tm|tb", id: '', textInput: '' });
  }

  // Add Notes in Query Log (Alt + M)
  if (code === 77 && (event?.altKey || event.metaKey)) {
    event?.preventDefault();
    changeTab(selectedObj?.selectedSegments.length > 1 ? 0 : selectedObj?.selectedRow.id);
    setTimeout(() => {
      document.getElementById("qlText")?.focus();
    }, 500);
  }

  // Find and Replace (Alt + S)
  if (code === 83 && (event?.altKey || event.metaKey)) {
    event?.preventDefault();
    const text: any = window.getSelection()?.toString();
    const searchField: any = document.getElementById(flag === 't' ? "searchTargetText" : "searchSourceText")
    if (searchField) {
      flag === 't' ? setTargetValue(text) : setValue(text)
      // searchField?.focus();
    }
    appDispatch({ type: "REPLACE", payload: appState.expandReplace ? false : true });
  }

  // Related Search (Alt + F)
  if (code === 70 && (event?.altKey || event.metaKey)) {
    event?.preventDefault();
    const text: any = window.getSelection()?.toString();
    const searchField: any = document.getElementById(flag === 't' ? "searchTargetText" : "searchSourceText")
    if (searchField) {
      flag === 't' ? setTargetValue(text) : setValue(text)
      // searchField?.focus();
    }
  }

  // Toggle Pages (Ctrl + ↓ OR Ctrl + ↑)
  if ((code === 38 || code === 40) && (event?.ctrlKey || event.metaKey)) {

    event?.preventDefault()
    const { totalPages, currentPage } = appState.pagination;

    if (code === 38 && currentPage !== 1) {
      // Previous Page
      setTempPage(currentPage - 1);
      window.scrollTo(0, 0);
    } else if (code === 40 && currentPage !== totalPages) {
      // Next page
      setTempPage(currentPage + 1);
      window.scrollTo(0, 0);
    }

  }



  // Insert Tag F8
  // if (code === 119) {
  //   event?.preventDefault();
  //   appDispatch({
  //     type: "SHOW_CODE", payload: false,
  //   });
  // }

};
export default TargetKeyDown;