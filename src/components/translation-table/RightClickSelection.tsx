import useRenderTags from "src/helpers/custom-hooks/RenderTags";
import { ISegment } from "src/interfaces";

async function MenuData(
  exec: string,
  temp: any,
  targetDivContent: any,
  selected: string | number,
  checkPropagation: Function,
  appState: any,
  appDispatch: Function,
  setNotConfirmed: any,
  selectedObj: any,
  handleSelect: any,
  selectedRow?: number
) {

  let ret: any = [];
  const { renderTags } = useRenderTags();
  // const { selectedObj, handleSelect } = useSelectedObj();
  let rowsToConfirm: any = [];
  let rowsToUpdate: any = [];

  switch (exec) {

    case 'lock':
      let rowsToLock: any = [];
      temp.forEach((element: ISegment) => {

        // if (element.id === selected || selectedObj?.selectedSegments.some((item: any) => item.id === element.id || propagatedSegStatus(element))) {
        if (selectedRow === element.id || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) {
          // console.log('selectedObj?.selectedRow?.id', selectedRow);

          rowsToLock.push(element.id);
          element.isLocked = true;

          let editor: any = document.getElementById("custom-editor" + element.id);
          if (editor) {
            editor.contentEditable = "true";

            const pattern = /{\d+:}|{:\d+}|{:\d+:}/g; // Tags pattern
            const editorHTML = editor.innerHTML.trim();
            const isEmpty = editor.textContent.trim() === "" && !pattern.test(editorHTML);
            const isNotDisable = !editor.innerHTML.includes('<div class="disableInput">');

            if (isNotDisable) {
              if (isEmpty) {
                editor.innerHTML = '<div class="disableInput">&nbsp;</div>';
                element.target = ' ';
              }
              else {
                editor.innerHTML = '<div class="disableInput">' + editor.innerHTML + '</div>';
              }
            }
          }
          else {
            if (element.target.trim() === "") {
              element.target = '<div class="disableInput">&nbsp;</div>';
            }
          }
        }
      });
      ret = temp;
      setTimeout(() => {
        appDispatch({ type: "RESET_HISTORY" })
      }, 500);

      setTimeout(() => {
        appDispatch({ type: "UPDATE_LOCK_STATUS", payload: { rowsToLock, isLocked: true } })
      }, 500);
      break;

    case 'unlock':
      let rowsToUnclock: any = [];
      temp.forEach((element: ISegment) => {

        if (element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) {
          rowsToUnclock.push(element.id);
          element.isLocked = false;
          let editor: any = document.getElementById("custom-editor" + element.id);
          if (editor && editor.innerHTML.includes('<div class="disableInput">')) {
            handleSelect({
              id: element.id,
              key: element?.key,
              data: [...temp],
              segmentFilters: appState.segmentFilters
            });
            let str = editor.innerHTML;
            let output = str.replace('<div class="disableInput">', '').replace('</div>', '');
            editor.innerHTML = output;
          }
        }
      });
      ret = temp;
      setTimeout(() => {
        appDispatch({ type: "RESET_HISTORY" })
      }, 500);

      setTimeout(() => {
        appDispatch({ type: "UPDATE_LOCK_STATUS", payload: { rowsToLock: rowsToUnclock, isLocked: false } })
      }, 500);

      break;

    case 'translated':
      temp.forEach((element: ISegment) => {
        // if ((element.id === selected || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false || propagatedSegStatus(element)) {
        if ((element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false) {
          element.state = 'translated';
          rowsToConfirm.push(element);
        }
      });

      const selectedRows = selectedObj?.selectedSegments?.length > 1
        ? selectedObj?.selectedSegments
        : [selectedObj?.selectedRow];

      if (rowsToConfirm.length > 0) {
        appDispatch({
          type: "CONFIRM_DATA",
          payload: { rowsToConfirm: selectedRows, handleSelect, selectedObj, doScrollToNextUnTranslated: false },
        });
      } else {
        setNotConfirmed(true);
      }
      // ret = temp;
      setTimeout(() => {
        appDispatch({ type: "RESET_HISTORY" })
      }, 500);
      break;

    case 'draft':
      temp.forEach((element: any) => {
        if ((element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false) {
          element.state = 'draft';
          element.isConfirmed = false;
        }
      });
      ret = temp;
      setTimeout(() => {
        appDispatch({ type: "RESET_HISTORY" })
      }, 500);
      break;

    case 'merge':
      temp.forEach((element: ISegment, index: number) => {
        if (element.id === selected && element.isLocked === false) {
          if (index + 1 < temp?.length) {
            let next_t = element.target + ' ' + temp[index + 1].target;
            let next_s = element.source + ' ' + temp[index + 1].source;
            element.target = next_t;
            element.source = next_s;
            temp = temp.filter((item: any) => item.id !== temp[index + 1].id);

            if (targetDivContent?.innerHTML) {
              targetDivContent.innerHTML =
                // '<span contenteditable class="editorjs"> ' + 
                renderTags(next_t)
              // + ' </span>';

            }
            ret = temp;
            setTimeout(() => {
              appDispatch({ type: "RESET_HISTORY" })
            }, 500);
          }
        }
      });
      let time_go = setTimeout(() => {
        checkPropagation();
        clearTimeout(time_go);
      }, 800);
      break;

    case 'extendSelection':
      temp.forEach((element: any) => {
        if (element.id === selectedRow) {
          const node: any = document.getElementById('custom-editor' + selectedRow);
          if (node) {
            const selection: any = window.getSelection();
            if (selection.rangeCount > 0) {
              const range = selection.getRangeAt(0);
              const commonAncestor = range.commonAncestorContainer;
              if (node.contains(commonAncestor)) {
                const newRange = document.createRange();
                newRange.selectNodeContents(commonAncestor);
                selection.removeAllRanges();
                selection.addRange(newRange);
              }
            }
          }
        }
      });
      break;

    // case 'next_text_range':
    //   temp.forEach((element: any, index: number) => {
    //     if (element.id === selected) {
    //       if (index + 1 < temp?.length) {

    //         const container = document.getElementById('virtualized-table');
    //         const selectedRowIndex = appState.data.findIndex((row: any) => row.id === temp[index + 1]?.id);
    //         const targetScrollTop = selectedRowIndex * 50;

    //         let ele: any = document.getElementById('custom-editor' + temp[index + 1]?.id);

    //         if (ele && container) {
    //           handleSelect({ id: temp[index + 1]?.id, key: temp[index + 1]?.key, data: appState.data, segmentFilters: appState.segmentFilters });
    //           ele.focus();

    //           container.scrollTo({
    //             top: targetScrollTop,
    //             behavior: 'smooth', // Optional for smooth scrolling
    //           });

    //         }
    //       }
    //     }
    //   });
    //   break;
    case 'next_text_range':
      temp.forEach((element: any, index: number) => {
        if (element.id === selected) {
          let nextIndex = index + 1;

          // Skip locked rows until we find an unlocked one or reach the end
          while (nextIndex < temp.length && temp[nextIndex]?.isLocked === true) {
            nextIndex++;
          }

          // Check if we have a valid next row
          if (nextIndex < temp.length) {
            const container = document.getElementById('virtualized-table');
            const selectedRowIndex = appState.data.findIndex((row: any) => row.id === temp[nextIndex]?.id);
            const targetScrollTop = selectedRowIndex * 50;

            let ele: any = document.getElementById('custom-editor' + temp[nextIndex]?.id);

            if (ele && container) {
              handleSelect({
                id: temp[nextIndex]?.id,
                key: temp[nextIndex]?.key,
                data: appState.data,
                segmentFilters: appState.segmentFilters
              });
              ele.focus();

              container.scrollTo({
                top: targetScrollTop,
                behavior: 'smooth',
              });
            }
          }
        }
      });
      break;

    case 'approved':
      rowsToUpdate = []
      temp.forEach((element: any) => {
        if ((element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false) {
          element.state = 'approved';
          rowsToUpdate.push(element.id)
        }
      });
      ret = temp;
      setTimeout(() => {
        appDispatch({ type: "UPDATE_STATE", payload: { rowsToUpdate, state: 'approved' } });
        setTimeout(() => {
          appDispatch({ type: "RESET_HISTORY" });
        }, 500);
      }, 500);
      break;

    case 'rejected':
      rowsToUpdate = []
      temp.forEach((element: any) => {
        if ((element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false) {
          element.state = 'rejected';
          element.isConfirmed = false;
          rowsToUpdate.push(element.id)

        }
      });
      ret = temp;
      setTimeout(() => {
        appDispatch({ type: "UPDATE_STATE", payload: { rowsToUpdate, state: 'rejected' } })
        setTimeout(() => {
          appDispatch({ type: "RESET_HISTORY" });
        }, 500);
      }, 500);
      break;

    case 'reviewed':
      temp.forEach((element: any) => {
        // if ((element.id === selected || selectedObj?.selectedSegments.some((item: any) => item.id === element.id) || propagatedSegStatus(element)) && element.isLocked === false) {
        if ((element.id === selectedRow || selectedObj?.selectedSegments.some((item: any) => item.id === element.id)) && element.isLocked === false) {
          element.state = 'reviewed';
          rowsToConfirm.push(element);
        }
      });

      if (rowsToConfirm?.length > 0) {
        if (rowsToConfirm?.length > 10) {
          appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
        }

        appDispatch({
          type: "CONFIRM_DATA",
          payload: { rowsToConfirm, handleSelect, selectedObj, doScrollToNextUnTranslated: false },
        });
      } else {
        setNotConfirmed(true);
      }
      // ret = temp;
      setTimeout(() => {
        appDispatch({ type: "RESET_HISTORY" })
      }, 500);
      break;

    default:
      break;
  }
  return ret;
}

export default MenuData;