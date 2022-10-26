import { IAppState, IHistory, ISegment } from "./interfaces/types/SegmentType";
import { renderTags, stringToHTML } from "./helpers";
import { stat } from "fs/promises";
// import $ from 'jquery';

interface IAction {
  type: string;
  payload: any;
  pagination: any;
}

export const initialState: IAppState = {
  undoHistory: [],
  redoHistory: [],
  data: [],
  pagination: [],
  showCode: false,
  showWhiteSpace: false,
  filters: [],
  selected: 0,
  segmentData: [],
  concordSearch: { expanded: false, flag: "s", text: "", nav: 0 },
  user_type: { translate: false },
  selectedRow: {}

};
let focus: any;

let handlePropagation: Function;

const setSelected = (state: IAppState, action: IAction) => {
  handlePropagation = action?.payload;
  focus = state.selected;
  let r: any = state.data.find((item: any) => item.id === focus);
  if (r) {
    state.selectedRow = r;
  }
  return state;
};

const appendTargetChild = (t: string, id: string | number) => {
  let editor = document.getElementById("custom-editor" + id);
  if (editor) {
    editor.innerHTML = "";
    editor.appendChild(stringToHTML(t));
  }
};

const undo = (state: IAppState) => {
  let undoHistory: IHistory[] = [...state.undoHistory];
  let redoHistory: IHistory[] = [...state.redoHistory];
  undoHistory.forEach((element: IHistory, index: number) => {
    if (index === undoHistory.length - 1) {
      redoHistory = [...redoHistory, { id: element.id, history: element.history }];
      undoHistory = undoHistory.filter((u: IHistory, i: number) => i !== index);
      appendTargetChild(element.history, element.id);
    }
  });
  return {
    ...state,
    undoHistory: undoHistory,
    redoHistory: redoHistory,
  };
};

const redo = (state: IAppState) => {
  let undoHistory: IHistory[] = [...state.undoHistory];
  let redoHistory: IHistory[] = [...state.redoHistory];
  redoHistory.forEach((element: IHistory, index: number) => {
    if (index === redoHistory.length - 1) {
      undoHistory = [...undoHistory, { id: element.id, history: element.history }];
      appendTargetChild(element.history, element.id);
      redoHistory = redoHistory.filter((u: IHistory, i: number) => i !== index);
    }
  });

  return {
    ...state,
    undoHistory: undoHistory,
    redoHistory: redoHistory,
  };
};

const setFontSize = (state: IAppState, size: number) => {
  if (size) {
    state.data.forEach((row: ISegment) => {
      let editor = document.getElementById("custom-editor" + row.id)?.style;
      let sourceTd = document.getElementById("source-td" + row.id)?.style;
      if (editor && sourceTd) {
        editor.fontSize = size + "px";
        sourceTd.fontSize = size + "px";
      }
    });
  }
  return state;
};

const showCode = (state: IAppState) => {
  let showCode = !state.showCode;
  if (showCode) {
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
        editorHTML.innerHTML = renderTags(editorHTML.innerHTML);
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

const addHisotry = (state: IAppState, action: IAction) => {
  focus = action.payload.id;
  let maxLimit = state.redoHistory.length + state.undoHistory.length;
  if (maxLimit > 10) {
    state.undoHistory.shift();
  }
  state.undoHistory = [...state.undoHistory, action.payload];
  return state;
};

const applyFilters = (state: IAppState, action: IAction) => {
  const dataArray = action.payload[0].data;
  const filters = action.payload[1];
  const idArray: any = [];

  if (filters[0] !== "All Segments") {
    if (filters.some((elem: any) => elem === "Empty")) {
      dataArray.forEach((row: ISegment) => {
        if (row.target === "" && !idArray.find((item: any) => item === row.id)) {
          idArray.push(row.id);
        }
      });
    }

    if (filters.some((elem: any) => elem === "Target Same as Source")) {
      dataArray.forEach((row: ISegment) => {
        if (row.target === row.source && !idArray.find((item: any) => item === row.id)) {
          idArray.push(row.id);
        }
      });
    }

    if (filters.some((elem: any) => elem === "Contains Tags")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.target.includes("{") &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }
    if (filters.some((elem: any) => elem === "Locked")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.isLocked &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }
    if (filters.some((elem: any) => elem === "Unlocked")) {
      dataArray.forEach((row: ISegment) => {
        if (
          !row.isLocked &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }
    if (filters.some((elem: any) => elem === "Translated")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.state === 'Translated' &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }
    if (filters.some((elem: any) => elem === "Reviewed")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.state === 'Reviewed' &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }
    if (filters.some((elem: any) => elem === "Rejected")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.state === 'Rejected' &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    } if (filters.some((elem: any) => elem === "Approved")) {
      dataArray.forEach((row: ISegment) => {
        if (
          row.state === 'Approved' &&
          !idArray.find((item: any) => item === row.id)
        ) {
          idArray.push(row.id);
        }
      });
    }

    dataArray.forEach((row: ISegment) => {
      let editorHTML = document.getElementById("row" + row.id);
      if (editorHTML) {
        if (idArray.some((elem: any) => elem === row.id)) {
          editorHTML.style.display = "table-row";
        } else {
          editorHTML.style.display = "none";
        }
      }
    });
  } else {
    dataArray.forEach((row: ISegment) => {
      let editorHTML = document.getElementById("row" + row.id);
      if (editorHTML) editorHTML.style.display = "table-row";
    });
  }
  return { ...state };
};
const copySourceToTarget = (state: IAppState, action: IAction) => {
  const data = action.payload?.data;

  if (data)
    data.forEach((row: ISegment) => {
      if (row.id === focus && row.isLocked === false) {
        let editorHTML = document.getElementById("custom-editor" + row.id);
        if (editorHTML)
          editorHTML.innerHTML =
            // '<span contenteditable class="editorjs">' +
            renderTags(row.source);
        //  + '</span>';
        row.target = row.source;
        handlePropagation("", row);
      }
    });
  return { ...state };
};
const copyAllSourceToTarget = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  data.forEach((row: any) => {
    let editorHTML = document.getElementById("custom-editor" + row.id);
    if (editorHTML)
      editorHTML.innerHTML =
        //  '<span contenteditable class="editorjs">' +
        renderTags(row.source)
    // +  '</span>';
    row.target = row.source;
  });
  return { ...state };
};
const clearTranslation = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  data.forEach((row: ISegment) => {
    if (row.id === focus && row.isLocked === false) {
      let editorHTML = document.getElementById("custom-editor" + row.id);
      if (editorHTML) {
        //  editorHTML.innerHTML = '<span contenteditable class="editorjs"></span>';
        editorHTML.innerHTML = ' ';
        row.target = '';
        handlePropagation("", row);
      }
    }
  });
  return { ...state };
};
const clearAllTranslation = (state: IAppState, action: IAction) => {
  const data = action.payload.data;
  data.forEach((row: any) => {
    let editorHTML = document.getElementById("custom-editor" + row.id);
    if (editorHTML) {
      // editorHTML.innerHTML = '<span contenteditable class="editorjs"></span>';
      editorHTML.innerHTML = ' ';
      row.target = '';

    }
  });
  return { ...state };
};
const mergeSegments = (state: IAppState, action: IAction) => {
  state.data.forEach((element: ISegment, index: number) => {
    if (element.id === focus && element.isLocked === false) {
      if (index + 1 < state.data?.length) {
        let next_t = element.target + " " + state.data[index + 1]?.target;
        let next_s = element.source + " " + state.data[index + 1]?.source;
        element.target = next_t;
        element.source = next_s;
        state.data = state.data.filter(
          (item: any) => item.id !== state.data[index + 1].id
        );

        let editorHTML = document.getElementById("custom-editor" + focus);
        if (editorHTML?.innerHTML) {
          editorHTML.innerHTML =
            //  '<span contenteditable class="editorjs"> ' +
            renderTags(next_t)
          // + '</span>';
        }
      }
    }
  });
  return { ...state };
};
// let editorHTML = document.getElementById("row" + row.id);
// if (editorHTML) {
//   editorHTML.style.display = "none";
// }

const translationMatches = (state: IAppState, action: IAction) => {
  if (focus !== "") {
    const text = action.payload.target;

    //  If propagation then what ???
    state.data.forEach((row: ISegment) => {
      if (row.id === focus && row.isLocked === false) {
        let editorHTML = document.getElementById("custom-editor" + row.id);
        if (editorHTML) {
          editorHTML.innerHTML =
            // '<span contenteditable class="editorjs"> ' +
            renderTags(text)
          //  +'</span>';
          row.target = text;
          handlePropagation("", row);
        }
      }
    });
  }

  return { ...state };
};


const concordanceSearch = (state: IAppState, action: IAction) => {
  if (focus !== "") {
    const text = action.payload.text;
    const resp = state.data.filter((row: any) => row.id === focus);
    if (resp.length > 0) {
      if (resp[0].target.includes(text) || resp[0].source.includes(text) && resp[0].isLocked === false) {
        state.concordSearch.expanded = true;
        if (text !== "") {
          state.concordSearch.flag = action.payload.flag;
          state.concordSearch.text = text;
          state.concordSearch.nav = 1;
        } else {
          state.concordSearch.flag = "s";
          state.concordSearch.text = "";
          state.concordSearch.nav = 0;
        }
      }
    }
  }
  return { ...state };
};

const concordanceReplace = (state: IAppState, action: IAction) => {
  if (focus !== "") {
    const textToReplace = action.payload.text.toString();
    const replaceWith = action.payload.row.target.toString();
    if (textToReplace !== "") {
      let doc: any = document.getElementById("custom-editor" + focus);
      doc.innerHTML = doc?.textContent?.replace(textToReplace, replaceWith);
      state.data.forEach((element: ISegment) => {
        if (element.id === focus && element.isLocked === false) {
          element.target = doc?.textContent;
          handlePropagation("", element);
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
            // alert(' xyz ' + t);
          } else {
            let replaceText = '<b>' + text + '</b>';
            element.target = target.replace(text, replaceText);
          }

        }
        else {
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

const AppReducer = (state: IAppState, action: IAction) => {
  switch (action.type) {
    case "CONVERT_DATA":
      return {
        ...state,
        data: action.payload,
        pagination: action.pagination
      };
    case "ADD_HISTORY":
      return addHisotry(state, action);
    case "SET_FONT_SIZE":
      return setFontSize(state, action.payload);
    case "UNDO":
      return undo(state);
    case "REDO":
      return redo(state);
    case "SHOW_CODE":
      return showCode(state);
    case "WHITE_SPACES":
      // return showWhiteSpace(state);
      return state;
    case "APPLY_FILTERS":
      return applyFilters(state, action);
    case "BOLD":
      return boldText(state);
    case "COPY":
      return copySourceToTarget(state, action);
    case "COPY_ALL":
      return copyAllSourceToTarget(state, action);
    case "CLEAR":
      return clearTranslation(state, action);
    case "CLEAR_ALL":
      return clearAllTranslation(state, action);
    case "MERGE":
      return mergeSegments(state, action);
    case "TM":
      return translationMatches(state, action);
    case "CONCORDANCE_SEARCH":
      return concordanceSearch(state, action);
    case "CONCORDANCE_REPLACE":
      return concordanceReplace(state, action);
    case "SELECTED":
      return setSelected(state, action);
    default:
      return state;
  }
};

export default AppReducer;