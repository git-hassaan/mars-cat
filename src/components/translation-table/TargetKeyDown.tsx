import { IAppState } from "src/interfaces";
const TargetKeyDown = (
  selectedObj: any,
  handleSelect: Function,
  event: any,
  appDispatch: any,
  appState: IAppState,
  selectedFrom: any,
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
  setTempPage: Function,
  actionState: any,
  toggleTabs: any,
  setToggleTabs: any
) => {
  var flag = selectedFrom;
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


  // Bold Format (Ctrl + B)
  if (code === 66 && (event?.ctrlKey || event.metaKey)) {
    if (selectedObj?.selectedRow?.isLocked && actionState.trackChanges) {
      event.stopPropagation();
    }
  }

  // Cut (Ctrl + X)
  // if (code === 88 && (event?.ctrlKey || event.metaKey)) {
  //   const selection = window.getSelection();
  //   if (selectedObj?.selectedRow?.isLocked && actionState.trackChanges) {
  //     return false;
  //   } else if (actionState.trackChanges && selection && selection.rangeCount > 0 && !selection.isCollapsed) {

  //     // Save start container & offset before dispatch
  //     const range = selection.getRangeAt(0);
  //     const startContainer = range.startContainer;
  //     const startOffset = range?.startOffset || 0;

  //     const rowHtml: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
  //     const updatedContent = rowHtml.innerHTML; // Get latest row HTML

  //     let textNodeIndex = 0;
  //     if (range) {
  //       const walker = document.createTreeWalker(rowHtml, NodeFilter.SHOW_TEXT, null);
  //       while (walker.nextNode()) {
  //         if (walker.currentNode === range.startContainer) break;
  //         textNodeIndex++;
  //       }
  //     }

  //     appDispatch({
  //       type: "UPDATE_TRANSLATION_DATA",
  //       payload: {
  //         id: selectedObj?.selectedRow.id,
  //         target: updatedContent,
  //         tStatusType: selectedObj?.selectedRow.tStatusType === "TM" ? "cTM"
  //           : selectedObj?.selectedRow.tStatusType === "MT" ? 'cMT'
  //             : selectedObj?.selectedRow.tStatusType,
  //         tStatusValue: selectedObj?.selectedRow.tStatusValue,
  //         isStateUpdated: true,
  //         cutFromShortcut: true,
  //       },
  //     });


  //     setTimeout(() => {
  //       const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
  //       if (!rowHtml) return;

  //       const walker = document.createTreeWalker(rowHtml, NodeFilter.SHOW_TEXT, null);
  //       let currentNode: Node | null = null;
  //       let count = 0;

  //       while (walker.nextNode()) {
  //         if (count === textNodeIndex) {
  //           currentNode = walker.currentNode;
  //           break;
  //         }
  //         count++;
  //       }

  //       if (currentNode) {
  //         const validOffset = Math.min(startOffset, currentNode.textContent?.length || 0);
  //         const newRange = document.createRange();
  //         newRange.setStart(currentNode, validOffset);
  //         newRange.collapse(true);

  //         const selection = window.getSelection();
  //         selection?.removeAllRanges();
  //         selection?.addRange(newRange);
  //       }
  //     }, 0);
  //   }
  // }

  if (code === 88 && (event?.ctrlKey || event.metaKey)) {
    event.preventDefault();
    const selection = window.getSelection();

    // Return early if selection not inside the editor
    const td = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
    if (selectedObj?.selectedRow?.isLocked && actionState.trackChanges || (!td || !selection?.anchorNode || !td.contains(selection.anchorNode))) {
      return false;
    }

    if (
      actionState.trackChanges &&
      selection &&
      selection.rangeCount > 0 &&
      !selection.isCollapsed
    ) {
      const range = selection.getRangeAt(0);
      const markerId = "cut-cursor-marker";

      // ⚠ Clean up any old markers (in case)
      const old = document.getElementById(markerId);
      if (old) old.remove();

      // ✅ 1. Insert marker AFTER selection
      const marker = document.createElement("span");
      marker.id = markerId;
      marker.appendChild(document.createTextNode("\u200B")); // zero-width space

      // Clone the range so we don't mess with current selection
      const afterRange = range.cloneRange();
      afterRange.collapse(false); // move to END of selection
      afterRange.insertNode(marker);

      // ✅ 2. Get updated HTML *with marker now inside DOM*
      const rowHtmlEl: any = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
      const updatedContent = rowHtmlEl.innerHTML;

      // ✅ 3. Dispatch update
      appDispatch({
        type: "UPDATE_TRANSLATION_DATA",
        payload: {
          id: selectedObj?.selectedRow.id,
          target: updatedContent, // this includes the marker
          tStatusType:
            selectedObj?.selectedRow.tStatusType === "TM"
              ? "cTM"
              : selectedObj?.selectedRow.tStatusType === "MT"
                ? "cMT"
                : selectedObj?.selectedRow.tStatusType,
          tStatusValue: selectedObj?.selectedRow.tStatusValue,
          isStateUpdated: true,
          cutFromShortcut: true,
        },
      });

      // ✅ 4. Wait for DOM update, then restore selection
      setTimeout(() => {
        const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
        const anchor = rowHtml?.querySelector(`#${markerId}`);

        if (anchor?.firstChild) {
          const newRange = document.createRange();
          newRange.setStart(anchor.firstChild, 1);
          newRange.collapse(true);

          const sel = window.getSelection();
          sel?.removeAllRanges();
          sel?.addRange(newRange);
        }

        // ✅ 5. Clean up marker
        anchor?.parentNode?.removeChild(anchor);
      }, 0);
    }
  }

  if (code === 88 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();

    const rowHtml = document.getElementById("custom-editor" + selectedObj?.selectedRow.id);
    if (!rowHtml) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    const div = document.createElement("div");
    div.appendChild(range.cloneContents());
    const cutText = div.innerHTML; // Exact selection with HTML tags

    if (!cutText) return; // Prevent empty cut

    if (actionState.trackChanges) {
      setTimeout(() => {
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
      }, 100);

      // Check if selection is fully inside an <ins> tag
      let isFullyInsideIns = false;
      const rowClone = rowHtml.cloneNode(true) as Element;
      const insTags = rowClone.querySelectorAll("ins");

      insTags.forEach((insTag) => {
        if (insTag.innerHTML.includes(cutText)) {
          isFullyInsideIns = true;
        }
      });

      if (isFullyInsideIns) {
        range.deleteContents(); // Just remove <ins> text without adding <del>
      } else {
        // Find if selection contains <ins> and non-<ins> text
        const containsInsTag = range.cloneContents().querySelector("ins");

        // If selection contains both <ins> and other text, handle separately
        if (containsInsTag) {
          const tempDiv = document.createElement("div");
          tempDiv.innerHTML = cutText;

          tempDiv.querySelectorAll("ins").forEach((ins) => ins.remove()); // Remove <ins> content

          const cleanedText = tempDiv.innerHTML.trim();
          if (cleanedText) {
            const delElement = document.createElement("del");
            delElement.innerHTML = cleanedText;
            range.deleteContents();
            range.insertNode(delElement);
          } else {
            range.deleteContents(); // If only <ins> was selected, just remove it
          }
        } else {
          // Check if selection contains an <img> tag
          const containsImgTag = range.cloneContents().querySelector("img");

          if (containsImgTag) {
            const delElement = document.createElement("del");

            delElement.appendChild(range.cloneContents()); // Preserve the tag inside <del>

            const delTagsWithImg = delElement.querySelectorAll('img');
            delTagsWithImg.forEach((img: any) => {
              const div = document.createElement('div');
              div.className = 'delClass';
              if (img.parentNode) {
                img.parentNode.insertBefore(div, img);
                div.appendChild(img);
              }
            });

            // delElement.classList.add("delClass"); // Add class immediately
            range.deleteContents();
            range.insertNode(delElement);
          } else {
            // Wrap cut text in <del> tag
            const delElement = document.createElement("del");
            delElement.innerHTML = cutText;
            range.deleteContents();
            range.insertNode(delElement);
          }
        }
      }

      // Remove empty <del> tags with only empty <span>
      rowHtml.querySelectorAll("del").forEach((delTag) => {
        // if (!delTag.innerText.trim()) delTag.remove();
        if (!delTag.innerText.trim() && !delTag.querySelector("img")) delTag.remove();

      });

      // Copy cut text manually to clipboard
      navigator.clipboard
        .writeText(cutText.replace(/<img\s+alt="(.*?)"[^>]*>/g, "$1"))
        .catch((err) => console.error("Clipboard write failed", err));

      // Clear selection range
      selection.removeAllRanges();

      // Move cursor to the end of text
      const newRange = document.createRange();
      if (rowHtml.lastChild) {
        newRange.setStartAfter(rowHtml.lastChild);
      } else {
        newRange.setStartAfter(rowHtml);
      }
      newRange.collapse(true);
      selection.addRange(newRange);
    } else {
      // Track changes OFF: Default cut operation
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
    }
  }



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
    event.preventDefault();
    appDispatch({ type: 'CLEAR', payload: { data: appState.data, selectedObj } });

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
          isClear: 1,
        },
      });
    }, 100);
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
    menuData("extendSelection", selectedObj?.selectedRow.id);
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
        payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj, isControl: true },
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
        payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj, isControl: true },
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

  // Unlock Segment (Ctrl + F9)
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
    setToggleTabs(!toggleTabs);
    setToggle({ seg: "tmtb", id: '', textInput: '' });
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