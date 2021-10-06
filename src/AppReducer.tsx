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
            undoHistory = undoHistory.filter((u:IHistory,i:number) => i !== index);
            appendTargetChild(el.history, el.id);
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
            let sourceTd = document.getElementById('source-td'+row.id)?.style;
            if(editor && sourceTd){
                editor.fontSize = size+'px';
                sourceTd.fontSize = size+'px';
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
            let editorHTML = document.getElementById('custom-editor'+row.id);
            if(editorHTML){
                console.log('render')
                editorHTML.innerHTML = renderTags(editorHTML.innerHTML);
            }
        })
    }

    return {
        ...state,
        undoHistory:[],
        redoHistory:[],
        showCode: showCode
    };
}

const addHisotry = (state:IAppState, action:IAction) => {
    let maxLimit = (state.redoHistory.length+state.undoHistory.length);
    if(maxLimit > 10){
        state.undoHistory.shift();
    }
    state.undoHistory = [...state.undoHistory, action.payload]
    return state;
}

const showWhiteSpace = (state:IAppState) => {
    let showWhiteSpace= !state.showWhiteSpace;
    if(showWhiteSpace){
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
            });
            let newText = editor.textContent.replaceAll(' ','<p class="dotChar">&#8226;</p>');
            console.log(renderTags(newText))
            editor.innerHTML = renderTags(newText);
            editor = editor;

        })
    }else{
        state.data.forEach((row:ISegment) => {
            let editor:any = document.getElementById('custom-editor'+row.id);
            let allDots = [...(editor?.getElementsByClassName('dotChar'))];
            console.log(allDots)
            allDots.forEach(el => {
                el.outerHTML = ' ';
            });
        })
    }

    return {
        ...state,
        showCode:false,
        showWhiteSpace: showWhiteSpace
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
            return addHisotry(state, action)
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