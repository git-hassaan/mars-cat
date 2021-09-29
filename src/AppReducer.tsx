import { IHistory, IManageHistory } from './interfaces/SegmentType';
import { stringToHTML } from './helpers';

interface IAction{
    type:string,
    payload: IHistory
}

export const initialState:IManageHistory = {
    undoHistory: [],
    redoHistory: []
}

const appendTargetChild = (t:string,id:string|number) => {

    let editor = document.getElementById('custom-editor'+id);
    if(editor){
        editor.innerHTML = "";
        editor.appendChild(stringToHTML(t));
    }
}

const undo = (state:IManageHistory) => {
    let undoHistory:IHistory[] = [...state.undoHistory];
    let redoHistory:IHistory[] = [...state.redoHistory];

    undoHistory.forEach((el:IHistory,index:number) => {
        if(index==undoHistory.length-1){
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

const redo = (state:IManageHistory) => {
    let undoHistory:IHistory[] = [...state.undoHistory];
    let redoHistory:IHistory[] = [...state.redoHistory];

    redoHistory.forEach((el:IHistory,index:number) => {
        if(index==redoHistory.length-1){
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

const AppReducer = (state:IManageHistory, action:IAction) => {
    switch (action.type) {
        case 'ADD':
            return {...state,
                undoHistory: [...state.undoHistory, action.payload]
            }
        case 'UNDO':
            console.log('undo')
            return undo(state);
        case 'REDO':
            console.log('redo')
            return redo(state);
        default:
            return state;
    }

}

export default AppReducer;