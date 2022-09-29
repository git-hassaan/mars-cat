import { trackChanges } from "src/helpers";
import { ISegment } from "src/interfaces";

export interface IState {
    trackChanges: boolean,
}
interface IAction {
    type: string,
    payload?: any
}

export const intialState: IState = {
    trackChanges: false
}

const executeCommand = (commandId: string, state: IState) => {
    if (document)
        document.execCommand(commandId);

    return { ...state };

}

const toggleTrackChanges = (state: IState, action: IAction) => {
    let track = !state.trackChanges;
    if (action.payload) {
        if (track) {
            action.payload.forEach((el: ISegment) => {
                let row = document.getElementById('custom-editor' + el.id);
                row?.addEventListener('beforeinput', trackChanges);
            });
        } else {
            action.payload.forEach((el: ISegment) => {
                let row = document.getElementById('custom-editor' + el.id);
                row?.removeEventListener('beforeinput', trackChanges);
            });
        }
    }
    return track;
};

const insTagAction = (parent: any, act: IAction) => {
    let rowIns: any = parent.querySelectorAll('ins,u');
    let { type } = act;
    if (rowIns) {
        let insArr = [...rowIns];
        insArr.forEach(item => {
            if (type === "ACCEPT_CHANGES" || type === "ACCEPT_ALL_CHANGES") {
                item.outerHTML = item.innerHTML;
            } else {
                item.remove()
            }
        });
    }
}

const acceptReject = (state: IState, action: IAction) => {
    let row = document.querySelectorAll<HTMLElement>('.MuiTableRow-root.active td:nth-child(4)')[0];
    insTagAction(row, action)
    return state;
}

const acceptRejectAll = (state: IState, action: IAction) => {
    const { payload } = action;
    if (payload) {
        const { data } = payload;
        data.forEach((el: ISegment) => {
            let row = document.getElementById('custom-editor' + el.id);
            insTagAction(row, action)
        });
    }
    return state;
}

const ActionReducer = (state: IState, action: IAction) => {
    switch (action.type) {
        case 'TRACK_CHANGES':
            return {
                ...state,
                trackChanges: toggleTrackChanges(state, action)
            };
        case 'ACCEPT_CHANGES':
            return acceptReject(state, action);
        case 'ACCEPT_ALL_CHANGES':
            return acceptRejectAll(state, action);
        case 'REJECT_CHANGES':
            return acceptReject(state, action)
        case 'REJECT_ALL_CHANGES':
            return acceptRejectAll(state, action)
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