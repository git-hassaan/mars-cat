import { IAppState, IHistory, ISegment } from './interfaces/SegmentType';
import data from 'src/shared/json/english.json';
import { stringToHTML } from './helpers';

interface IAction{
    type:string,
    payload: any
}

export const initialState: IAppState = {
    undoHistory: [],
    redoHistory: [],
    data: data.segments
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
            console.log(row)
            let editor = document.getElementById('custom-editor'+row.id)?.style;
            if(editor){
                editor.fontSize = size+'px';
            }
        })
    }
    return state;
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
        default:
            return state;
    }

}

export default AppReducer;