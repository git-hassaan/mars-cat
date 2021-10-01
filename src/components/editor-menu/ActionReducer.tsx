import { trackChanges } from "src/helpers";
import { ISegment } from "src/interfaces";

interface IState{
    trackChanges: boolean,
}

interface IAction{
    type: string,
    payload?:any
}

export const intialState:IState = {
    trackChanges: false
}

const executeCommand = (value:string, state:IState) => {
    document.execCommand(value);
    return state;
}

const toggleTrackChanges = (state:IState, action:IAction) => {
    let track = !state.trackChanges;
    if(action.payload){
        if(track){
            action.payload.forEach((el:ISegment) => {
                let row = document.getElementById('custom-editor'+el.id);
                row?.addEventListener('beforeinput', trackChanges, false);
            });
        }else{
            action.payload.forEach((el:ISegment) => {
                let row = document.getElementById('custom-editor'+el.id);
                row?.removeEventListener('beforeinput', trackChanges, false);
            });
        }
    }
    return track;
};

const removeInsTag = (parent:any) => {
    let rowIns = parent?.getElementsByTagName('ins');
    if(rowIns){
        // @ts-ignore
        let insArr = [...rowIns];
        insArr.forEach(item => item.remove());
    }
}

const replaceInsStr = (parent:any) => {
    if(parent){
        let rowIns = parent?.getElementsByTagName('ins');
        if(rowIns){
            // @ts-ignore
            let insArr = [...rowIns];
            insArr.forEach(item => {
                
                item.outerHTML = item.innerHTML;
            });
        }
    }
}


const acceptChanges = (state:IState) => {
    let row = document.querySelectorAll<HTMLElement>('.MuiTableRow-root.active td:nth-child(4)')[0];
    replaceInsStr(row)
    return state;
}

const rejectChanges = (state:IState) => {
    let row = document.querySelectorAll<HTMLElement>('.MuiTableRow-root.active td:nth-child(4)')[0];
    removeInsTag(row);
    return state;
}


const acceptAllChanges = (state:IState, action:IAction) => {
    const { payload } = action;
    if(payload){
        const { data } = payload;
        data.forEach((el:ISegment) => {
            let row = document.getElementById('custom-editor'+el.id);
            replaceInsStr(row)
        });
    }
    return state;
}

const rejectAllChanges = (state:IState, action:IAction) => {
    const { payload } = action;
    if(payload){
        const { data } = payload;
        data.forEach((el:ISegment) => {
            let row = document.getElementById('custom-editor'+el.id);
            removeInsTag(row)
        });
    }
    return state;
}


const ActionReducer = (state:IState, action:IAction) => {
    switch (action.type) {
        case 'TRACK_CHANGES':
            return {
                ...state,
                trackChanges: toggleTrackChanges(state ,action)
            };
        case 'ACCEPT_CHANGES':
            return acceptChanges(state);
        case 'ACCEPT_ALL_CHANGES':
            return acceptAllChanges(state, action);
        case 'REJECT_CHANGES':
            return rejectChanges(state)
        case 'REJECT_ALL_CHANGES':
            return rejectAllChanges(state, action)
        case 'BOLD':
            return executeCommand('bold', state)
        case 'ITALIC':
            return executeCommand('italic', state)
        case 'STRIKE_THROUGH':
            return executeCommand('strikethrough', state)
        case 'UNDERLINE':
            return executeCommand('underline', state)
        case 'SUPERSCRIPT':
            return executeCommand('superscript', state)
        case 'SUBSCRIPT':
            return executeCommand('subscript', state)
       
            
        default:
            return state;
    }
}

export default ActionReducer;