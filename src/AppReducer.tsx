import { IAppState, IHistory, ISegment } from "./interfaces/types/SegmentType";
import { renderTags } from "./helpers";
import { MakePropArray } from "./components";
import { useSelectedObj } from "./routes/custom-hooks/SelectedObjContext";
// import $ from 'jquery';

interface IAction {
  type: string;
  payload: any;
  pagination?: any;
  searchCounts?: any;
  segments?: any;
  rowsPerPage?: any;
  isFromReplace?: boolean;
  replacedData?: any;
}

export const initialState: IAppState = {
  undoHistory: [],
  redoHistory: [],
  data: [],
  pagination: {},
  segments: [],
  segmentId: [],
  showCode: false,
  showWhiteSpace: false,
  filters: [],
  // selected: 0,
  // selectedKey: 0,
  formatter: { format: [], active: [] },
  concordSearch: { expanded: false, flag: "s", text: "" },
  addNewTerm: { expanded: false, flag: "", text: "" },
  user_type: { translate: false },
  // selectedRow: {},
  searchFilters: {},
  selectedService: {},
  selectedLanguage: {},
  selectedFile: {},
  searchCounts: {},
  hitSearchFilters: 0,
  hitCopyAllPages: 0,
  hitPreTranslationAllPages: 0,
  autoPopulateIntegerVal: false,
  hitMachineTranslationAllPages: 0,
  hitTrackChanges: 0,
  translationDataLoading: true,
  expandReplace: false,
  expandSearch: false,
  segmentFilters: {},
  currentUser: {},
  projectSettings: [],
  isConfirmed: 0,
  ignoreScroll: 0,
  isActionStateChanged: 0,
  qaReport: [],
  // selectedSegments: [],
  acceptRejectCurrentPage: 0,
  hitHistory: false,
  hitClearAllSegments: 0,
  hitConfirmAllSegments: 0,
  updatedSegment: {},
  mtpeService: 0,
  fontSize: "",
  hideDeletedContent: false,
};

let focus: any;

let handlePropagation: Function;
let saveSegment: Function;
let menuData: Function;
let isTrackChanges: any;
let currentPage: any;
const pattern = /{\d+:}|{:\d+}|{:\d+:}/g; // Tags pattern

const setDefaultSelection = (state: IAppState, action: IAction) => {
  handlePropagation = action?.payload.handleProp;
  saveSegment = action?.payload.handleSav;
  currentPage = action?.payload.currentPage;
  menuData = action.payload.menuData;
  isTrackChanges = action?.payload.isTrackChanges;

  return { ...state };
};

const setSelected = (state: IAppState, action: IAction) => {
  handlePropagation = action?.payload.handleProp;
  saveSegment = action?.payload.handleSav;
  focus = action?.payload.focus;
  currentPage = action?.payload.currentPage;
  menuData = action.payload.menuData;
  isTrackChanges = action?.payload.isTrackChanges;

  return { ...state };
};

const markXMLTags = (source: any) => {
  // Step 1: Remove wrongly wrapped tags
  source = source.replace(
    /<span[^>]*color:#f77d3d[^>]*>(.*?)<\/span>/g,
    (_: any, inner: string) => {
      const isValidTag = /^&lt;.*?&gt;$/.test(inner);
      return isValidTag ? `<span style="color:#f77d3d">${inner}</span>` : inner;
    }
  );

  // Step 2: Wrap all valid unwrapped &lt;...&gt; tags (non-greedy)
  return source.replace(/(&lt;.*?&gt;)/g, (match: string) => {
    const alreadyWrapped = new RegExp(`<span[^>]*color:#f77d3d[^>]*>${match}<\/span>`);
    return alreadyWrapped.test(source) ? match : `<span style="color:#f77d3d">${match}</span>`;
  });
};


const setSelectedService = (state: IAppState, action: IAction) => {

  state.selectedService = action?.payload;

  return { ...state };
};

const setQAReport = (state: IAppState, action: IAction) => {

  state.qaReport = action?.payload;

  return { ...state };
};

const setTranslationDataLoading = (state: IAppState, action: IAction) => {

  state.translationDataLoading = action?.payload;

  return { ...state };
};

const setExpandReplace = (state: IAppState, action: IAction) => {
  state.expandReplace = action?.payload;
  return { ...state };
};

const setExpandSearch = (state: IAppState, action: IAction) => {
  if (!action.payload) {
    state.expandReplace = action?.payload;
  }
  state.expandSearch = action?.payload;
  return { ...state };
};

const setActionStateChanged = (state: IAppState, action: IAction) => {
  state.isActionStateChanged = action?.payload;
  return { ...state };
};

const setSegmentFilters = (state: IAppState, action: IAction) => {

  state.segmentFilters = action?.payload;

  return { ...state };
};

const setCurrentUser = (state: IAppState, action: IAction) => {

  state.currentUser = action?.payload;

  return { ...state };
};

const setProjectSettings = (state: IAppState, action: IAction) => {

  state.projectSettings = action?.payload;

  return { ...state };
};

const updateTranslationDataTags = (state: IAppState, action: IAction) => {

  let selectedRow = action?.payload.segment;
  let updatedTranslation = action?.payload.updatedTranslation;
  let id = selectedRow.id;
  const rowDoc = document.getElementById('custom-editor' + id)

  state.data.map((row: ISegment) => {

    if (row.id === id) {
      if (rowDoc) {
        // row.target = rowDoc.innerHTML;
        rowDoc.innerHTML = updatedTranslation
        row.target = updatedTranslation;
      }
      row.tStatusType = selectedRow?.tStatusType;
      row.tStatusValue = selectedRow?.tStatusValue;
    }
  });

  state.ignoreScroll = 1;
  return { ...state };
};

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

const delCEFalse = (target: string, rowId: number) => {
  let updatedHTML = unwrapSpans(target);
  updatedHTML = target.replace(
    /<del(?![^>]*contenteditable)[^>]*?>/g,
    (match) => {
      return match.replace('<del', '<del contenteditable="false"');
    }
  );
  return updatedHTML;
};


const updateTranslationData = (state: IAppState, action: IAction) => {

  let updatedTranslation = action?.payload.target;
  let isStateUpdated = action?.payload.isStateUpdated;
  let id = action?.payload.id;
  let cutFromShortcut = action?.payload.cutFromShortcut;

  // let updatedData: any = [];
  const rowDoc = document.getElementById('custom-editor' + id)
  state.data.map((row: ISegment) => {

    if (row.id === id) {
      if (rowDoc) {
        row.target = rowDoc.innerHTML;
      } else {
        row.target = updatedTranslation;
      }
      row.tStatusType = action?.payload?.tStatusType;
      row.tStatusValue = action?.payload?.tStatusValue;

      if (isStateUpdated) {
        row.state = "draft";

        if (cutFromShortcut && rowDoc) {
          const updatedHTML = delCEFalse(rowDoc.innerHTML, row.id); // set content editable false for all <del> tags
          rowDoc.innerHTML = updatedHTML;
          row.target = updatedHTML;
        }

        saveSegment(row, 1);
      }

    }
    // updatedData.push(row);
  });

  state.ignoreScroll = 1;
  // state.data = updatedData;

  return { ...state };

  // const updatedData: any = state.data.map((row: ISegment) => {
  //   if (row.id === id) {
  //     return {
  //       ...row, // Create a new row object to avoid mutation
  //       target: rowDoc ? rowDoc.innerHTML : updatedTranslation,
  //       tStatusType: action?.payload?.tStatusType,
  //       tStatusValue: action?.payload?.tStatusValue
  //     };
  //   }
  //   return row; // Return unchanged rows as-is
  // });

  // // Return the new state with updated data
  // return {
  //   ...state,
  //   ignoreScroll: 1,
  //   data: updatedData, // Update the 'data' with the new array
  //   // Keep this part unchanged if necessary
  // };
};
const updateLockStatus = (state: IAppState, action: IAction) => {

  let rowsToLock = action?.payload.rowsToLock;
  let isLocked = action?.payload.isLocked;

  state.data.map((row: ISegment) => {

    if (rowsToLock.includes(row.id)) {
      row.isLocked = isLocked;
    }
  });

  // state.data = updatedData;

  return { ...state };
};

const updateSegmentState = (state: IAppState, action: IAction) => {

  let rowsToUpdate = action?.payload.rowsToUpdate;
  let status = action?.payload.state;
  state.data.map((row: ISegment) => {
    if (rowsToUpdate.includes(row.id)) {
      row.state = status;
    }
  });

  return { ...state };
};

const setFilters = (state: IAppState, action: IAction) => {

  state.searchFilters = action?.payload;

  return { ...state };
};

const setQueryExecutionFilters = (state: IAppState, action: IAction) => {

  state.searchFilters.queryExecute = action?.payload;

  return { ...state };
};

const setSelectedLanguage = (state: IAppState, action: IAction) => {

  state.selectedLanguage = action?.payload;

  return { ...state };
};

const setSelectedFile = (state: IAppState, action: IAction) => {

  state.selectedFile = action?.payload;

  return { ...state };
};

const setHitSearchFilters = (state: IAppState, action: IAction) => {

  state.hitSearchFilters = action?.payload;

  return { ...state };
};

const checkPropagation = (state: IAppState) => {
  let temp2: any = [];
  for (let index = 0; index < state?.data.length; index++) {
    const element = state.data[index];
    let propFlag = 0;
    state.data.forEach((element2: any) => {
      if (element.source === element2.source) propFlag++;
    });
    if (propFlag > 1) {
      temp2.push({ propagation: true, id: element.id, source: element.source });
    }
  }
  let res = MakePropArray(temp2);
  return res;
};

const undoRedoPropagtion = (state: IAppState, rowToSave: any) => {

  const propagaionData: any = checkPropagation(state);
  const idArray: any = [];
  const row = rowToSave;

  const seg: any = document.getElementById("custom-editor" + row.id);

  let rowHTML: any = "";
  if (seg) {
    rowHTML = seg.innerHTML;
  } else {
    rowHTML = state.data.find((item: any) => item.id === row.id)?.target;
  }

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
            state.data.forEach((item: any) => {
              if (item.id === idArray[i] && !item.isLocked) {
                let editorHTML = document.getElementById(
                  "custom-editor" + idArray[i]
                );
                if (row.isPropagationOn == 1 && item.isPropagationOn == 1) {
                  if (editorHTML) {
                    editorHTML.innerHTML = rowHTML;
                  }
                  item.target = rowHTML;
                  item.state = row.state;
                  item.tStatusType = row.tStatusType;
                  item.tStatusValue = row.tStatusValue;
                }
              }
            });
            // }
          }
        }
      });
    });
}

const appendTargetChild = (t: any, id: string | number, state: any) => {
  let editor = document.getElementById("custom-editor" + id);
  if (editor) {
    editor.innerHTML = renderTags(t.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue), true);
    // editor.innerHTML = "";
    // editor.appendChild(t);
  }
};

const setHisotry = (state: IAppState, action: IAction) => {
  let undoHistory = state.undoHistory;
  let rowId = action.payload;
  if (undoHistory.length > 0 && undoHistory[undoHistory.length - 1].id === rowId
    && undoHistory.filter((item: any) => item.id === rowId).length >= 1) {
    undoHistory.pop();
  }
  state.undoHistory = undoHistory;
  return state;
};

const addHisotry = (state: IAppState, action: IAction) => {

  focus = action.payload.id;
  let maxLimit = state.redoHistory.length + state.undoHistory.length;
  if (maxLimit > 30) {
    state.undoHistory.shift();
  }
  let historyPayload = action.payload;

  let selectedHistory = state.undoHistory.filter((it: any) => it.id == focus);

  if (selectedHistory.length == 0 && (historyPayload.history == '<div></div>' || historyPayload.history == '<span></span>')) {
    historyPayload.history = " ";
  }
  else if (selectedHistory.length > 0 && selectedHistory[selectedHistory.length - 1].history == historyPayload.history) {
    return state;
  }

  // if (historyPayload.isCopy === 1 && selectedHistory.length == 0 && (historyPayload.history != " " && historyPayload.history != "") && selectedHistory.filter((it) => it.history == " ").length == 0) {
  //   state.undoHistory = [...state.undoHistory, {
  //     id: historyPayload.id,
  //     history: " ",
  //     state: "",
  //     tStatusType: "",
  //     tStatusValue: "",
  //   }];
  // }

  // if (historyPayload.isCopy === 2 && selectedHistory.length == 1 && (historyPayload.history != " " && historyPayload.history != "") && selectedHistory.filter((it) => it.history == " ").length == 1) {
  //   state.undoHistory = [...state.undoHistory, {
  //     id: historyPayload.id,
  //     history: " ",
  //     state: "",
  //     tStatusType: "",
  //     tStatusValue: "",
  //   }];
  // }

  if (historyPayload.isRemovePrev == 1) {
    state.undoHistory.pop();
    state.undoHistory.pop();
  }

  if (historyPayload.isClear === 1 && (historyPayload.history !== " " && historyPayload.history !== "")) {
    state.undoHistory = [...state.undoHistory, {
      id: historyPayload.id,
      history: historyPayload.history,
      state: historyPayload.state,
      tStatusType: historyPayload.tStatusType,
      tStatusValue: historyPayload.tStatusValue,
    }];
    if (historyPayload.rightClick === 1) {
      state.undoHistory = [...state.undoHistory, {
        id: historyPayload.id,
        history: " ",
        state: "",
        tStatusType: "",
        tStatusValue: "",
      }];
    }
    return { ...state };
  }

  if (historyPayload.isCut === 1 && (historyPayload.history !== " " && historyPayload.history !== "")) {
    // Add both the original and cleared (cut) state for undo/redo
    state.undoHistory = [...state.undoHistory, {
      id: historyPayload.id,
      history: historyPayload.history,
      state: historyPayload.state,
      tStatusType: historyPayload.tStatusType,
      tStatusValue: historyPayload.tStatusValue,
    }];
    // state.undoHistory = [...state.undoHistory, {
    //   id: historyPayload.id,
    //   history: " ",  // Empty state after cut
    //   state: "",
    //   tStatusType: "",
    //   tStatusValue: "",
    // }];
    return { ...state };
  }

  if (historyPayload.isMT === 1) {
    state.undoHistory = [...state.undoHistory, {
      id: historyPayload.id,
      history: " ",
      state: "",
      tStatusType: "",
      tStatusValue: "",
    }];

    return { ...state };
  }

  if (historyPayload.history == "") {
    historyPayload = {
      id: historyPayload.id,
      history: " ",
      state: historyPayload.state,
      tStatusType: historyPayload.tStatusType,
      tStatusValue: historyPayload.tStatusValue,
    };
  }

  state.undoHistory = [...state.undoHistory, historyPayload];
  return { ...state };
};

const undo = (state: IAppState, action: IAction) => {
  let undoHistory: IHistory[] = [...state.undoHistory];
  let redoHistory: IHistory[] = [...state.redoHistory];

  const handleSelect = action.payload.handleSelect;

  if (undoHistory.length === 0) {
    return state; // Prevents modifying state if there's nothing to undo
  }

  if (undoHistory.length > 0) {
    let lastUndoN: any, lastUndo: any = undoHistory.pop();
    lastUndoN = lastUndo;

    if (!lastUndoN) return state; // Ensure lastUndoN is not undefined

    const row: any = document.getElementById("custom-editor" + lastUndo.id);

    let rowHtml: any = state.data.find((item: any) => item.id === lastUndo.id)?.target;

    if (row) {
      // Find all img tags and replace them with their alt values using regEx
      rowHtml = row.innerHTML.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue);
    } else {
      rowHtml = rowHtml?.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue);
    }

    if (row && lastUndo.history == rowHtml) {
      lastUndoN = undoHistory.pop();
      if (!lastUndoN) return state; // Avoid modifying state if there's no valid undo action

    }

    redoHistory.push({
      id: lastUndo.id,
      history: rowHtml,
      state: state.data.find((row: any) => row.id === lastUndo.id)?.state || "",
      tStatusType: state.data.find((row: any) => row.id === lastUndo.id)?.tStatusType || "",
      tStatusValue: state.data.find((row: any) => row.id === lastUndo.id)?.tStatusValue || "",

    });

    if (lastUndoN?.history) {
      appendTargetChild(lastUndoN.history, lastUndoN.id, state);
    }
    let latestData: any = [];
    state.data.forEach((item: any) => {
      if (item?.id === lastUndoN?.id) {
        item.state = lastUndoN.state;
        item.tStatusType = lastUndoN.tStatusType;
        item.tStatusValue = lastUndoN.tStatusValue;
        item.isConfirmed = false;
        item.target = lastUndoN.history;
      }
      latestData.push({ ...item }); // Spread to avoid mutating original segment object
    });
    state.data = latestData;

    const rowToSave: any = state.data.find((row: any) => row?.id === lastUndoN?.id);
    // undoRedoPropagtion(state, rowToSave)
    saveSegment(rowToSave, 1);

    const selectedKey: any = state.data.find(item => item.id === lastUndoN.id);

    handleSelect({ id: lastUndoN.id, key: selectedKey?.key, data: state.data, segmentFilters: state.segmentFilters });

    setTimeout(() => {
      const restoredRow = document.getElementById("custom-editor" + lastUndoN.id);

      if (restoredRow) {
        restoredRow.focus(); // Ensure focus

        // Move cursor to the end of contentEditable div
        const range = document.createRange();
        range.selectNodeContents(restoredRow);
        range.collapse(false); // Collapse at end

        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }, 10); // Small delay to allow UI updates

  }

  state.ignoreScroll = 1;

  return {
    ...state,
    undoHistory,
    redoHistory,
  };
};

const redo = (state: IAppState, action: IAction) => {
  let undoHistory: IHistory[] = [...state.undoHistory];
  let redoHistory: IHistory[] = [...state.redoHistory];

  const selectedObj = action.payload.selectedObj;
  const handleSelect = action.payload.handleSelect;

  if (redoHistory.length === 0) {
    return state; // Prevents modifying state if there's nothing to redo
  }

  if (redoHistory.length > 0) {
    let lastRedoN: any, lastRedo: any = redoHistory.pop();
    lastRedoN = lastRedo;

    if (!lastRedo) return state; // Ensure there's something to redo

    const row: any = document.getElementById("custom-editor" + lastRedo.id);
    let rowHtml: any = state.data.find((item: any) => item.id === lastRedo.id)?.target;
    if (row) {
      rowHtml = row.innerHTML.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue);
    } else {
      rowHtml = rowHtml?.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue);

    }

    if (row && lastRedoN.history == rowHtml) {
      lastRedoN = redoHistory.pop();
      if (!lastRedoN) return state; // Avoid modifying state if there's no valid redo action
    }

    undoHistory.push({
      id: lastRedo.id,
      history: rowHtml,
      state: selectedObj?.selectedRow?.state,
      tStatusType: selectedObj?.selectedRow?.tStatusType,
      tStatusValue: selectedObj?.selectedRow?.tStatusValue,
    });
    if (lastRedoN?.history) {
      appendTargetChild(lastRedoN.history, lastRedoN.id, state);
    }
    let latestData: any = [];
    state.data.forEach((item: any) => {
      if (item?.id === lastRedoN?.id) {
        item.state = lastRedoN.state;
        item.tStatusType = lastRedoN.tStatusType;
        item.tStatusValue = lastRedoN.tStatusValue;
        item.isConfirmed = lastRedoN.state === "translated" || lastRedoN.state === "reviewed" ? true : false;
        item.target = lastRedoN.history;
      }
      latestData.push({ ...item }); // Spread to avoid mutating original segment object
    });
    state.data = latestData;

    const rowToSave = state.data.find((row: any) => row?.id === lastRedoN?.id);
    // handlePropagation("", rowToSave);
    // undoRedoPropagtion(state, rowToSave)

    saveSegment(rowToSave, 1);

    const selectedKey: any = state.data.find(item => item.id === lastRedoN.id);

    handleSelect({ id: lastRedoN.id, key: selectedKey?.key, data: state.data, segmentFilters: state.segmentFilters });

    setTimeout(() => {
      const restoredRow = document.getElementById("custom-editor" + lastRedoN.id);

      if (restoredRow) {
        restoredRow.focus(); // Ensure focus

        // Move cursor to the end of contentEditable div
        const range = document.createRange();
        range.selectNodeContents(restoredRow);
        range.collapse(false); // Collapse at end

        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }, 10); // Small delay to allow UI updates
  }

  return {
    ...state,
    undoHistory,
    redoHistory,
  };
};

const setFontSize = (state: IAppState, { size, panelSize }: any) => {
  if (size || panelSize) {
    state.data.forEach((row: ISegment) => {
      let editor = document.getElementById("custom-editor" + row.id)?.style;
      let sourceTd = document.getElementById("source-td" + row.id)?.style;

      let tabHeadings: any = document.getElementsByClassName("panelFont");

      if (tabHeadings) {
        for (let i = 0; i < tabHeadings.length; i++) {
          let tabHeading = tabHeadings[i] as HTMLElement;
          tabHeading.style.fontSize = panelSize + "px";
        }
      }

      if (editor && sourceTd) {
        editor.fontSize = size + "px";
        sourceTd.fontSize = size + "px";
      }
      state.fontSize = size + "px"
    });
  }
  return { ...state };
};

const showCode = (state: IAppState, action: IAction) => {
  let showCode = true;
  let flag = action.payload;
  if (!flag) {
    showCode = !state.showCode
  }

  if (showCode || flag) {
    state.data.forEach((row: ISegment) => {
      let editor: any = document.getElementById("custom-editor" + row.id);
      let imgTag = [...editor?.querySelectorAll("img")];
      let insTag = [...editor?.querySelectorAll("ins")];
      let delTag = [...editor?.querySelectorAll("del")];
      imgTag.forEach((element) => {
        element.outerHTML = element.getAttribute("alt");
      });
      insTag.forEach((element) => {
        element.outerHTML = `[ins:]${element.innerHTML}[:ins]`;
      });
      delTag.forEach((element) => {
        element.outerHTML = `[del:]${element.innerHTML}[:del]`;
      });
    });
  }
  else {
    state.data.forEach((row: ISegment) => {
      let editorHTML = document.getElementById("custom-editor" + row.id);
      if (editorHTML) {
        editorHTML.innerHTML = renderTags(editorHTML.innerHTML, true);
      }
    });
  }

  return {
    ...state,
    undoHistory: [],
    redoHistory: [],
    showCode: showCode,
  };
};

const setFocus = (segment: any) => {
  setTimeout(() => {
    const range = document.createRange();
    const selection: any = window.getSelection();
    range.selectNodeContents(segment);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }, 0);
}

const removeTrackChanges = (element: any): string => {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = typeof element === "string" ? element : element.innerHTML;

  // Remove all <del> and <ins> elements along with their content
  ['del', 'ins'].forEach(tag => {
    const elements = tempDiv.querySelectorAll(tag);
    elements.forEach(el => el.remove());
  });

  return tempDiv.innerHTML.trim() === "" ? "" : `<del contenteditable=false>${removeSpanTags(tempDiv.innerHTML)}</del>`;
};


const copySourceToTarget = (state: IAppState, action: IAction) => {
  const data = action.payload?.data;
  const selectedObj = action.payload?.selectedObj;
  let editorHTML: any;
  let rowsToSave: any = [];
  focus = selectedObj?.selected;
  const latestData: any = [];

  if (data) {
    data.forEach((row: ISegment) => {

      if ((row.id === focus || selectedObj?.selectedSegments.some((item: any) => item.id === row.id)) && row.isLocked === false) {
        editorHTML = document.getElementById("custom-editor" + row.id);
        if (editorHTML) {
          editorHTML.innerHTML = editorHTML.innerHTML.replace(/<br>/g, ''); // Remove <br> tags

          const updatedHtml = removeTrackChanges(editorHTML.innerHTML);

          if (isTrackChanges) {
            editorHTML.innerHTML = updatedHtml + `<ins>${renderTags(markXMLTags(row.source), true)}</ins>`;
            row.target = updatedHtml + `<ins>${renderTags(row.source, true)}</ins>`;
          } else {
            editorHTML.innerHTML = renderTags(markXMLTags(row.source), true)
            row.target = renderTags(row.source, true)
          }

        } else {
          row.target = isTrackChanges ? removeTrackChanges(row.target) + `<ins>${renderTags(row.source, true)}</ins>` : renderTags(row.source, true)
        }

        //   editorHTML = document.getElementById("custom-editor" + row.id);
        //   if (editorHTML) {
        //     editorHTML.innerHTML = editorHTML.innerHTML.replace(/<br>/g, ''); // Remove <br> tags
        //     editorHTML.innerHTML = isTrackChanges ? "<ins>" + renderTags(row.source) + "</ins>" : renderTags(row.source);
        //   }
        // row.target = isTrackChanges ? "<ins>" + row.source + "</ins>" : row.source;

        if (row.tStatusType === "MT") {
          row.tStatusType = "cMT";
        } else if (row.tStatusType === "TM") {
          row.tStatusType = "cTM";
        } else {
          row.tStatusType = "";
          row.tStatusValue = "";
        }
        row.isConfirmed = false;
        rowsToSave.push(row);
        handlePropagation("", row);
      }
      latestData.push(row);
    });
    saveSegment(rowsToSave, 1);
  }
  if (editorHTML) {
    setFocus(editorHTML);
  }

  return { ...state, data: latestData };
};

const handleIsPropagation = (state: IAppState, action: IAction) => {
  const data = action.payload?.data;
  const isPropagationOn = action.payload?.isPropagationOn;
  if (data)
    data.forEach((row: ISegment) => {
      if (row.id === focus) {

        row.isPropagationOn = isPropagationOn;
        handlePropagation("", row);

      }
    });

  // setFocus(editorHTML);
  return { ...state };
};

const copyTranslationDataToData = (state: IAppState, action: IAction) => {
  const data = action.payload?.data;
  if (data) {
    state.data = data;
  }

  return { ...state };
};

const copyAllPagesSourceToTarget = (state: IAppState, action: IAction) => {
  state.hitCopyAllPages = action.payload;
  return { ...state };
};

const copyAllSourceToTarget = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  data.forEach((row: any) => {

    if (row.isLocked === false) {
      let editorHTML = document.getElementById("custom-editor" + row.id);

      if (editorHTML) {
        editorHTML.innerHTML = renderTags(row.source, true);
        row.tStatusType = "";
        row.tStatusValue = "";
        row.target = row.source;
        row.state = "draft";
        row.isConfirmed = false;
      }
    }
  });

  {/* To toggle copy current page call */ }
  state.hitCopyAllPages = state.hitCopyAllPages === 1 ? 2 : 1;
  {/* To add Loader on SaveSegment */ }

  return { ...state };
};

const editorMachineTranslation = (state: IAppState, action: IAction) => {
  menuData("machineTranslation" + action.payload);
  return { ...state }
}

const preTranslationAllPagesSourceToTarget = (state: IAppState, action: IAction) => {
  const { autoPopulateInteger, copyVal } = action.payload;
  state.hitPreTranslationAllPages = copyVal;
  state.autoPopulateIntegerVal = autoPopulateInteger;
  return { ...state };
};

const applyMachineTranslationOnAllPages = (state: IAppState, action: IAction) => {
  state.hitMachineTranslationAllPages = action.payload;
  return { ...state };
};

const clearTranslation = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  const selectedObj = action.payload.selectedObj;
  let doc: any;
  let rowsToSave: any = [];
  let updatedHistory: any = []; // Store history for all cleared segments


  data.forEach(async (row: ISegment) => {
    if ((row.id === focus || selectedObj?.selectedSegments.some((item: any) => item.id === row.id)) && row.isLocked === false) {
      doc = document.getElementById("custom-editor" + row.id);


      row.previousTStatusType = row.tStatusType;  // Store previous tStatusType
      row.previousTStatusValue = row.tStatusValue;
      row.previousState = row.state;  // Store previous state

      if (doc) {


        if (isTrackChanges) {
          {/* To remove span tags to get focus after del tag */ }
          doc.innerHTML = doc.innerHTML?.replace(new RegExp(escapeRegExp('<span>'), 'g'), '')
            ?.replace(new RegExp(escapeRegExp('</span>'), 'g'), '')

          doc.innerHTML = doc.innerHTML.replace(/<ins\b[^<]*(?:(?!<\/ins>)<[^<]*)*<\/ins>/gi, "");
          doc.innerHTML = "<del contenteditable=false>" + removeSpanTags(doc.innerHTML) + "</del>";
          row.target = "<del contenteditable=false>" + doc.innerHTML + "</del>";

          setTimeout(() => {
            const delTagsWithImg = doc.querySelectorAll('del img');
            delTagsWithImg.forEach((img: any) => {
              const div = document.createElement('div');
              div.className = 'delClass';
              if (img.parentNode) {
                img.parentNode.insertBefore(div, img);
                div.appendChild(img);
              }
            });

            handlePropagation('', selectedObj?.selectedRow)
          }, 200);
        } else {
          doc.innerHTML = "";
          row.target = "";
        }
      }
      else {
        row.target = isTrackChanges ? "<del contenteditable=false>" + row.target + "</del>" : " ";
      }

      const tempDiv: any = document.createElement('div');
      if (tempDiv && doc) {
        tempDiv.innerHTML = doc.innerHTML;
      } else {
        tempDiv.innerHTML = row.target;
      }

      if (tempDiv.textContent?.trim() === "") {
        row.tStatusType = "";
        row.tStatusValue = "";
      } else {
        row.tStatusType = isTrackChanges ? (row.tStatusType.includes("MT") ? "cMT2" : row.tStatusType.includes("TM") ? "cTM2" : "") : "";
        row.tStatusValue = isTrackChanges ? row.tStatusValue : "";
      }

      row.isConfirmed = false;
      row.state = "";
      rowsToSave.push(row);
      updatedHistory.push({ ...row }); // Store each cleared segment history

      handlePropagation("clear", row);
    }
  });
  saveSegment(rowsToSave, 1);

  // Ensure all cleared segments are added to history
  updatedHistory.forEach((entry: ISegment) => {
    addHisotry(state, { type: "ADD_HISTORY", payload: { segment: entry } });
  });

  if (doc) {
    setFocus(doc)
  }
  return { ...state };
};

const convertImgToAlt = (rowHTML: string): string => {
  // Create a temporary DOM element to manipulate the innerHTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = rowHTML;

  // Convert NodeList to an array to avoid live collection issues
  const imgTags = Array.from(tempDiv.getElementsByTagName('img'));

  // Replace all img tags with their alt values
  imgTags.forEach(img => {
    const altText = img.alt;
    img.replaceWith(document.createTextNode(altText));
  });

  return tempDiv.innerHTML;
}

const clearAllTranslation = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  let rowsToSave: any = [];

  // Store previous states
  data.forEach((row: any) => {
    if (row.isLocked === false) {
      row.previousTStatusType = row.tStatusType;  // Store previous tStatusType
      row.previousTStatusValue = row.tStatusValue;
      row.previousState = row.state;  // Store previous state
    }
  });

  if (data.some((item: any) => item.isLocked === false)) {
    data.forEach((row: any) => {
      if (row.isLocked === false) {
        let editorHTML: any = document.getElementById("custom-editor" + row.id);
        if (editorHTML) {
          if (isTrackChanges) {
            {/* To remove span tags to get focus after del tag */ }
            editorHTML.innerHTML = editorHTML.innerHTML?.replace(new RegExp(escapeRegExp('<span>'), 'g'), '')
              ?.replace(new RegExp(escapeRegExp('</span>'), 'g'), '')

            // row.target = row.target?.replace(new RegExp(escapeRegExp('<span>'), 'g'), '')
            // ?.replace(new RegExp(escapeRegExp('</span>'), 'g'), '')

            editorHTML.innerHTML = editorHTML.innerHTML.replace(/<ins\b[^<]*(?:(?!<\/ins>)<[^<]*)*<\/ins>/gi, "");
            // row.target = editorHTML.innerHTML.replace(/<ins\b[^<]*(?:(?!<\/ins>)<[^<]*)*<\/ins>/gi, "");

            editorHTML.innerHTML = "<del contenteditable=false>" + editorHTML.innerHTML + "</del> ";
            // row.target = "<del contenteditable=false>" + editorHTML.innerHTML.replace(/(?<!<del[^>]*.*?) (?![^>]*?<\/del>)/g, "&nbsp;") + "</del> ";

            // Convert img tags to alt values
            const updatedHTML = convertImgToAlt(editorHTML.innerHTML);
            editorHTML.innerHTML = updatedHTML;
            row.target = updatedHTML;
            row.state = "draft";
          }
          else {
            editorHTML.innerHTML = " ";
            row.target = "";
            row.state = "";
          }
          // editorHTML.innerHTML = '<span contenteditable class="editorjs"></span>';
          // editorHTML.innerHTML = ' ';
          row.tStatusType = "";
          row.tStatusValue = "";
          // row.target = "";
          row.isConfirmed = false;


          // rowsToSave.push(row);
        }
      }
    });

    // saveSegment(rowsToSave);

    if (state.hitClearAllSegments === 1) {
      state.hitClearAllSegments = 2;
    } else {
      state.hitClearAllSegments = 1;
    }


    {/* To add Loader on SaveSegment */ }
    state.translationDataLoading = action?.payload;
  }

  return { ...state };
};

const translationMatches = (state: IAppState, action: IAction) => {
  let latestData = state.data;

  if (focus !== "") {
    latestData = [];
    const text = action.payload.translatedText;
    let from = action.payload?.__typename;
    const withTags = action.payload?.withTags;
    let flag = (from && from.includes("TM") ? "TM" : (from && from.includes("TB") ? "TB" : "MT"));
    isTrackChanges = action.payload.isTrackChanges;
    if (action.payload.matchRate === "MT") {
      flag = "MT"
    }
    state.data.forEach((row: ISegment) => {
      if (row.id === focus && row.isLocked === false) {
        let from = (flag === 'MT') ? action.payload.engine : (flag === 'TM') ? 'TM: ' + action.payload?.tmName : "TB";
        let doc: any = document.getElementById('custom-editor' + row.id);
        if (from !== "TB") {

          row.tStatusType = flag;
          row.tStatusValue = JSON.stringify({ matchRate: action.payload?.matchRate, from: from });

          const formattedText = withTags
            ? renderTags(text, true)
            : text.replace(/\{(\d+:|:\d+|:\d+:\d+|:\d+:\d+:|:\d+:|\d+)\}/g, "").replace(/\s{2,}/g, " ");

          console.log("formattedText: ", formattedText)


          const parser = new DOMParser();
          const doc1 = parser.parseFromString(convertImgToAlt(formattedText), 'text/html');
          const bodyHTML = doc1.body.innerHTML.replace(/<meta[^>]*>/g, ''); // remove meta
          // const cleanText = markXMLTags(doc1.body.textContent?.replace(/<\/?(\S+?)>/g, match =>
          //   match.replace(/</g, '&lt;').replace(/>/g, '&gt;')
          // )) || '';
          const cleanText = markXMLTags(bodyHTML) || '';

          if (isTrackChanges) {
            const wrappedText = `<ins>${cleanText}</ins>`;
            if (doc) doc.innerHTML = renderTags(wrappedText);
            row.target = wrappedText;
          } else {
            if (doc) doc.innerHTML = renderTags(cleanText);
            row.target = cleanText;
          }

        } else if (from === "TB") {
          if (doc) {
            doc.innerHTML = isTrackChanges ? doc.innerHTML + `<ins>${renderTags(text, true)}</ins>` : doc.innerHTML + renderTags(text, true);
            row.target = isTrackChanges ? doc.innerHTML + `<ins>${renderTags(text, true)}</ins>` : doc.innerHTML + renderTags(text, true);
          } else {
            row.target = isTrackChanges ? row.target + `<ins>${renderTags(text, true)}</ins>` : row.target + renderTags(text, true);
          }
        }
        handlePropagation("fromTM", row);
        saveSegment(row, 1);
      }
      latestData.push({ ...row }); // Spread to avoid mutating original segment object   
    });
    state.data = latestData;
    state.ignoreScroll = 1;

  }
  return { ...state };
};

const toggleConcordSearch = (state: IAppState, action: IAction) => {
  state.concordSearch.expanded = action.payload;
  return { ...state };
}

const concordanceSearch = (state: IAppState, action: IAction) => {

  const { text, flag } = action.payload;
  const selectedRow = action.payload.selectedRow;

  if (selectedRow.isLocked === false) {
    state.concordSearch.expanded = true;
    state.concordSearch.flag = flag;
    state.concordSearch.text = text || "";
  }

  return { ...state };
};

const concordanceReplace = (state: IAppState, action: IAction) => {
  if (focus !== "") {
    const textToReplace = action.payload.text.toString();
    const replaceWith = action.payload.row.target.toString();

    if (textToReplace !== "") {
      let doc: any = document.getElementById("custom-editor" + focus);
      if (doc) {
        doc.innerHTML = doc?.textContent?.replace(textToReplace, replaceWith);
      }
      state.data.forEach((row: ISegment) => {
        if (row.id === focus && row.isLocked === false) {
          row.target = doc ? doc?.textContent : replaceWith;
          row.state = "draft";
          if (row.tStatusType === 'TM' || row.tStatusType === 'TB' || row.tStatusType === 'MT') {
            row.tStatusType = 'c' + row.tStatusType;
          }
          handlePropagation(undefined, row);
          saveSegment(row, 1);
        }
      });
    }
  }

  return { ...state };
};

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
}

const boldText = (state: IAppState) => {
  if (focus !== "") {
    state.data.forEach(element => {
      let target = element.target;
      if (element?.id === focus && element.isLocked === false) {
        let text = window?.getSelection()?.toString();
        if (text) {
          if (target.includes('<b>')) {
            let abc = target.split('<b>').join('');
            let xyz = abc.split('</b>').join('');
            element.target = xyz;
          } else {
            let replaceText = '<b>' + text + '</b>';
            element.target = target.replace(text, replaceText);
          }
        } else {
          if (target.includes('<b>')) {
            let abc = target.replace(new RegExp(escapeRegExp('<b>'), 'g'), '');
            let xyz = abc.replace(new RegExp(escapeRegExp('</b>'), 'g'), '');
            element.target = xyz;
          } else {
            let replaceText = '<b>' + target + '</b>';
            element.target = replaceText;
          }
        }
      }
    });
  }

  return { ...state };
}

const addNewTerm = (state: IAppState, action: IAction) => {
  if (focus !== "") {
    const text = action.payload.text;
    state.addNewTerm.expanded = !state.addNewTerm.expanded;
    if (text !== "") {
      state.addNewTerm.flag = action.payload.flag;
      state.addNewTerm.text = text;
    }
    else {
      state.addNewTerm.flag = "s";
      state.addNewTerm.text = "";
    }
  }
  return { ...state };
};

const focusNextUntranslatedSegment = async (state: any, currentSegId: any, handleSelect: any) => {
  let data = state.data;
  const currentIndex = data.findIndex((row: any) => row.id === currentSegId);
  let nextIndex = currentIndex + 1;

  while (nextIndex < data.length) {
    const nextSegment = data[nextIndex];

    if (((state.selectedService.code === "translation" && nextSegment.state !== "translated")
      || (state.selectedService.code === "proofreading" && nextSegment.state !== "reviewed")) && !nextSegment.isLocked) {
      const scrollToSegment = document.getElementById("custom-editor" + nextSegment.id);
      if (!scrollToSegment) {
        // If segment is not in the DOM, scroll the container to load it
        const container = document.querySelector("#virtualized-table"); // Replace with your actual container selector
        if (container) {
          container.scrollTo({ top: nextIndex * 50, behavior: "smooth" }); // Adjust 50 to your row height
        }

        await waitForElement(`#custom-editor${nextSegment.id}`);
      }
      handleSelect({ id: nextSegment.id, key: nextSegment.key, data: state.data, segmentFilters: state.segmentFilters });

      setTimeout(() => {
        const doc = document.getElementById('custom-editor' + nextSegment.id);
        if (doc) {
          doc.focus();
          const range = document.createRange();
          const sel = window.getSelection();
          range.selectNodeContents(doc);
          range.collapse(false); // move cursor to end
          sel?.removeAllRanges();
          sel?.addRange(range);
        }
      }, 500)

      break;
    }

    nextIndex++;
  }
}

// Helper function to wait for an element to be available in the DOM
const waitForElement = (selector: string, timeout = 5000): Promise<void> => {
  return new Promise((resolve, reject) => {
    const interval = 100;
    let elapsed = 0;

    const check = () => {
      if (document.querySelector(selector)) {
        resolve();
      } else if (elapsed >= timeout) {
        // reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      } else {
        elapsed += interval;
        setTimeout(check, interval);
      }
    };

    check();
  });
};

const isPropagatedSegment = (selectedSegments: any, alreadyFoundProp: any, rowId: any, state: any, rowsLength: any) => {
  if ((selectedSegments.some((item: any) => item.id === rowId) || state.data.length === rowsLength) && alreadyFoundProp.some((item: any) => item.id === rowId)) {
    return true;
  } else {
    return false;
  }
}

const isEmptySegment = (segmentDoc: any) => {
  const imgPattern = /<img[^>]*>/;
  return segmentDoc?.textContent.trim() === "" && !pattern.test(segmentDoc.innerHTML) && !imgPattern.test(segmentDoc.innerHTML);
}


function applyFuzzyMatches(state: IAppState, confirmedRow: any, confirmedTarget: string) {
  const sourceRegex = confirmedRow.source.replace(/\d+/g, '(\\d+)');
  const regex = new RegExp(`^${escapeRegExp(sourceRegex)}$`);
  const sourceNumbers = confirmedRow.source.match(/\d+/g);
  const updatedSegments: any[] = [];

  if (!sourceNumbers) return;

  state.data.forEach(segment => {
    if (
      segment.id !== confirmedRow.id &&
      segment.source && segment.target.trim() == "" &&
      regex.test(segment.source) &&
      !segment.isLocked &&
      !segment.isConfirmed
    ) {

      const matchNumbers = segment.source.match(/\d+/g);
      if (!matchNumbers) return;

      let updatedTarget = confirmedTarget;
      sourceNumbers.forEach((originalNumber: any, i: any) => {
        const regexReplace = new RegExp(originalNumber, 'g');
        updatedTarget = updatedTarget.replace(regexReplace, matchNumbers[i]);
      });

      const segmentDoc: any = document.getElementById("custom-editor" + segment.id);
      if (segmentDoc) {
        segmentDoc.innerHTML = renderTags(markXMLTags(convertImgToAlt(updatedTarget)), true);
      }

      segment.target = updatedTarget;
      segment.state = 'draft';
      segment.tStatusValue = confirmedRow.tStatusValue;
      segment.tStatusType = "AP";
      // segment.isConfirmed = true;

      updatedSegments.push(segment);

    }
  });

  return updatedSegments;

}

const confirmData = (state: IAppState, action: IAction) => {

  const rowsToConfirm: any = action.payload.rowsToConfirm;
  const handleSelect = action.payload.handleSelect;
  const selectedObj = action.payload.selectedObj;
  const isMTPE = state.mtpeService;
  const isBatchTask = action.payload.isBatch || false;
  const isControl = action.payload.isControl || false;

  let alreadyFoundProp: any = [];
  let updateConfirm = false;
  let currentSegId = "";

  // handle confirm all segments
  if (rowsToConfirm?.length === state.data.length) {
    if (isBatchTask) {
      state.hitConfirmAllSegments = state.hitConfirmAllSegments === 3 ? 4 : 3;
      return { ...state };
    } else if (state.data.length > 1) {
      state.hitConfirmAllSegments = state.hitConfirmAllSegments === 1 ? 2 : 1;
      return { ...state };
    }
  }

  if (Array.isArray(rowsToConfirm)) {

    rowsToConfirm.forEach((row: any) => {
      if (!row.isLocked) {
        if (row.isPropagationOn === 1) {

          const currentRow: any = document.getElementById('custom-editor' + row.id);

          // Prevent AP status from appearing to first encountered propagated segments in selectedSegments
          if (!alreadyFoundProp.some((item: any) => item.source === row.source)) {
            alreadyFoundProp.push(row)
          }

          const matchingRows = state.data.filter(
            otherRow => (otherRow.isPropagationOn === 1 && row.source === otherRow.source && !otherRow.isLocked) || row.id === otherRow.id
          );
          matchingRows.forEach((matchingRow: any) => {

            let segmentDoc: any = document.getElementById("custom-editor" + matchingRow.id);
            let unconfirmed = false;

            if (isEmptySegment(segmentDoc) || isEmptySegment(currentRow)) {
              unconfirmed = true;
            } else {
              unconfirmed = false;
            }
            // if (row.id !== matchingRow.id) {
            row.state = unconfirmed ? "unconfirmed" : isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');

            let editorHTML: any = document.getElementById("custom-editor" + matchingRow.id);

            if (!isEmptySegment(currentRow)) {
              if (editorHTML && currentRow) {
                editorHTML.innerHTML = renderTags(convertImgToAlt(currentRow.innerHTML), true);
              }
              matchingRow.target = currentRow?.innerHTML ? renderTags(convertImgToAlt(currentRow?.innerHTML), true) : row.target;
            }

            if (row.id !== matchingRow.id && isPropagatedSegment(selectedObj?.selectedSegments, alreadyFoundProp, row.id, state, rowsToConfirm.length) && !isEmptySegment(editorHTML)) {
              matchingRow.tStatusValue = row.tStatusValue;
              matchingRow.tStatusType = "AP";
            }

          });

          let latestData: any = [];
          state.data.forEach((segment: any) => {
            const matchingItem = matchingRows.find(item => item.id === segment.id);
            if (matchingItem) {
              let segmentDoc: any = document.getElementById("custom-editor" + segment.id);
              let unconfirmed = false;

              if (segmentDoc && isEmptySegment(segmentDoc)) {
                unconfirmed = true;
              } else {
                unconfirmed = false;
              }

              // Update segment.target if matchingItem is found
              segment.target = matchingItem.target;
              segment.state = unconfirmed ? "unconfirmed" : isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');
            }
            // Add the segment (modified or not) to the latestData array
            latestData.push({ ...segment }); // Spread to avoid mutating original segment object
          });
          state.isConfirmed = 1;
          state.data = latestData;
          currentSegId = row.id;

          focusNextUntranslatedSegment(state, currentSegId, handleSelect);

        }
        else {
          let segmentDoc: any = document.getElementById("custom-editor" + row.id);
          let unconfirmed = false;
          if (segmentDoc && isEmptySegment(segmentDoc)) {
            unconfirmed = true;
          } else {
            unconfirmed = false;
          }

          row.state = unconfirmed ? "unconfirmed" : isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');

          let editorHTML: any = document.getElementById("custom-editor" + row.id);
          if (editorHTML) {
            editorHTML.innerHTML = renderTags(markXMLTags(convertImgToAlt(editorHTML.innerHTML)), true);
            editorHTML.blur();
            row.target = renderTags(convertImgToAlt(editorHTML.innerHTML), true);

          }
          // else {
          //   row.target = row.target;
          // }

          let latestData: any = [];
          state.data.forEach((segment: any) => {
            // const matchingItem = rowsToConfirm.find(item => item.id === segment.id);
            if (row.id === segment.id) {
              let segmentDoc: any = document.getElementById("custom-editor" + segment.id);
              let unconfirmed = false;

              if (segmentDoc && isEmptySegment(segmentDoc)) {
                unconfirmed = true;
              } else {
                unconfirmed = false;
              }

              // Update segment.target if matchingItem is found
              segment.target = row.target;
              segment.tStatusType = row.tStatusType;
              segment.tStatusValue = row.tStatusValue;
              row.state = unconfirmed ? "unconfirmed" : isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');
              segment.state = unconfirmed ? "unconfirmed" : isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');

              segment.isConfirmed = true;
            }

            // Add the segment (modified or not) to the latestData array
            latestData.push({ ...segment }); // Spread to avoid mutating original segment object
          });

          state.isConfirmed = 1;
          state.data = latestData;
        }

        const fuzzyUpdatedSegments: any = applyFuzzyMatches(state, row, row.target);

        if (fuzzyUpdatedSegments?.length > 0) {
          saveSegment(fuzzyUpdatedSegments, 1); // 1 = Confirmed
        }

        row.state = isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');
        row.isConfirmed = true;
        updateConfirm = true;
        currentSegId = row.id;

        if (typeof action.payload.doScrollToNextUnTranslated === "undefined") {
          focusNextUntranslatedSegment(state, currentSegId, handleSelect);
        }
      }
    });

  } else {
    if (rowsToConfirm?.isLocked === false) {
      rowsToConfirm.state = isMTPE ? 'translated' : (state.selectedService.code === 'proofreading' ? 'reviewed' : 'translated');
      rowsToConfirm.isConfirmed = true;
      if (rowsToConfirm.isConfirmed === true) {
        updateConfirm = true;
      }
      currentSegId = rowsToConfirm.id;
      focusNextUntranslatedSegment(state, currentSegId, handleSelect);
    }
  }

  if (rowsToConfirm?.length !== state.data?.length || isControl) {
    saveSegment(rowsToConfirm, 1);
  }
  if (updateConfirm) {
    state.isConfirmed = 1;
  }
  return { ...state };
};

const confirmBitUpdate = (state: IAppState, action: IAction) => {
  state.isConfirmed = action.payload;
  return { ...state };
};

const moveToNextRange = (state: IAppState, data: any, nextSegCount: number) => {
  const currentSegment: any = data.find((row: any) => row.segmentCount === nextSegCount);
  const nextSegment: any = document?.getElementById("custom-editor" + currentSegment?.id);
  setTimeout(() => {
    if (nextSegment) {
      nextSegment.focus();
      const range = document.createRange();
      const selection = window.getSelection();
      range.selectNodeContents(nextSegment);
      range.collapse(false);
      selection?.removeAllRanges();
      selection?.addRange(range);
      focus = currentSegment.id;
    }
  }, 10);
}

const processDelTags = (element: HTMLElement, accept: boolean, state: IAppState, isMove: any, selectedRowId: any) => {

  // Create a temporary div to hold the HTML string
  const tempDiv: any = document.createElement('div');
  if (tempDiv) {
    tempDiv.innerHTML = element; // Set the HTML string to the div
  }

  const delElements: NodeListOf<HTMLElement> = tempDiv.querySelectorAll('del');
  delElements.forEach((delElement: HTMLElement) => {
    if (accept) {
      delElement.parentNode?.removeChild(delElement);
    } else {
      const nestedDivElements: NodeListOf<HTMLElement> = delElement.querySelectorAll('div');
      nestedDivElements.forEach((nestedDiv: HTMLElement) => {
        nestedDiv.outerHTML = nestedDiv.innerHTML;
      });
      delElement.outerHTML = delElement.innerHTML;

      if (isMove) {
        state.data.map((row: any) => {
          // Restore previous tStatusType and state if rejecting
          if (row.id === selectedRowId) { // Update only the selected row
            if (row.previousTStatusType) {
              row.tStatusType = row.previousTStatusType;
            }
            if (row.previousTStatusValue) {
              row.tStatusValue = row.previousTStatusValue;
            }
            if (row.previousState) {
              row.state = row.previousState;
            }
          }
        });
      } else {
        state.data.map((row: any) => {
          // Restore previous tStatusType and state if rejecting
          if (row.previousTStatusType) {
            row.tStatusType = row.previousTStatusType;
          }
          if (row.previousTStatusValue) {
            row.tStatusValue = row.previousTStatusValue;
          }
          if (row.previousState) {
            row.state = row.previousState;
          }
        });
      }



    }
  });

};

const removeDelClassDivs = (htmlString: string): string => {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlString;

  const delClassDivs = tempDiv.querySelectorAll('div.delClass');
  delClassDivs.forEach((div) => {
    div.outerHTML = div.innerHTML; // Replace the div with its inner content
  });

  return tempDiv.innerHTML;
};

const handleTrackChanges = (row: any, shouldAccept: boolean, state: IAppState, isMove: any, selectedRowId: any) => {
  const div: any = document.getElementById("custom-editor" + row.id);
  const divTarget: any = row.target;

  if (div) {
    processDelTags(div, shouldAccept, state, isMove, selectedRowId);
  } else {
    processDelTags(divTarget, shouldAccept, state, isMove, selectedRowId);

  }

  // Create a temporary div to hold the HTML string
  const tempDiv: any = document.createElement('div');
  if (tempDiv && div) {
    tempDiv.innerHTML = div.innerHTML; // Set the HTML string to the div
  } else {
    tempDiv.innerHTML = divTarget; // Set the HTML string to the divTarget
  }

  ["ins", "del", "font", "u"].forEach(tag => {
    if (div || divTarget) {
      let nodes = tempDiv.querySelectorAll(tag);
      while (nodes.length) {  // To handle double <ins> or <del> tags
        nodes.forEach((node: any) => {
          if (tag === 'del') {
            shouldAccept ? node?.parentNode?.removeChild(node) : node.outerHTML = node?.innerHTML;
          } else if (tag === 'ins' || tag === "u" || tag === 'font') {
            shouldAccept ? node.outerHTML = node?.innerHTML : node?.parentNode?.removeChild(node);
          }
        });
        nodes = tempDiv.querySelectorAll(tag); // Re-select nodes after modification
      }
    }

  });

  const updatedSegment = removeDelClassDivs(tempDiv?.innerHTML);
  return updatedSegment;
}

// const removeSpanTags = (html: any) => {
//   // Use a regular expression to remove all <span> tags and their content
//   return html.replace(/<\/?span[^>]*>/gi, '');
// };

const removeSpanTags = (html: string) => {
  // 1. Temporarily protect allowed spans
  html = html.replace(/<span\s+style="color:#f77d3d">([\s\S]*?)<\/span>/gi, '___KEEP_SPAN__$1___END_SPAN___');

  // 2. Remove all other <span> tags (open and close)
  html = html.replace(/<\/?span[^>]*>/gi, '');

  // 3. Restore the kept spans
  html = html.replace(/___KEEP_SPAN__(.*?)___END_SPAN___/gi, '<span style="color:#f77d3d">$1</span>');

  return html;
};

const acceptRejectTrackChanges = (state: IAppState, action: IAction) => {
  const { data, isAccept, isMove, toAll, selectedObj, handleSelect } = action.payload;
  let allowed: boolean = false, rowsToSave: any = [];
  let newSegmentCount: number = 0;
  const totalSegments = state.data?.length || 0;
  const currentPage: any = state.pagination?.currentPage;
  const processedRows = (currentPage - 1) * 500; // Assuming 500 rows per page

  let latestData: any = [];
  state.data?.forEach((row: any, index: number) => {
    const adjustedIndex = index + processedRows; // Adjusting index based on current page
    const div = document.getElementById("custom-editor" + row.id);

    if ((row.id === selectedObj?.selectedRow.id || selectedObj?.selectedSegments.some((item: any) => item.id === row.id)) && row.isLocked === false) {

      allowed = adjustedIndex + 1 < (totalSegments + ((currentPage - 1) * 500)); // Check if there is a next segment
      newSegmentCount = adjustedIndex + 2; // Since index is zero-based, next segment would be index + 1, and we need to add 1 more for zero-based correction

      let prevTarget, newTarget;

      prevTarget = row.target;

      // prevTarget = (div ? div.innerHTML : row.target);

      newTarget = handleTrackChanges(row, isAccept, state, isMove, selectedObj?.selectedRow.id);

      if (prevTarget !== newTarget) {
        const spanHTML = removeSpanTags(newTarget);

        if (spanHTML.trim() === "") {
          row.tStatusType = '';
          row.tStatusValue = '';
          row.state = 'draft'; // Set empty state if target is empty
        }
        else {
          row.state = 'draft'; // Update to draft if target has content
        }

        row.target = spanHTML;

        if (div) {
          div.innerHTML = spanHTML;
        }
        // row.target = spanHTML;
        rowsToSave.push(row)
      }
    }
    // update all segments that are in DOM
    if (!isMove && div) {
      const prevHtml = div?.innerHTML;
      const newHtml = handleTrackChanges(row, isAccept, state, isMove, selectedObj?.selectedRow.id);
      const spanHTML = removeSpanTags(newHtml);
      if (prevHtml !== newHtml) {
        if (spanHTML.trim() === "") {
          row.tStatusType = '';
          row.tStatusValue = '';
          row.state = 'draft';
        }
        else {
          row.state = 'draft';
        }
        // div.innerHTML = spanHTML;
        row.target = spanHTML;
      }
    }

    latestData.push({ ...row }); // Spread to avoid mutating original segment object   

  });

  state.ignoreScroll = 1;
  if (latestData.length > 0) {
    state.data = latestData;
  }

  if (rowsToSave.length > 0 && isMove) {
    setTimeout(() => {
      saveSegment(rowsToSave, 1);
    }, 500);
  } else {
    state.acceptRejectCurrentPage = toAll ? 0 : 1; // Decide weather to update current page or all pages.
  }

  if (isMove && allowed) {
    moveToNextRange(state, data, newSegmentCount);
    const currentSegment = data.find((row: any) => row.segmentCount === newSegmentCount);
    if (currentSegment) {
      handleSelect({ id: currentSegment.id, key: currentSegment.key, data: state.data, segmentFilters: state.segmentFilters });
    }
  }

  if (!isMove) {
    // Toggle between 1 and 3 for accept, and 2 and 4 for reject
    state.hitTrackChanges = isAccept
      ? (state.hitTrackChanges === 1 ? 3 : 1)
      : (state.hitTrackChanges === 2 ? 4 : 2);
  }

  return { ...state }
}

const unsetSelection = (state: IAppState, action: IAction) => {

  const handleSelect = action.payload;
  handleSelect({ resetSelected: true });
  return { ...state }

}

const setDraft = (state: IAppState, action: IAction) => {
  const { data, id } = action.payload;

  const newData = state.data.map((row: any) => {
    if (row.id === id) {
      return { ...row, state: "draft" };
    } else {
      return row;
    }
  });

  return { ...state, data: newData };
}

const setSegmentId = (state: IAppState, action: IAction) => {
  const data = action.payload;

  return { ...state, segmentId: data };
}

// const setSelectedSegment = (state: IAppState, action: IAction) => {

//   const id = action.payload[0];
//   const key = action.payload[1];
//   const filters: any = state.segmentFilters;
//   const isAnyFilterTrue = Object.values(filters).some(value => value === true);

//   if (isAnyFilterTrue) {
//     state.selectedKey = parseInt(key);
//   }
//   state.selected = parseInt(id);
//   let r: any = state.data.find((item: any) => item.id === parseInt(id));
//   if (r) {
//     state.selectedRow = r;
//     // if (state.selectedSegments.length < 2) {
//     //   state.selectedSegments = [r]
//     // }
//     // else{
//     state.selectedSegments = [r]
//     // }
//   }

//   return { ...state };
// }

const setUpdatedSegment = (state: IAppState, action: IAction) => {

  if (action.payload?.id && action.payload?.key) {
    state.updatedSegment = action.payload;
  } else {
    state.updatedSegment = {};
  }

  return { ...state };
}

const setTrackTM = (state: IAppState, action: IAction) => {

  isTrackChanges = action.payload;

  return { ...state };
}

// const setMultipleSelection = (state: IAppState, action: IAction) => {
//   state.selectedSegments = action.payload;
//   return { ...state };
// }

const updatePropagation = (state: IAppState, action: IAction) => {
  const rowId = action.payload;
  state.data.forEach((row: any) => {
    if (row.id === rowId) {
      row.isPropagationOn = row.isPropagationOn == 1 ? 0 : 1
      saveSegment(row, 1);
    }
  })
  return { ...state };
}

const handleTagDropped = (state: IAppState, action: IAction) => {
  const rowId = action.payload.id;
  const handleSelect = action.payload.handleSelect;
  let rowKey = 0;
  state.data.forEach((row: any) => {
    if (row.id === rowId && !row.isLocked) {
      rowKey = row.key;
      row.state = "draft";
      if (row.tStatusType === 'TM' || row.tStatusType === 'TB' || row.tStatusType === 'MT') {
        row.tStatusType = 'c' + row.tStatusType;

        if (row.target.trim == '') {
          row.tStatusType = '';
          row.tStatusValue = '';
        }
      } else if (row.tStatusType === 'HM') {
        row.tStatusType = 'cTM';
      }
    }
  })
  // setSelectedSegment(state, { type: 'SET_SELECTED', payload: [rowId, rowKey] });

  // handleSelect({ id: rowId, key: rowKey, data: state.data, segmentFilters: state.segmentFilters });

  return { ...state };
}


const convertData = (state: IAppState, action: IAction) => {

  let data: any = [];
  let isFromReplace = action.isFromReplace;
  let segments = action.segments;
  let pagination = action.pagination;
  let currentPage = pagination?.currentPage;

  if (isFromReplace) {
    data = action.replacedData
  }
  else if (segments) {
    segments.forEach((segments: any, idx: number) => {
      let segmentCount = 1;
      if (currentPage === 1) {
        segmentCount = currentPage * (idx + 1);
      } else {
        segmentCount = ((currentPage - 1) * action.rowsPerPage) + (idx + 1);
      }
      let segments_data = {
        id: segments?.sSegmentId,
        key: segments?.key,
        segmentCount: segmentCount,
        isPropagationOn: segments.isPropagationOn,
        source: segments.source,
        sourcePlain: segments.sourcePlain,
        target: segments.target.replace(/&nbsp;/g, ' '),
        state: segments.state,
        isLocked: segments.isLocked,
        tSegmentId: segments.tSegmentId,
        sSegmentId: segments.sSegmentId,
        tl: state.selectedLanguage,
        tStatusType: segments.tStatusType,
        tStatusValue: (segments.tStatusValue != 'draft' && segments.tStatusValue != 'translated') ? segments.tStatusValue : '',
        errorReport: segments.errorReport
      }

      data.push(segments_data)
    });
  }

  return {
    ...state,
    data: data,
    // selected: data.find((row: any) => row.id === state.updatedSegment.id)?.id || data[0]?.id,
    // selectedRow: data.find((row: any) => row.id === state.updatedSegment.id) || data[0],
    // selectedSegments: [data.find((row: any) => row.id === state.updatedSegment.id) || data[0]],
    selectedSegments: [],
    pagination: pagination,
    searchCounts: action.searchCounts,
    segments: segments,
    translationDataLoading: false
  };
}

const handleFormat = (state: IAppState, action: IAction) => {
  const isTrackChanges = action.payload.isTrackChanges;
  const formatAction = action.payload.type;
  const selectedRow = action.payload.selectedRow;
  if (document) {
    const selection: any = document.getSelection();
    if (selection.anchorNode) {
      document.execCommand(formatAction);
      const range = selection?.getRangeAt(0);
      if (range) {
        if (isTrackChanges) {
          const insElement = document.createElement('ins');
          insElement.appendChild(range.cloneContents());
          range.deleteContents();
          range.insertNode(insElement);
        }
      }
    }

    let latestData: any = [];
    state.data.forEach((item: any) => {
      if (item?.id === selectedRow.id) {
        const rowDoc = document.getElementById('custom-editor' + item.id)
        if (rowDoc) {
          item.target = rowDoc.innerHTML;
        }
        item.state = "draft";
        item.tStatusType = selectedRow.tStatusType;
        item.tStatusValue = selectedRow.tStatusValue;
      }
      latestData.push({ ...item }); // Spread to avoid mutating original segment object
    });
    state.data = latestData;
  };
  return { ...state };
}

const AppReducer = (state: IAppState, action: IAction) => {
  switch (action.type) {
    case "CONVERT_DATA":
      return convertData(state, action);
    case "EMPTY_DATA":
      return {
        ...state,
        data: [],
      };
    case "CONFIRM_DATA":
      return confirmData(state, action);
    case "CONFIRM_BIT_UPDATE":
      return confirmBitUpdate(state, action);
    case "ADD_HISTORY":
      return addHisotry(state, action);
    case "SET_HISTORY":
      return setHisotry(state, action);
    case "RESET_HISTORY":
      return {
        ...state,
        undoHistory: [],
        redoHistory: [],
      };
    case "SET_FONT_SIZE":
      return setFontSize(state, action.payload);
    case "UNDO":
      return undo(state, action);
    case "REDO":
      return redo(state, action);
    case "SHOW_CODE":
      return showCode(state, action);
    // case "WHITE_SPACES":
    // return showWhiteSpace(state);
    // return state;
    case "FORMATTER":
      return handleFormat(state, action);
    case "BOLD":
      return boldText(state);
    case "COPY":
      return copySourceToTarget(state, action);
    case "HANDLE_PROPAGATION":
      return handleIsPropagation(state, action);
    case "COPY_ALL":
      return copyAllSourceToTarget(state, action);
    case "COPY_ALL_PAGES":
      return copyAllPagesSourceToTarget(state, action);
    case "PRE_TRANSLATION_ALL_PAGES":
      return preTranslationAllPagesSourceToTarget(state, action);
    case "MACHINE_TRANSLATION":
      return editorMachineTranslation(state, action);
    case "MACHINE_TRANSLATION_ALL_PAGES":
      return applyMachineTranslationOnAllPages(state, action);
    case "CLEAR":
      return clearTranslation(state, action);
    case "CLEAR_ALL":
      return clearAllTranslation(state, action);
    case "TM":
      return translationMatches(state, action);
    case "TOGGLE_CONCORDANCE":
      return toggleConcordSearch(state, action);
    case "CONCORDANCE_SEARCH":
      return concordanceSearch(state, action);
    case "CONCORDANCE_REPLACE":
      return concordanceReplace(state, action);
    case "ADD_NEW_TERM":
      return addNewTerm(state, action);
    case "SELECTED":
      return setSelected(state, action);
    case "FILTERS":
      return setFilters(state, action);
    case "QUERY_EXECUTE_FILTERS":
      return setQueryExecutionFilters(state, action);
    case "SELECTED_SERVICE":
      return setSelectedService(state, action);
    case "SELECTED_LANGUAGE":
      return setSelectedLanguage(state, action);
    case "SELECTED_FILE":
      return setSelectedFile(state, action);
    case "COPY_TRANSLATION_DATA_DATA":
      return copyTranslationDataToData(state, action);
    case "HANDLE_TRACK_CHANGES":
      return acceptRejectTrackChanges(state, action);
    case "SEARCH_HIT_FILTERS":
      return setHitSearchFilters(state, action);
    case "SET_TRANSLATION_DATA_LOADING":
      return setTranslationDataLoading(state, action);
    case "REPLACE":
      return setExpandReplace(state, action);
    case "SEARCH":
      return setExpandSearch(state, action);
    case "UPDATE_TRANSLATION_DATA":
      return updateTranslationData(state, action);

    case "UPDATE_TRANSLATION_DATA_TAGS":
      return updateTranslationDataTags(state, action);

    case "UPDATE_LOCK_STATUS":
      return updateLockStatus(state, action);
    case "UPDATE_STATE":
      return updateSegmentState(state, action);

    case "UPDATE_PROPAGATION":
      return updatePropagation(state, action);
    case "RESET_IGNORE_SCROLL":
      return {
        ...state,
        ignoreScroll: 0
      };
    case "SET_QA_REPORT":
      return setQAReport(state, action);
    case "SET_SEGMENT_FILTERS":
      return setSegmentFilters(state, action);
    case "SET_CURRENT_USER":
      return setCurrentUser(state, action);
    case "SET_PROJECT_SETTINGS":
      return setProjectSettings(state, action);
    case "SET_ACTION_STATE_CHANGED":
      return setActionStateChanged(state, action);
    case "UNSET_SELECTED":
      return unsetSelection(state, action);
    case "SET_DRAFT":
      return setDraft(state, action);
    case "SET_SEGMENT_ID":
      return setSegmentId(state, action);
    // case "SET_SELECTED":
    //   return setSelectedSegment(state, action);
    // case "MULTIPLE_SELECTION":
    //   return setMultipleSelection(state, action);
    case "TM_TRACK":
      return setTrackTM(state, action);
    case "DEFAULT_SELECTION":
      return setDefaultSelection(state, action);
    case "TAG_DROPPED":
      return handleTagDropped(state, action);
    case "UPDATE_HISTORY":
      return {
        ...state,
        hitHistory: !state.hitHistory
      }
    case "SET_UPDATED_SEGMENT":
      return setUpdatedSegment(state, action);

    case "MTPE_SERVICE":
      return {
        ...state,
        mtpeService: action.payload,
      };
    case "SET_HIDE_DELETED_CONTENT":
      return { ...state, hideDeletedContent: action.payload };

    default:
      return state;
  }
};

export default AppReducer;