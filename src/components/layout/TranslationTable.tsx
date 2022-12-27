import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Divider,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tooltip,
  Modal,
  Button,
  TextField
} from "@material-ui/core";

import * as Icons from "src/material-ui";
import { useRenderTags } from "src/helpers";
import { IAppState, ISegment } from "src/interfaces";
import useStyles from "../../pages/home/HomeStyles";
import Menu from "../../components/menu/Menu";
// import { Markup } from "interweave";
import { withStyles, Theme } from '@material-ui/core/styles';
import { useMutation } from '@apollo/client';
import SAVE_SEGMENTS from 'src/helpers/mutations/saveSegmentTranslation';
import Pagination from '@material-ui/lab/Pagination';

// @ts-ignore
import Mark from 'mark.js';

import {
  HandleReplaceWith,
  HandleReplaceAll,
  ClickPropagationFlow,
  RightClickFunction,
  TargetKeyDown,
  MakePropArray,
  GetIcon,
  ReplaceSearch,
} from "src/components/index";
import { useTranslation } from "react-i18next";
import DOMPurify from "dompurify";

interface IProps {
  appState: IAppState;
  appDispatch: Function;
  toggle: any;
  setToggle: Function;
  totalPages: any,
  currentPage: any,
  handlePage: any,
  setTbRowData: any,
}

const TranslationTable = ({ appState, appDispatch, toggle, setToggle, totalPages, currentPage, handlePage, setTbRowData }: IProps) => {
  const classes = useStyles({});
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [propagaionData, setPropagaionData]: any = useState([]);
  const [translationData, setTranslationData]: any = useState([]);
  const [translationDataCount, setTranslationDataCount] = useState(0);
  const [selected, setSelected] = useState<string | number>(0);
  const [previousTarget, setPreviusTarget] = useState("");

  const [sourceText, setSourceText] = React.useState("");
  const [targetText, setTargetText] = React.useState("");
  const [tbComment, setTbComment]: any = useState("");

  const { renderTags } = useRenderTags();
  const [x, setX] = useState<any>(0);
  const [y, setY] = useState<any>(0);
  const [disableReplace, setDisableReplace] = useState(true);
  const [disableReplaceAll, setDisableReplaceAll] = useState(true);
  const [value, setValue] = useState("");
  const [targetValue, setTargetValue] = useState("");
  const [flag, setFlag]: any = useState();
  const [draft, setDraft]: any = useState(false);
  const [isLocked, setIsLocked]: any = useState(false);
  const [data, setData]: any = useState(null);
  const [cursor, setCursor]: any = useState(0);

  const [error, setError]: any = useState('');
  const [markOption, setMarkOption]: any = useState({
    separateWordSearch: false,
    diacritics: true,
    accuracy: "partially",
    debug: false,
    caseSensitive: false,
    'done': function (totalMatches: any) {
      if (totalMatches) {
        setTranslationDataCount(totalMatches);
        console.log(totalMatches, "mactches")
      }
    }
  });

  const [SaveSegments, { loading: loadingSegments }] = useMutation(SAVE_SEGMENTS, {
    errorPolicy: 'all',
    onCompleted: (data: any) => {
      setData(data);
    }, onError: (error: any) => {
      console.log(error);
      //  alert(error);
    }
  });

  const changeTab = (id: any) => {
    let temp =
      setTimeout(() => {
        const input1: any = document.getElementById('qlText');
        if (input1) {
          input1.value = '';
          input1.innerHTML = '';
          setToggle({ textInput: toggle.textInput });
        }
        setToggle({ seg: "query", id: id, textInput: toggle.textInput });
        input1?.focus();
        clearTimeout(temp);
      }, 400);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const LightTooltip = withStyles((theme: Theme) => ({
    tooltip: {
      backgroundColor: theme.palette.common.white,
      color: '#494949',
      border: '1px solid #E0E0E0',
      fontSize: 12,
      margin: '2px 0'
    },
  }))(Tooltip);

  const LightTooltipError = withStyles((theme: Theme) => ({
    tooltip: {
      backgroundColor: theme.palette.common.white,
      color: 'red',
      border: '1px solid #E0E0E0',
      fontSize: 12,
      margin: '2px 0'
    },
  }))(Tooltip);

  const [anchorPoint, setAnchorPoint] = useState({ x: 0, y: 0 });
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);


  const { t } = useTranslation();
  const handleModalClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    setTranslationData(appState.data);
    checkPropagation();
  }, [appState.data]);


  useEffect(() => {
    // console.log("-->", appState.filters);
  }, [appState.filters]);

  useEffect(() => {
    const handleClick = () => {
      setShow(false);
    };

    document.addEventListener("click", handleClick);
    // document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  });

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
  }, [appState.addNewTerm.text, appState.addNewTerm.flag]);


  // const normalizePozition = (mouseX: any, mouseY: any) => {
  //   let scope: any = document.querySelector("#table-id");
  //   let contextMenu: any = document.querySelector("#context-menu");

  //   console.log(" scope: ", scope)
  //   console.log(" contextMenu: ", contextMenu)
  //   let {
  //     left: scopeOffsetX,
  //     top: scopeOffsetY,
  //   } = scope.getBoundingClientRect();

  //   scopeOffsetX = scopeOffsetX < 0 ? 0 : scopeOffsetX;
  //   scopeOffsetY = scopeOffsetY < 0 ? 0 : scopeOffsetY;

  //   const scopeX = mouseX - scopeOffsetX;
  //   const scopeY = mouseY - scopeOffsetY;

  //   const outOfBoundsOnX = scopeX + contextMenu?.clientWidth > scope?.clientWidth;

  //   console.log(" contextMenu clientWidth: ", contextMenu?.clientWidth)
  //   console.log(" contextMenu clientHeight: ", contextMenu?.clientHeight)
  //   console.log("-----------------------------------------------------------------------------------------")
  //   console.log("  scope clientWidth: ", scope?.clientWidth)
  //   console.log("  scope clientHeight: ", scope?.clientHeight)

  //   const outOfBoundsOnY = scopeY + contextMenu?.clientHeight > scope?.clientHeight;
  //   let normalizedX = mouseX;
  //   let normalizedY = mouseY;
  //   console.log(" Casual X: ", mouseX, ", Casual Y: ", mouseY)
  //   console.log(" Formal X: ", normalizedX, ", Formal Y: ", normalizedY)
  //   if (outOfBoundsOnX) {
  //     normalizedX =
  //       scopeOffsetX + scope?.clientWidth - contextMenu?.clientWidth;
  //     alert(" Out of Box normalizedX: " + normalizedX)
  //   }
  //   if (outOfBoundsOnY) {
  //     normalizedY =
  //       scopeOffsetY + scope?.clientHeight - contextMenu?.clientHeight;
  //     alert(" Out of Box normalizedY: " + normalizedY)
  //   }

  //   return { normalizedX, normalizedY };
  // };

  const handleContextMenu = useCallback(
    (event) => {
      event.preventDefault();
      let temp: any = appState.data.filter((item: any) =>
        item.id === appState.selected
      );
      let lock = temp[0]?.isLocked;
      // let cordinates: any = normalizePozition(event.pageX, event.pageY);
      // console.log(" Casual X: ", event.pageX, ", Casual Y: ", event.pageY)
      // console.log(" Formal X: ", cordinates.normalizedX, ", Formal Y: ", cordinates.normalizedY)
      // setAnchorPoint({ x: cordinates.normalizedX, y: cordinates.normalizedY });

      //  console.log(temp[0], "temp 0 000 00 0 0")
      // console.log(window.scrollY, "scroll")
      // if (!window.scrollY) {
      //   setAnchorPoint({ x: event.pageX, y: event.pageY });
      // }
      // else if (window.scrollY && lock) {
      //   setAnchorPoint({ x: event.pageX, y: event.pageY });
      // }
      // else if (window.scrollY && window.scrollY < 400 && !lock) {
      //   setAnchorPoint({ x: event.pageX, y: event.pageY });
      // }
      // else if (window.scrollY && window.scrollY > 400 && !lock) {
      //   setAnchorPoint({ x: event.pageX, y: event.pageY - 350 });
      // }
      setShow(true);
    },
    [setAnchorPoint, appState.selected]
  );

  const onSaveSegments = (row: ISegment, flag: number) => {
    let docContent = document?.getElementById("custom-editor" + row.id)?.innerHTML;

    let abc = docContent?.replace(new RegExp(escapeRegExp('<div>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('</div>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('<br>'), 'g'), '')
      ?.replace(new RegExp(escapeRegExp('</br>'), 'g'), '');
    let target1 = abc;

    // console.log(target1, ' :target sSegmentId:', row?.sSegmentId, ' tl: ',
    //   row?.tl, ' \n state: ', row?.state, ' isLocked: ', row.isLocked, ' tSegmentId: ', row?.tSegmentId, ' \n  tStatusType: ', row.tStatusType, ' tStatusValue: ', row.tStatusValue);
    let data = [
      {
        target: target1,
        tSegmentId: row.tSegmentId !== null ? row.tSegmentId : 0,
        sSegmentId: row.sSegmentId,
        tl: row.tl,
        state: row.state,
        isLocked: row.isLocked,
        tStatusType: row.tStatusType,
        tStatusValue: row.tStatusValue

      }
    ];

    if (target1 !== previousTarget || flag === 1) {
      //  console.log(target1, ' saving ......');

      SaveSegments({
        variables: {
          data: data
        }
      });
    }
  }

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

  const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
    let temp: any = markOption;
    temp.caseSensitive = !temp.caseSensitive;
    setMarkOption(temp);

    // console.log(markOption.separateWordSearch, markOption.accuracy, markOption, "MARK")

    // setCaseSensitive(event.target.checked);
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
    if (e !== "clear") {
      row.state = "draft";
    } else {
      row.state = "";
      setDraft(!draft);
    }
    let rowHTML: any;
    if (e && e !== "clear") {
      if (row.tStatusType === 'TM' || row.tStatusType === 'TB' || row.tStatusType === 'AT') {
        row.tStatusType = 'c' + row.tStatusType;
        setDraft(!draft);
      }
      rowHTML = e.target.innerHTML;
    } else {
      rowHTML = row.target;
    }
    const idArray: any = [];
    propagaionData.forEach((elem: any) => {
      elem.forEach((el: any) => {
        if (el.id !== row.id)
          if (el.source === row.source && el.propagation === true)
            idArray.push(el.id);
      });
    });
    if (idArray.length !== 0)
      propagaionData.forEach((elem: any) => {
        elem.forEach((el: any) => {
          if (el.id === row.id && el.propagation === true) {
            for (let i = 0; i < idArray.length; i++) {
              // if (idArray[i] !== row.id) {
              appState.data.forEach((item: any) => {
                if (item.id === idArray[i]) {
                  let editorHTML = document.getElementById(
                    "custom-editor" + idArray[i]
                  );
                  if (editorHTML) {
                    editorHTML.innerHTML = rowHTML;
                    item.target = rowHTML;
                    console.log("row.id = ", item.id, ", row.target = ", item.target);
                  }
                }
              });
              // }
            }
          }
        });
      });

    if (e) {
      let lastRedoH = appState.redoHistory[appState.redoHistory.length - 1];
      let lastUndoH = appState.undoHistory[appState.undoHistory.length - 1];
      let redoFound = lastRedoH && lastRedoH.history === rowHTML;
      let undoFound = lastUndoH && lastUndoH.history === rowHTML;

      if (!redoFound && !undoFound) {
        appDispatch({
          type: "ADD_HISTORY",
          payload: {
            id: row.id,
            history: rowHTML,
          },
        });
      }

    }
  };

  const menuData = async (exec: string) => {
    let targetDivContent: any = document?.getElementById(
      "custom-editor" + selected
    );
    let selected_data = translationData.filter((element: any) => element.id === selected);
    let para = flag === 't' ? selected_data[0]?.target : selected_data[0]?.source;
    const text: any = window.getSelection()?.toString();
    let onRightClickData = text ? text : para;
    let res: any = await RightClickFunction(
      exec,
      translationData,
      targetDivContent,
      onRightClickData,
      selected,
      flag,
      checkPropagation,
    );
    if (res && res.length > 0) {
      setTranslationData(res);
      let result = res.filter((row: any) => row.id === selected);
      if (result[0] && result[0]?.target) {
        onSaveSegments(result[0], 1);

      }
    }
  };

  const handleFocus = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    handlePropagation();
    appState.selected = row.id;
    setSelected(row.id);
    setIsLocked(row.isLocked);
    let element = document.getElementById("custom-editor" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);
    // element?.addEventListener("paste", function (e: any) {
    //   var text = e.clipboardData.getData("text/plain");
    //   document.execCommand("insertHTML", false, renderTags(text));
    //   e.preventDefault();
    // });
    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    // console.log(isLocked, 'isLockeddddd')
    if (findRow === undefined) {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: e.target.innerHTML,
        },
      });
    }
    setFlag("t");
  };

  const handleFocusSource = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    appState.selected = row.id;
    setFlag("s");
    appState.selected = row.id;
    setSelected(row.id);
    // console.log(row.isLocked, "RoW.islOckedddd")
    setIsLocked(row.isLocked);
    handlePropagation();
    // setOnRightClickData(row.source);
    let element = document.getElementById("source-td" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    if (findRow === undefined) {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: e.target.innerHTML,
        },
      });
    }
  };

  const searchTargetText = (e: any) => {
    if (e.target.value !== "") {

      var context = document.querySelectorAll(".targetText");
      var instance = new Mark(context);
      instance.unmark({
        done: function () {
          instance.mark(e.target.value, markOption);
        }
      })

      setTargetValue(e.target.value);
      let filteredData: any = [];
      // for(let i = 0; i < translationData.length; i++) {
      //     if(translationData[i].target.toLowerCase().includes(e.target.value.toLowerCase())) {
      //         filteredData.push(translationData[i]);
      //     }
      // }
      for (let i = 0; i < translationData.length; i++) {
        let searchVal = e.target.value;
        let searchString = translationData[i].target;
        if (!caseSensitive) {
          searchVal = searchVal?.toLowerCase();
          searchString = searchString?.toLowerCase();
        }
        if (searchVal?.includes(" ")) {
          if (searchString.includes(searchVal)) {
            filteredData.push(translationData[i]);
          }
        } else {
          searchString.split(" ").forEach((element: any) => {
            if (element.includes(searchVal)) {
              filteredData.push(translationData[i]);
            }
          });
        }
      }
      if (!markOption.caseSensitive) {
        setTranslationDataCount(filteredData.length);
      }

      // setTranslationData(filteredData);
    } else {
      setTargetValue(e.target.value);
      setTranslationDataCount(0);
      var contxt = document.querySelectorAll(".targetText");
      var instance1 = new Mark(contxt);
      instance1.unmark(markOption);

      // setTranslationData(appState && appState.data?appState.data:[]);
    }
  };

  const searchSourceText = (e: any) => {
    if (e.target.value !== "") {
      var context = document.querySelectorAll(".sourceText");
      var instance = new Mark(context);
      instance.unmark({
        done: function () {
          instance.mark(e.target.value, markOption);
        }
      })
      setValue(e.target.value);
      let filteredData: any = [];
      for (let i = 0; i < translationData.length; i++) {
        let searchVal = e.target.value;
        let searchString = translationData[i].source;

        if (!caseSensitive) {
          searchVal = searchVal?.toLowerCase();
          searchString = searchString?.toLowerCase();
        }
        if (searchVal?.includes(" ")) {
          if (searchString.includes(searchVal)) {
            filteredData.push(translationData[i]);
          }
        } else {
          searchString.split(" ").forEach((element: any) => {
            if (element.includes(searchVal)) {
              filteredData.push(translationData[i]);
            }
          });
        }
      }
      if (!markOption.caseSensitive) {
        setTranslationDataCount(filteredData.length);
      }
      // setTranslationData(filteredData);
    } else {
      setValue(e.target.value);
      setTranslationDataCount(0);
      var contxt = document.querySelectorAll(".sourceText");
      var instance1 = new Mark(contxt);
      instance1.unmark(markOption);
      // setTranslationData(appState && appState.data?appState.data:[]);
    }
  };

  const checkLanguage = (str: any) => {
    const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
      'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
    const lang = str.split("-");
    if (rightLang.find((item: any) => item === lang[0])) {
      const styl: any = { direction: 'rtl', textAlign: 'right' };
      return styl;
    } else {
      const styl: any = { direction: 'ltr', textAlign: 'left' };
      return styl;
    }
  }
  const [replaceValue, setReplaceValue] = useState("");
  const replaceText = (e: any) => {
    const newValue = e.currentTarget.value;
    setReplaceValue(newValue);
    setDisableReplace(e.target.value === "");
    setDisableReplaceAll(e.target.value === "");
  };

  function escapeRegExp(string: any) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
  }

  function replaceAll(str: any, find: any, replace: any) {
    return str.replace(new RegExp(escapeRegExp(find), "g"), replace);
  }

  const handleReplaceWith = async (e: any) => {
    if (value !== "" || targetValue !== "") {
      let replacedData: any = await HandleReplaceWith({
        targetValue,
        translationData,
        value,
        caseSensitive,
        replaceAll,
        replaceValue,
      });
      if (replacedData && replacedData.length > 0)
        setTranslationData(replacedData);
    }
  };

  const handleReplaceAll = async (e: any) => {
    if (value !== "" || targetValue !== "") {
      let replacedData: any = await HandleReplaceAll({
        targetValue,
        translationData,
        value,
        caseSensitive,
        replaceAll,
        replaceValue,
      });
      if (replacedData && replacedData.length > 0)
        setTranslationData(replacedData);
    }
  };

  const handleClearFilters = (e: any) => {
    setValue("");
    setTargetValue("");
  };

  const handlePropagation = () => {
    appDispatch({
      type: "SELECTED",
      payload: { handleProp: handleInput, handleSav: onSaveSegments },
    });
  };

  const style = (): any => {
    return {
      WebkitUserModify: "read-only",
    };
  };

  useEffect(() => {
    // console.log("-->", appState.filters);

  }, [appState.filters]);

  if (error) {
    console.log('error ==>', error?.message);

    return <div>
      Error {error?.message}
    </div>
  }

  const handleChange = (event: any, textType: any) => {
    if (textType === 's') {
      setSourceText(event.target.value);
    }
    else {
      setTargetText(event.target.value);
    }
  };

  const addRow = () => {
    setTbRowData({
      source: sourceText,
      target: targetText,
      comment: tbComment
    });
    console.log(sourceText, targetText, tbComment, "VALUES")
  }

  const handleDrop = (event: any) => {
    let sel = window.getSelection()?.toString();
    if (sel !== "") {
      event.preventDefault();
    }
  }

  // function getCaretPos(row: any) {
  //   let element: any = document.getElementById("custom-editor" + row.id)
  //   let position = 0;
  //   const isSupported = typeof window.getSelection !== "undefined";
  //   if (isSupported) {
  //     const selection = window.getSelection();
  //     // Check if there is a selection (i.e. cursor in place)
  //     if (selection?.rangeCount !== 0) {
  //       // Store the original range
  //       const range: any = window.getSelection()?.getRangeAt(0);
  //       // Clone the range
  //       const preCaretRange = range?.cloneRange();
  //       // Select all textual contents from the contenteditable element
  //       preCaretRange.selectNodeContents(element);
  //       // And set the range end to the original clicked position
  //       preCaretRange.setEnd(range?.endContainer, range?.endOffset);
  //       // Return the text length from contenteditable start to the range end
  //       position = preCaretRange.toString().length;
  //     }
  //   }
  //   setCursor(position)
  //   console.log("Get Cursor: ", position)
  // }
  // const setCaretPos = (row: any) => {
  //   console.log("Set Cursor: ", cursor)
  //   var tag: any = document.getElementById("custom-editor" + row.id);
  //   // Creates range object
  //   var setpos = document.createRange();
  //   // Creates object for selection
  //   var set = window.getSelection();
  //   // Set start position of range
  //   setpos.setStart(tag?.childNodes[0], cursor);
  //   console.log("No child of offset: ", tag?.childNodes[0])
  //   // Collapse range within its boundary points
  //   // Returns boolean
  //   setpos.collapse(true);
  //   // Remove all ranges set
  //   set?.removeAllRanges();
  //   // Add range with respect to range object.
  //   set?.addRange(setpos);
  //   // Set cursor on focus
  //   tag?.focus();

  // }
  const handleSelection = (row: any) => {
    // alert("handleSelection()")
    let activate: any = [{ name: "BOLD", active: false },
    { name: "ITALIC", active: false },
    { name: "UNDERLINE", active: false },
    { name: "STRIKE_THROUGH", active: false },
    { name: "SUBSCRIPT", active: false },
    { name: "SUPERSCRIPT", active: false },]
    const parents: any = []
    const text: any = document.querySelector('#custom-editor' + row);
    const selection: any = window.getSelection();
    if (selection && selection.anchorNode && selection.focusNode) {
      const selectionStartsAtElement: any = selection.anchorNode.parentNode;
      const selectionEndsAtElement: any = selection.focusNode.parentNode;
      if (selectionStartsAtElement === text && selectionEndsAtElement === text) {
        console.log('no markup elements have been selected');
        return;
      }
      const areElementsSelectedInsideText = text.contains(selectionStartsAtElement) && text.contains(selectionEndsAtElement);
      if (areElementsSelectedInsideText) {
        let parentElementsForSelectionEnd;
        let parentElementsForSelectionStart;
        // get selection end elements
        if (selectionEndsAtElement && selectionEndsAtElement !== text) {
          parentElementsForSelectionEnd = [selectionEndsAtElement];
          let nextParentAtSelectionEnd: any = selectionEndsAtElement?.parentNode;
          while (nextParentAtSelectionEnd !== text) {
            parentElementsForSelectionEnd.push(nextParentAtSelectionEnd);
            nextParentAtSelectionEnd = nextParentAtSelectionEnd?.parentNode;
          }
        }
        // get selection start elements
        if (selectionStartsAtElement && selectionStartsAtElement !== text) {
          parentElementsForSelectionStart = [selectionStartsAtElement];
          let nextParentAtSelectionStart: any = selectionStartsAtElement.parentNode;
          while (nextParentAtSelectionStart !== text) {
            parentElementsForSelectionStart.push(nextParentAtSelectionStart);
            nextParentAtSelectionStart = nextParentAtSelectionStart.parentNode;
          }
        }

        parentElementsForSelectionStart?.forEach((item: any) => {
          let tag = item.localName
          if (!parents.includes(tag.toString())) {
            if (tag === "b") {
              parents.push("BOLD"); activate.forEach((i: any) => { if (i.name === "BOLD") i.active = true });
            } else if (tag === "i") {
              parents.push("ITALIC"); activate.forEach((i: any) => { if (i.name === "ITALIC") i.active = true });
            } else if (tag === "u") {
              parents.push("UNDERLINE"); activate.forEach((i: any) => { if (i.name === "UNDERLINE") i.active = true });
            } else if (tag === "strike") {
              parents.push("STRIKE_THROUGH"); activate.forEach((i: any) => { if (i.name === "STRIKE_THROUGH") i.active = true });
            } else if (tag === "sub") {
              parents.push("SUBSCRIPT"); activate.forEach((i: any) => { if (i.name === "SUBSCRIPT") i.active = true });
            } else if (tag === "sup") {
              parents.push("SUPERSCRIPT"); activate.forEach((i: any) => { if (i.name === "SUPERSCRIPT") i.active = true });
            }
          }
        })
        parentElementsForSelectionEnd?.forEach((item: any) => {
          let tag = item.localName
          if (!parents.includes(tag.toString())) {
            if (tag === "b") {
              parents.push("BOLD"); activate.forEach((i: any) => { if (i.name === "BOLD") i.active = true });
            } else if (tag === "i") {
              parents.push("ITALIC"); activate.forEach((i: any) => { if (i.name === "ITALIC") i.active = true });
            } else if (tag === "u") {
              parents.push("UNDERLINE"); activate.forEach((i: any) => { if (i.name === "UNDERLINE") i.active = true });
            } else if (tag === "strike") {
              parents.push("STRIKE_THROUGH"); activate.forEach((i: any) => { if (i.name === "STRIKE_THROUGH") i.active = true });
            } else if (tag === "sub") {
              parents.push("SUBSCRIPT"); activate.forEach((i: any) => { if (i.name === "SUBSCRIPT") i.active = true });
            } else if (tag === "sup") {
              parents.push("SUPERSCRIPT"); activate.forEach((i: any) => { if (i.name === "SUPERSCRIPT") i.active = true });
            }
          }
        })
        appState.formatter = { format: parents, active: activate };
      }
    }
  };

  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////


  // const normalizePozition = (mouseX: any, mouseY: any) => {
  //   // ? compute what is the mouse position relative to the container element (scope)
  //   const scope: any = document.querySelector("#table-id");
  //   const contextMenu: any = document.getElementById("context-menu");
  //   let {
  //     left: scopeOffsetX,
  //     top: scopeOffsetY,
  //   } = scope.getBoundingClientRect();
  //   scopeOffsetX = scopeOffsetX < 0 ? 0 : scopeOffsetX;
  //   scopeOffsetY = scopeOffsetY < 0 ? 0 : scopeOffsetY;
  //   const scopeX = mouseX - scopeOffsetX;
  //   const scopeY = mouseY - scopeOffsetY;
  //   // ? check if the element will go out of bounds
  //   const outOfBoundsOnX =
  //     scopeX + contextMenu.clientWidth > scope.clientWidth;
  //   const outOfBoundsOnY =
  //     scopeY + contextMenu.clientHeight > scope.clientHeight;
  //   let normalizedX = mouseX;
  //   let normalizedY = mouseY;
  //   // ? normalize on X
  //   if (outOfBoundsOnX) {
  //     normalizedX =
  //       scopeOffsetX + scope.clientWidth - contextMenu.clientWidth;
  //   }
  //   // ? normalize on Y
  //   if (outOfBoundsOnY) {
  //     normalizedY =
  //       scopeOffsetY + scope.clientHeight - contextMenu.clientHeight;
  //   }
  //   return { normalizedX, normalizedY };
  // };
  // const contextMenu: any = document.getElementById("context-menu");
  // const scope: any = document.querySelector("#table-id");
  // scope?.addEventListener("contextmenu", (event: any) => {
  //   console.log("Contextmenu Event Listner")
  //   event.preventDefault();
  //   const { clientX: mouseX, clientY: mouseY } = event;
  //   const { normalizedX, normalizedY } = normalizePozition(mouseX, mouseY);
  //   contextMenu.classList.remove("visible");
  //   contextMenu.style.top = `${normalizedY}px`;
  //   contextMenu.style.left = `${normalizedX}px`;
  //   setTimeout(() => {
  //     contextMenu.classList.add("visible");
  //   });
  // });

  // scope?.addEventListener("click", (e: any) => {
  //   console.log("Click Event Listner")
  //   // ? close the menu if the user clicks outside of it
  //   if (e.target.offsetParent != contextMenu) {
  //     contextMenu.classList.remove("visible");
  //   }
  // });
  return (
    <Box id="table-id"
    >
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
        />
      ) : (
        ""
      )}
      {/* <div id="context-menu">
        <div className="item">Option 1</div>
        <div className="item">Option 2</div>
        <div className="item">Option 3</div>
        <div className="item">Option 4</div>
        <div className="item">Option 5</div>
      </div> */}
      <Paper className={classes.boxWrap} elevation={1}>
        {ReplaceSearch(
          classes,
          value,
          searchSourceText,
          searchTargetText,
          targetValue,
          replaceText,
          disableReplace,
          handleReplaceWith,
          handleCaseCheck,
          disableReplaceAll,
          handleReplaceAll,
          handleClearFilters,
          translationDataCount,
          markOption
        )}

        <Divider />
        <Box p={3}>
          <TableContainer>
            <Table

              className={`${classes.translationTable} custom-table`}
              aria-label="simple table"
            >
              <TableBody
              >
                {translationData &&
                  translationData.map((row: ISegment, ind: any) => (
                    <TableRow
                      key={row.id}
                      className={`${selected === row.id ? "active" : ""}`}
                      id={"row" + row?.id}
                    // onClick={() => appState.selected = row.id}
                    >
                      <TableCell>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="baseline"
                        >
                          <Box textAlign={'center'} width={"28px"}>{row.segmentCount}</Box>

                          {propagaionData &&
                            propagaionData.map(
                              (item1: any, propIndex: number) =>
                                item1.map((item2: any, i: number) => {

                                  // if (item2.id !== row.id) return null;


                                  if (item2.id === row.id) {
                                    if (
                                      propagaionData[propIndex][i][
                                      "propagation"
                                      ] === true ||
                                      propagaionData[propIndex][i][
                                      "propagation"
                                      ] === false
                                    ) {
                                      return (
                                        <Box marginLeft={"4px"} key={i}>
                                          <IconButton
                                            style={{ padding: "8px" }}
                                            onClick={(e) =>
                                              ClickPropagationFlow(
                                                e,
                                                item2.id,
                                                propagaionData,
                                                setPropagaionData
                                              )
                                            }
                                          >
                                            <Icons.LinkOutlinedIcon
                                              color={
                                                propagaionData[propIndex][i][
                                                  "propagation"
                                                ]
                                                  ? "primary"
                                                  : "disabled"
                                              }
                                              className="font_14"
                                            />
                                          </IconButton>
                                        </Box>
                                      );
                                    } else {
                                      return <></>
                                    }
                                  }
                                  else {
                                    return <></>
                                  }
                                })
                            )}
                        </Box>
                      </TableCell>

                      <TableCell
                        className="sourceText"
                        id={"source-td" + row.id}
                        contentEditable
                        suppressContentEditableWarning={true}
                        onFocus={(e: any) => handleFocusSource(e, row)}
                        onDrop={(e) => e.preventDefault()}
                        onKeyDown={(e) =>
                          TargetKeyDown(e, appDispatch, appState, flag, menuData)
                        }
                        onInput={(e: any) => handleInput(e, row)}
                        onClick={() => { appState.selected = row.id; handlePropagation() }}
                      >
                        <div
                          style={style()}
                          dangerouslySetInnerHTML={{
                            __html: renderTags(row.source),
                          }}
                        />
                        <a href="/#" onClick={() => { if (!row.isLocked) appDispatch({ type: 'COPY', payload: appState }); }}>
                          <Icons.LogoutIcon
                            className={`${classes.sourceIcon} custom_icon`}
                          />
                        </a>
                      </TableCell>

                      <TableCell>
                        <Box>
                          <Box style={{ float: "left" }}>
                            {row.isLocked === true
                              ? GetIcon(classes, "lock", "")
                              :
                              GetIcon(classes, row.state, row?.tStatusValue)}
                          </Box>
                          <Box style={{ float: "right" }}>

                            {(row.tStatusType === 'AT' || row.tStatusType === 'cAT') ?
                              <LightTooltip placement="bottom" title={row?.tStatusValue && JSON.parse(row?.tStatusValue)?.from}>
                                <div>
                                  {GetIcon(classes, row?.tStatusType, row?.tStatusValue)}
                                </div>
                              </LightTooltip>
                              :
                              <LightTooltip placement="bottom" title={row?.tStatusValue && JSON.parse(row?.tStatusValue)?.from}>
                                <div>
                                  {GetIcon(classes, row?.tStatusType, row?.tStatusValue)}
                                </div>
                              </LightTooltip>
                            }
                          </Box>
                        </Box>
                      </TableCell>

                      <TableCell
                        style={checkLanguage(row.tl)}
                        className="targetText"
                        id={"custom-editor" + row.id}
                        suppressContentEditableWarning={true}
                        contentEditable
                        onSelect={() => handleSelection(row.id)}
                        onFocus={(e: any) => { handleFocus(e, row); setPreviusTarget(row.target) }}
                        onDrop={(e) => handleDrop(e)}
                        onKeyDown={(e: any) => { handleSelection(row.id); TargetKeyDown(e, appDispatch, appState, flag, menuData); }}
                        onClick={() => { appState.selected = row.id; handlePropagation(); setPreviusTarget(row.target) }}
                        // onMouseEnter={() => { setCaretPos(row); }}
                        // onKeyUp={(e: any) => { e?.preventDefault(); console.log('Caret at: ', e.target.selectionStart); }}
                        onBlur={(e) => {
                          // getCaretPos(row);
                          // setCaretPos(row);
                          e?.preventDefault();
                          onSaveSegments(translationData[ind], 0);
                        }}
                        onInput={(e: any) => {
                          if (row.state !== "draft") {
                            checkDraft(row);
                          }
                          handleInput(e, row)
                        }}
                      >
                        {row.isLocked ?
                          <div
                            className={'disableInput'}
                            dangerouslySetInnerHTML={{
                              __html: renderTags(row.target),
                            }}
                          /> :
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderTags(row.target),
                            }}
                          />
                        }
                      </TableCell>

                      <TableCell>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="center"
                          className={classes.qaIcons}
                        >
                          <LightTooltip placement="bottom-end" title={t('translationTable.askQuestion') as any} interactive>
                            <Icons.HelpOutlineRoundedIcon onClick={() => changeTab(row.id)} />
                          </LightTooltip>
                          <LightTooltipError placement="top-start" title={t('translationTable.mismatchPunctuation') as any}>
                            <Icons.WarningIcon color="primary" />
                          </LightTooltipError>
                        </Box>
                      </TableCell>
                    </TableRow >
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <div className={classes.root}>
            {(totalPages && totalPages > 1) ? <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePage}
              shape="rounded" /> : <></>}
          </div>

        </Box>
      </Paper >

      <Modal
        open={open}
        onClose={handleModalClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
        className="MuiModal-root"
      >
        <Box className={classes.modalStyles}>
          <Box className={classes.modalTitle} key={0}>
            {t('menu.addNewTerm')}
          </Box>

          <Box className={classes.modalBody} key={1}>
            <Box
              className={classes.tbFields}
              display="flex"
              justifyContent="space-between"
              position="relative"
              mb={1}
            >
              <Box
                width="100%"
                display="flex"
                justifyContent="space-between"
              >
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder={t('segmentDataBox.sourceTerm') as any}
                  value={sourceText}
                  onChange={(e) => handleChange(e, "s")}
                />
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder={t('segmentDataBox.targetTerm') as any}
                  value={targetText}
                  onChange={(e) => handleChange(e, "t")}
                />
              </Box>
            </Box>

            <Box
              className={classes.tbFields}
              display="flex"
              position="relative"
              mb={2}
            >
              <Box
                width="100%"
                display="flex"
                justifyContent="space-between"
              >
                <TextField
                  variant="outlined"
                  size="small"
                  placeholder={t('segmentDataBox.comment') as any}
                  value={tbComment}
                  onChange={(e) => setTbComment(e.target.value)}
                  style={{ width: "100%" }}
                />
              </Box>
            </Box>
          </Box>

          <Box className={classes.modalFooter} key={2}>
            <Button
              size="small"
              variant="contained"
              color="primary"
              onClick={() => { addRow(); handleModalClose(); }}
              disableElevation
            >
              {t('segmentDataBox.add')}
            </Button>
          </Box>

        </Box>
      </Modal>

    </Box >
  );
};

export default React.memo(TranslationTable);