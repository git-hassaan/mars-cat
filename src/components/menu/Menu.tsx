import { useState, useEffect } from "react";
import useStyles from "./MenuStyle";
import ShuffleIcon from "@material-ui/icons/Shuffle";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import TextFormatIcon from "@material-ui/icons/TextFormat";
import HelpOutlineIcon from "@material-ui/icons/HelpOutline";
import RemoveIcon from "@material-ui/icons/Remove";
import SwapHorizIcon from "@material-ui/icons/SwapHoriz";
import ArrowDropDownCircleOutlinedIcon from "@material-ui/icons/ArrowDropDownCircleOutlined";
import DoubleArrowOutlinedIcon from "@material-ui/icons/DoubleArrowOutlined";
import { RiEraserFill } from 'react-icons/ri';
import LockIcon from "@material-ui/icons/Lock";
import LockOpenIcon from "@material-ui/icons/LockOpen";
import EditIcon from "@material-ui/icons/Edit";
import CheckIcon from "@material-ui/icons/Check";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorIcon from "@material-ui/icons/Error";
import SearchIcon from "@material-ui/icons/Search";
import AddIcon from "@material-ui/icons/Add";
import { Divider, Snackbar } from "@material-ui/core";
import { useTranslation } from "react-i18next";
import React from "react";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import CallSplitIcon from '@material-ui/icons/CallSplit';
import SplitSegment from "../editor-menu/SplitSegment";
import { Alert } from "@material-ui/lab";


const Menu = ({ menuData, flag, isLocked, appDispatch, appState, anchorPoint, show, setOpen, setToggle, setRestrictSave, setLoad, mergeSegment,
  getCurrentSegment, setPasteAlert, headerData, setMTAlert, actionState, toggleTabs, setToggleTabs, splitModalOpen, setSplitModalOpen, currentPage,
  searchedId, rowsPerPage, setSplitLimitAlert, setSplitError }: any) => {
  const classes = useStyles({});
  const { selectedObj } = useSelectedObj();

  const [splitAlert, setSplitAlert] = React.useState(false);
  const [splitLock, setSplitLock] = React.useState(false);

  const [lastCutText, setLastCutText] = useState<string | null>(null); // Store the last cut text

  const user_type = appState?.selectedService?.code == 'translation' ? true : false;
  const style = (): any => {
    return {
      width: "347px",
      height: "auto",
      zIndex: 2,
      backgroundColor: "#ffffff",
      borderRadius: "0px",
      color: "#353535",
      flexDirection: "column",
      padding: "0 10px",
      top: anchorPoint.y,
      left: anchorPoint.x,
      position: "absolute",
      display: show ? "flex" : "none",
      border: "1px solid #c5c5c5",
    };
  };

  const [snackBarOpen, setSnackBarOpen] = React.useState(false);
  const [snackBarState, setSnackBarState]: any = useState({
    vertical: 'bottom',
    horizontal: 'right',
  });

  const { vertical, horizontal }: any = snackBarState;

  const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackBarOpen(false);
    setSplitAlert(false);
    setSplitLock(false);
    setSplitLimitAlert(false);
  };

  const checkOs =
    window?.navigator?.userAgent?.indexOf("Mac") !== -1
      ? false
      : true;
  let text = window?.getSelection()?.toString();

  // const onCut = (e: ClipboardEvent) => {
  //   const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
  //   if (!rowHtml) return;

  //   const selection = window.getSelection();
  //   if (!selection || selection.rangeCount === 0) return;

  //   const range = selection.getRangeAt(0);

  //   const div = document.createElement('div');
  //   div.appendChild(range.cloneContents());
  //   const cutText = div.innerHTML; // Exact selection with HTML tags

  //   if (!cutText) return; // Prevent empty cut

  //   if (actionState.trackChanges) {
  //     // Capture the current state before the cut
  //     appDispatch({
  //       type: "ADD_HISTORY",
  //       payload: {
  //         id: selectedObj?.selectedRow.id,
  //         history: rowHtml?.innerHTML || selectedObj?.selectedRow.target,
  //         state: selectedObj?.selectedRow.state,
  //         tStatusType: selectedObj?.selectedRow.tStatusType,
  //         tStatusValue: selectedObj?.selectedRow.tStatusValue,
  //         isCut: 1  // New flag to indicate cut operation
  //       },
  //     });

  //     // New Logic to Handle <span> + <ins> Combination
  //     const tempDiv = document.createElement("div");
  //     tempDiv.innerHTML = cutText;

  //     const insTag = tempDiv.querySelector("ins");
  //     const spanTag = tempDiv.querySelector("span");

  //     if (insTag && spanTag) {
  //       console.log(insTag, " insTag");
  //       console.log(spanTag, " spanTag");

  //       // Wrap <span> content in <del>
  //       const delElement = document.createElement("del");
  //       delElement.innerHTML = spanTag.outerHTML;

  //       range.deleteContents();
  //       range.insertNode(delElement);

  //     }
  //     else {
  //       // Check if the selection is completely inside an <ins> tag
  //       let isFullyInsideIns = false;
  //       const rowClone = rowHtml.cloneNode(true) as Element; // ✅ Cast to Element
  //       const insTags = rowClone.querySelectorAll("ins");

  //       insTags.forEach(insTag => {
  //         if (insTag.innerHTML.includes(cutText)) {
  //           isFullyInsideIns = true;
  //         }
  //       });

  //       if (isFullyInsideIns) {
  //         range.deleteContents(); // Just remove text without applying <del>
  //       } else {
  //         // Wrap cut text in <del> tag
  //         const delElement = document.createElement("del");
  //         delElement.innerHTML = cutText;
  //         range.deleteContents();
  //         range.insertNode(delElement);
  //       }
  //     }

  //     // Store cut text for pasting manually
  //     setLastCutText(cutText);

  //     // Copy cut text manually to clipboard (handling <img alt="text"> correctly)
  //     navigator.clipboard.writeText(cutText.replace(/<img\s+alt="(.*?)"[^>]*>/g, '$1'))
  //       .catch(err => console.error("Clipboard write failed", err));

  //     // Clear selection range
  //     selection.removeAllRanges();

  //     // Move cursor to the end of the text
  //     const newRange = document.createRange();
  //     if (rowHtml.lastChild) {
  //       newRange.setStartAfter(rowHtml.lastChild);
  //     } else {
  //       newRange.setStartAfter(rowHtml); // Fallback to rowHtml itself
  //     } // Set cursor at the end
  //     newRange.collapse(true); // Collapse to single point
  //     selection.addRange(newRange); // Apply new range

  //     e.preventDefault(); // Prevent default cut behavior
  //   }

  //   else {

  //     // Capture the current state before the cut
  //     appDispatch({
  //       type: "ADD_HISTORY",
  //       payload: {
  //         id: selectedObj?.selectedRow.id,
  //         history: rowHtml?.innerHTML || selectedObj?.selectedRow.target,
  //         state: selectedObj?.selectedRow.state,
  //         tStatusType: selectedObj?.selectedRow.tStatusType,
  //         tStatusValue: selectedObj?.selectedRow.tStatusValue,
  //         isCut: 1  // New flag to indicate cut operation
  //       },
  //     });

  //     document.execCommand("cut"); // Default cut when track changes are OFF

  //   }

  //   if (rowHtml) {
  //     const updatedContent = rowHtml.innerHTML; // Get latest row HTML
  //     appDispatch({
  //       type: 'UPDATE_TRANSLATION_DATA', payload: {
  //         id: selectedObj?.selectedRow.id,
  //         target: updatedContent, // Save modified content
  //       },
  //     });
  //   }
  // };

  const onCut = (selectedRow: any) => {
    const rowHtml = document.getElementById("custom-editor" + selectedRow.id);
    if (!rowHtml) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    // Save start container & offset before dispatch
    const range = selection.getRangeAt(0);
    const startContainer = range.startContainer;
    const startOffset = range?.startOffset || 0;

    let textNodeIndex = 0;
    if (range) {
      const walker = document.createTreeWalker(rowHtml, NodeFilter.SHOW_TEXT, null);
      while (walker.nextNode()) {
        if (walker.currentNode === range.startContainer) break;
        textNodeIndex++;
      }
    }

    const div = document.createElement("div");
    div.appendChild(range.cloneContents());
    const cutText = div.innerHTML; // Exact selection with HTML tags

    if (!cutText) return; // Prevent empty cut

    if (actionState.trackChanges) {
      // **Step 1: Remove empty <del> tags containing only empty <span>**
      const emptyDelTags = rowHtml.querySelectorAll("del:empty, del:has(span:empty)");
      emptyDelTags.forEach((del) => del.remove()); // ✅ Remove empty <del> tags

      // **Step 2: Check if the selection is fully inside an <ins> tag**
      let isFullyInsideIns = false;
      const rowClone = rowHtml.cloneNode(true) as Element;
      const insTags = rowClone.querySelectorAll("ins");

      insTags.forEach((insTag) => {
        if (insTag.innerHTML.includes(cutText)) {
          isFullyInsideIns = true;
        }
      });

      if (isFullyInsideIns) {
        range.deleteContents(); // ✅ Just remove text inside <ins>
      } else {
        // **Step 3: Check if selection contains both an empty node and an <ins>**
        let containsOnlyEmptyNodeAndIns = true;
        range.cloneContents().childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim() !== "") {
            containsOnlyEmptyNodeAndIns = false; // Text exists
          } else if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName !== "INS") {
            containsOnlyEmptyNodeAndIns = false; // Another tag exists
          }
        });

        if (containsOnlyEmptyNodeAndIns) {
          range.deleteContents(); // ✅ Remove everything (no <del> needed)
        } else {
          // ✅ Step 4: Wrap normal text in <del>, but remove <ins> text separately
          const delElement = document.createElement("del");
          delElement.contentEditable = "false";

          range.cloneContents().childNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === "INS") {
              return; // Skip <ins> text (delete it instead)
            }
            delElement.appendChild(node.cloneNode(true));
          });

          // To add delClass only on img tag 
          const delTagsWithImg = delElement.querySelectorAll('img');
          delTagsWithImg.forEach((img: any) => {
            const div = document.createElement('div');
            div.className = 'delClass';
            if (img.parentNode) {
              img.parentNode.insertBefore(div, img);
              div.appendChild(img);
            }
          });

          range.deleteContents(); // Remove original content
          range.insertNode(delElement); // Insert <del> only for non-<ins> text
        }
      }

      // Store cut text for pasting manually
      setLastCutText(cutText);

      // Copy cut text manually to clipboard (handling <img alt="text"> correctly)
      navigator.clipboard
        .writeText(cutText.replace(/<img\s+alt="(.*?)"[^>]*>/g, "$1"))
        .catch((err) => console.error("Clipboard write failed", err));

      // Clear selection range
      selection.removeAllRanges();

      // Move cursor to the end of the text
      const newRange = document.createRange();
      if (rowHtml.lastChild) {
        newRange.setStartAfter(rowHtml.lastChild);
      } else {
        newRange.setStartAfter(rowHtml); // Fallback to rowHtml itself
      }
      newRange.collapse(true); // Collapse to a single point
      selection.addRange(newRange); // Apply new range

      if (rowHtml) {
        const updatedContent = rowHtml.innerHTML; // Get latest row HTML
        appDispatch({
          type: "UPDATE_TRANSLATION_DATA",
          payload: {
            id: selectedRow.id,
            target: updatedContent,
            tStatusType: selectedObj?.selectedRow.tStatusType === "TM" ? "cTM"
              : selectedObj?.selectedRow.tStatusType === "MT" ? 'cMT'
                : selectedObj?.selectedRow.tStatusType,
            tStatusValue: selectedObj?.selectedRow.tStatusValue,
            isStateUpdated: true
          },
        });
      }

      setTimeout(() => {
        const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
        if (!rowHtml) return;

        const walker = document.createTreeWalker(rowHtml, NodeFilter.SHOW_TEXT, null);
        let currentNode: Node | null = null;
        let count = 0;

        while (walker.nextNode()) {
          if (count === textNodeIndex) {
            currentNode = walker.currentNode;
            break;
          }
          count++;
        }

        if (currentNode) {
          const validOffset = Math.min(startOffset, currentNode.textContent?.length || 0);
          const newRange = document.createRange();
          newRange.setStart(currentNode, validOffset);
          newRange.collapse(true);

          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(newRange);
        }
      }, 0);

    } else {
      // **Default Cut Behavior (Track Changes Off)**
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: selectedObj?.selectedRow.id,
          history: rowHtml?.innerHTML || selectedObj?.selectedRow.target,
          state: selectedObj?.selectedRow.state,
          tStatusType: selectedObj?.selectedRow.tStatusType,
          tStatusValue: selectedObj?.selectedRow.tStatusValue,
          isCut: 1, // New flag to indicate cut operation
        },
      });
      document.execCommand("cut");
      if (rowHtml) {
        const updatedContent = rowHtml.innerHTML; // Get latest row HTML
        appDispatch({
          type: "UPDATE_TRANSLATION_DATA",
          payload: {
            id: selectedRow.id,
            target: updatedContent,
            tStatusType: selectedObj?.selectedRow.tStatusType,
            tStatusValue: selectedObj?.selectedRow.tStatusValue
          },
        });
      }
    }
  };

  const onCopy = (e: any) => {
    document.execCommand('copy');
  };

  const onPaste = async (e: ClipboardEvent) => {
    if (e.type === "paste") {

      if (!actionState.trackChanges) return; // Let browser handle paste if track changes are OFF

      e.preventDefault(); // Prevent default paste behavior

      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;

      const range = selection.getRangeAt(0);
      const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
      if (!rowHtml) return;

      let pastedText = await navigator.clipboard.readText(); // Read from clipboard

      // If we have a stored cut text (from right-click cut), use it
      if (lastCutText) {
        pastedText = lastCutText;
        setLastCutText(null); // Clear after pasting
      }

      if (!pastedText) return; // Prevent empty paste

      // Wrap in <ins> tag
      const insElement = document.createElement("ins");
      insElement.innerHTML = pastedText;
      range.deleteContents();
      range.insertNode(insElement);

      // Update history for undo/redo with <ins> wrapped content
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: selectedObj?.selectedRow.id,
          history: rowHtml.innerHTML, // Updated HTML with <ins>
          state: selectedObj?.selectedRow.state,
          tStatusType: selectedObj?.selectedRow.tStatusType,
          tStatusValue: selectedObj?.selectedRow.tStatusValue,
          isCut: 0, // Reset cut flag
        },
      });


    } else {
      setPasteAlert(true);
    }
  };

  const onLock = (rowId: any) => {
    // e?.preventDefault();
    menuData("lock", rowId);
  };

  const onUnLock = (rowId: any) => {
    // e?.preventDefault();
    menuData("unlock", rowId);
    let temp = menuItem;
    temp.forEach((item: any) => {
      if (item.id === 11) {
        item.enable = 0
      }
      else {
        item.enable = 1
      }
    })
    setMenuItem(temp);
  };

  const onDraft = (rowId: any) => {
    menuData("draft", rowId);
  };

  const onTranslated = (rowId: any) => {
    setLoad(true);
    menuData("translated", rowId);
  };

  const onReviewed = (rowId: any) => {
    menuData("reviewed", rowId);
  };

  const onTranslationApproved = (rowId: any) => {
    menuData("approved", rowId);
  };

  const onTranslationRejected = (rowId: any) => {
    menuData("rejected", rowId);
  };

  const onApplyMachineTranslation = (e: any) => {
    if (headerData.isMTEnabled) {

      let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);

      menuData('machineTranslation');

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
    } else {
      setMTAlert(true);
    }
  };

  const onApplyMachineTranslationWithoutTags = (e: any) => {
    if (headerData.isMTEnabled) {

      let rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);

      menuData('machineTranslationWithoutTags');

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
    } else {
      setMTAlert(true);
    }
  };

  const onMultiEngineMachineTranslation = (e: any) => {
    console.log("onMultiEngineMachineTranslation ", e);
  };

  const onMergeSegments = (rowId: any) => {
    // e?.preventDefault();
    setRestrictSave(true);
    // menuData("merge");
    if (getCurrentSegment().length > 0) {
      appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
      localStorage.setItem("current_segment", JSON.stringify(rowId));
      mergeSegment();
    }
  };

  const onSplitSegments = (rowId: any) => {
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
  };

  const onExtendSelection = (rowId: any) => {
    // e?.preventDefault();
    menuData("extendSelection", rowId);
  };

  const onNextTextRange = (rowId: any) => {
    // e?.preventDefault();
    menuData("next_text_range", rowId);
  };

  const onCopySourcetoTarget = (rowId: any) => {
    let updatedRow = appState.data.find((row: any) => row.id == rowId);

    appDispatch({ type: 'COPY', payload: { data: appState.data, selectedObj } });

    let rowHtml: any = document.getElementById("custom-editor" + rowId);

    appDispatch({
      type: "ADD_HISTORY",
      payload: {
        id: rowId,
        history: rowHtml?.innerHTML || updatedRow.target,
        state: updatedRow.state,
        tStatusType: updatedRow.tStatusType,
        tStatusValue: updatedRow.tStatusValue,
        isCopy: 1
      },
    });
  };

  const onClearTranslation = (rowId: any) => {

    let rowHtml: any = document.getElementById("custom-editor" + rowId);
    let rowVal = rowHtml.innerHTML;

    let updatedRow = appState.data.find((row: any) => row.id == rowId);

    let rowState = updatedRow.state;

    // e?.preventDefault();
    appDispatch({
      type: "CLEAR",
      payload: { data: appState.data, selectedObj },
    });
    setTimeout(() => {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: rowId,
          history: rowVal == "" ? " " : rowVal,
          state: rowState,
          tStatusType: updatedRow.tStatusType,
          tStatusValue: updatedRow.tStatusValue,
          isClear: 1,
          isRemovePrev: 1,
          rightClick: 1,
        },
      });
    }, 100);

  };

  const onConcordanceSearch = (rowId: any) => {

    let updatedRow = appState.data.find((row: any) => row.id == rowId);

    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text, selectedRow: updatedRow },
    });
  };

  const onAddNewTerm = () => {
    // menuData("addNewTerm");
    // setOpen(true);
    appDispatch({
      type: "ADD_NEW_TERM",
      payload: { flag, text },
    });

    setToggleTabs(!toggleTabs);
    setToggle({ seg: "tmtb", id: '', textInput: '' });

    if (flag === "t") {
      let tbTarget = document.getElementById("tbTarget");
      setTimeout(() => {
        tbTarget?.focus();
      }, 1000);
    }
    else {
      let tbSource = document.getElementById("tbSource");
      setTimeout(() => {
        tbSource?.focus();
      }, 1000);
    }
  };

  const [menuItem, setMenuItem]: any = useState([
    { 'id': 0, 'title': 'shortcuts.cut', 'icon': <ShuffleIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + X" : "Cmd + X", 'enable': 1, 'function': () => onCut(selectedObj?.selectedRow) },
    { 'id': 1, 'title': 'common.copy', 'icon': <FileCopyIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + C" : "Cmd + C", 'enable': 1, 'function': onCopy },
    { 'id': 2, 'title': 'shortcuts.paste', 'icon': <FileCopyIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + V" : "Cmd + V", 'enable': 1, 'function': onPaste },
    { 'id': 3, 'title': 'menu.applyMT', 'icon': <TextFormatIcon className={classes.iconStyle} fontSize="small" />, 'key': 'F1', 'enable': 1, 'function': onApplyMachineTranslation },
    { 'id': 4, 'title': 'menu.applyMTwithout', 'icon': <TextFormatIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "" : "Cmd+X", 'enable': 1, 'function': onApplyMachineTranslationWithoutTags },
    { 'id': 5, 'title': 'menu.multiEnfineMT', 'icon': <HelpOutlineIcon className={classes.iconStyle} fontSize="small" />, 'key': 'F2', 'enable': 1, 'function': onMultiEngineMachineTranslation },
    { 'id': 6, 'title': 'common.mergeSegments', 'icon': <RemoveIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "" : "", 'enable': 1, 'function': () => onMergeSegments(selectedObj?.selectedRow.id) },
    { 'id': 20, 'title': 'common.splitSegments', 'icon': <CallSplitIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "" : "", 'enable': 1, 'function': () => onSplitSegments(selectedObj?.selectedRow.id) },
    { 'id': 7, 'title': 'menu.extendSelection', 'icon': <SwapHorizIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + E" : "Cmd + E", 'enable': 1, 'function': () => onExtendSelection(selectedObj?.selectedRow.id) },
    { 'id': 8, 'title': 'menu.nextTextRange', 'icon': <ArrowDropDownCircleOutlinedIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Tab" : "Cmd + R", 'enable': 1, 'function': () => onNextTextRange(selectedObj?.selectedRow.id) },
    { 'id': 9, 'title': 'common.copySourceToTarget', 'icon': <DoubleArrowOutlinedIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + I" : "Cmd + I", 'enable': 1, 'function': () => onCopySourcetoTarget(selectedObj?.selectedRow.id) },
    { 'id': 10, 'title': 'common.clearTranslation', 'icon': <RiEraserFill className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + D" : "Cmd + D", 'enable': 1, 'function': () => onClearTranslation(selectedObj?.selectedRow.id) },
    { 'id': 11, 'title': 'menu.lock', 'icon': <LockIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + L" : "Cmd + L", 'enable': 1, 'function': () => onLock(selectedObj?.selectedRow.id) },
    { 'id': 12, 'title': 'menu.unlock', 'icon': <LockOpenIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "Ctrl + K" : "Cmd + K", 'enable': 1, 'function': () => onUnLock(selectedObj?.selectedRow.id) },
    { 'id': 13, 'title': 'filters.draft', 'icon': <EditIcon className={`${classes.iconStyle} ${classes.iconPrimary}`} fontSize="small" />, 'key': '', 'enable': 1, 'function': () => onDraft(selectedObj?.selectedRow.id) },
    { 'id': 14, 'title': 'common.translated', 'icon': <CheckIcon className={`${classes.iconStyle} ${classes.iconPrimary}`} fontSize="small" />, 'key': checkOs ? "Ctrl + Enter" : "Cmd + Enter", 'enable': 1, 'function': () => onTranslated(selectedObj?.selectedRow.id) },
    { 'id': 15, 'title': 'common.reviewed', 'icon': <CheckCircleIcon className={`${classes.iconStyle} ${classes.iconPrimary}`} fontSize="small" />, 'key': checkOs ? "ALT+Enter" : "Option + Enter", 'enable': 1, 'function': () => onReviewed(selectedObj?.selectedRow.id) },
    { 'id': 16, 'title': 'menu.translationRejected', 'icon': <ErrorIcon className={`${classes.iconStyle} ${classes.iconWarning}`} fontSize="small" />, 'key': checkOs ? "ALT + P" : "Option + P", 'enable': 1, 'function': () => onTranslationRejected(selectedObj?.selectedRow.id) },
    { 'id': 17, 'title': 'menu.translationApproved', 'icon': <CheckCircleIcon className={`${classes.iconStyle} ${classes.iconSuccess}`} fontSize="small" />, 'key': checkOs ? "ALT + A" : "Option + A", 'enable': 1, 'function': () => onTranslationApproved(selectedObj?.selectedRow.id) },
    { 'id': 18, 'title': 'menu.concordanceSearch', 'icon': <SearchIcon className={classes.iconStyle} fontSize="small" />, 'key': checkOs ? "F3" : "fn + F3", 'enable': 1, 'function': () => onConcordanceSearch(selectedObj?.selectedRow.id) },
    { 'id': 19, 'title': 'menu.addNewTerm', 'icon': <AddIcon className={classes.iconStyle} fontSize="small" />, 'key': 'F4', 'enable': 1, 'function': onAddNewTerm },
  ]);


  useEffect(() => {
    // let temp = menuItem;
    let tempArr: any = [];
    if (menuItem && menuItem.length > 0) {
      menuItem.forEach((item: any) => {

        // Filter lock, unlock:
        if (isLocked === false || item.id === 1 || item.id === 12) {
          item.enable = 1
        } else {
          item.enable = 0
        }

        if (item.id === 6) {
          item.function = () => onMergeSegments(selectedObj?.selectedRow.id);
        }

        if (item.id === 7) {
          item.function = () => onExtendSelection(selectedObj?.selectedRow.id);
        }

        if (item.id === 8) {
          item.function = () => onNextTextRange(selectedObj?.selectedRow.id);
        }

        if (item.id === 9) {
          item.function = () => onCopySourcetoTarget(selectedObj?.selectedRow.id);
        }

        if (item.id === 10) {
          item.function = () => onClearTranslation(selectedObj?.selectedRow.id);
        }


        if (item.id === 11) {
          item.function = () => onLock(selectedObj?.selectedRow.id);
        }

        if (item.id === 12) {
          item.function = () => onUnLock(selectedObj?.selectedRow.id);
        }

        if (item.id === 13) {
          item.function = () => onDraft(selectedObj?.selectedRow.id);
        }

        if (item.id === 14) {
          item.function = () => onTranslated(selectedObj?.selectedRow.id);
        }

        if (item.id === 15) {
          item.function = () => onReviewed(selectedObj?.selectedRow.id);
        }

        if (item.id === 16) {
          item.function = () => onTranslationRejected(selectedObj?.selectedRow.id);
        }

        if (item.id === 17) {
          item.function = () => onTranslationApproved(selectedObj?.selectedRow.id);
        }

        if (item.id === 18) {
          item.function = () => onConcordanceSearch(selectedObj?.selectedRow.id);
        }

        if (item.id === 20) {
          item.function = () => onSplitSegments(selectedObj?.selectedRow.id);
        }

        // item.rowId = selectedObj?.selectedRow.id;
        // MCE-1100: Hide Machine Translation button (Temporarily)
        if (item.id === 3 || item.id === 4 || item.id === 5) {
          item.enable = 0
        }

        // Filter merge, next text range:
        if ((item.id === 6 || item.id === 8) && getCurrentSegment() === 0) {
          item.enable = 0
        }

        // Filter translated:
        if (item.id === 14 && user_type === false && !appState.mtpeService) {
          item.enable = 0
        }

        // Filter reviewed:
        if (item.id === 15 && (user_type === true || appState.mtpeService)) {
          item.enable = 0
        }

        // Filter reject, approve:
        if ((item.id === 15 || item.id === 17 || item.id === 16) && user_type === true && !appState.mtpeService) {
          item.enable = 0
        }

        tempArr.push(item);
      });
    }

    setMenuItem(tempArr);

  }, [isLocked, user_type, selectedObj?.selectedRow.id]);

  const { t } = useTranslation();

  const dividerTitles = ['shortcuts.paste', 'menu.multiEnfineMT', 'common.splitSegments', 'menu.nextTextRange', 'common.clearTranslation', isLocked === false ? 'menu.unlock' : '', appState.selectedService.isAssigned === 1 ? 'common.translated' : '', 'menu.translationApproved', 'menu.concordanceSearch'];

  return (
    <React.Fragment>
      {show ?
        <div style={style()}>
          {menuItem.map((item: any, index: any) =>
            item.enable === 1 ?
              <React.Fragment key={"menu-item" + item.id}>
                <div className={flag === 't' ? `${classes.menuDiv} menuItem` : (index === 0 || index === 2 ? `${classes.sourceMenuDiv} menuItem` : `${classes.menuDiv} menuItem`)
                } onClick={item.function}>
                  <div className={classes.menuItems}>
                    <div className={classes.menuIcon}>
                      {item.icon}
                    </div>
                    <div className={classes.menuTitle}>
                      {t(item.title)}
                    </div>
                  </div>
                  <div className={classes.menuInfo}>
                    {item.key}
                  </div>
                </div>
                {dividerTitles.includes(item.title) && <Divider />} {/* Add Divider at specified indexes */}

              </React.Fragment>
              :
              null)}
        </div> : ''}

      <Snackbar className={classes.snackBarStyles} key={t('editorMenu.splitAlert')} anchorOrigin={{ vertical, horizontal }} open={splitAlert}
        autoHideDuration={2000} onClose={handleSnackBarClose}>
        <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
          {t('editorMenu.splitAlert')}
        </Alert>
      </Snackbar>

    </React.Fragment>
  );
};

export default Menu;
