import { IAppState, IHistory, ISegment } from './interfaces/SegmentType';
import { renderTags, stringToHTML } from './helpers';

interface IAction{
    type:string,
    payload: any
}

export const initialState: IAppState = {
    undoHistory: [],
    redoHistory: [],
    data: [],
    showCode:false,
    showWhiteSpace:false,
}

const appendTargetChild = (t:string,id:string|number) => {

    let editor = document.getElementById('custom-editor'+id);
    if(editor){
        editor.innerHTML = "";
        editor.appendChild(stringToHTML(t));
    }
}

const undo = (state:IAppState) => {
    let undoHistory:IHistory[] = [...state.undoHistory];
    let redoHistory:IHistory[] = [...state.redoHistory];

    undoHistory.forEach((el:IHistory,index:number) => {
        if(index===undoHistory.length-1){
            redoHistory = [...redoHistory, {id:el.id, history:el.history}];
            appendTargetChild(el.history, el.id);
            undoHistory = undoHistory.filter((u:IHistory,i:number) => i !== index);
        }
    });

    return {
        ...state,
        undoHistory: undoHistory,
        redoHistory: redoHistory
    };
}

const redo = (state:IAppState) => {
    let undoHistory:IHistory[] = [...state.undoHistory];
    let redoHistory:IHistory[] = [...state.redoHistory];

    redoHistory.forEach((el:IHistory,index:number) => {
        if(index===redoHistory.length-1){
            undoHistory = [...undoHistory, {id:el.id, history:el.history}];
            appendTargetChild(el.history, el.id);
            redoHistory = redoHistory.filter((u:IHistory,i:number) => i !== index);
        }
    })

    return {
        ...state,
        undoHistory: undoHistory,
        redoHistory: redoHistory
    };
}

const setFontSize = (state:IAppState, size:number) => {
    if(size){
        state.data.forEach((row:ISegment) => {
            let editor = document.getElementById('custom-editor'+row.id)?.style;
            if(editor){
                editor.fontSize = size+'px';
            }
        })
    }
    return state;
}

const showCode = (state:IAppState) => {
    let showCode = !state.showCode;
    if(showCode){
        state.data.forEach((row:ISegment) => {
            let editor:any = document.getElementById('custom-editor'+row.id);
            let imgTag = [...(editor?.querySelectorAll('img'))];
            let insTag = [...(editor?.querySelectorAll('ins'))];
            let delTag = [...(editor?.querySelectorAll('del'))];
    
            imgTag.forEach(el => {
                el.outerHTML = el.getAttribute('alt');
            });
            insTag.forEach(el => {
                el.outerHTML = `[ins:]${el.innerHTML}[:ins]`;
            });
            delTag.forEach(el => {
                el.outerHTML = `[del:]${el.innerHTML}[:del]`;
            })
        })
    }else{
        state.data.forEach((row:ISegment) => {
            let editorHTML = document.getElementById('custom-editor'+row.id)?.innerHTML;
            if(editorHTML){
                row.t = editorHTML;
            }
        })
    }

    return {
        ...state,
        showCode: showCode
    };
}

const showWhiteSpace = (state:IAppState) => {
    let whiteSpace = !state.showWhiteSpace;
    if(whiteSpace){
        state.data.forEach((row:ISegment) => {
            row.t = row.t.replaceAll(' ','<span class="dotChar">&#8226;</span>');
        })
    }
    return {
        ...state,
        showWhiteSpace: whiteSpace
    };
}

const AppReducer = (state:IAppState, action:IAction) => {
    switch (action.type) {
        case 'UPDATE_DATA':
            return {
                ...state,
                data: action.payload
            }
        case 'ADD_HISTORY':
            return {...state,
                undoHistory: [...state.undoHistory, action.payload]
            }
        case 'SET_FONT_SIZE':
            return setFontSize(state, action.payload);
        case 'UNDO':
            return undo(state);
        case 'REDO':
            return redo(state);
        case 'SHOW_CODE':
            return showCode(state);
        case 'WHITE_SPACES':
            return showWhiteSpace(state);
        default:
            return state;
    }

}

export default AppReducer;