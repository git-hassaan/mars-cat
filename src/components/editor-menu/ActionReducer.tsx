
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

const ActionReducer = (state:IState, action:IAction) => {
    switch (action.type) {
        case 'TRACK_CHANGES':
            return {
                ...state,
                trackChanges:!state.trackChanges
            }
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