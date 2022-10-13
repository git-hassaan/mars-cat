import { trackChanges } from "src/helpers";
import { ISegment } from "src/interfaces";

export interface IState {
    trackChanges: boolean;
    basic: any;
    common: any;
    advance: any;
    excludeSegments: any;
}
interface IAction {
    type: string,
    payload?: any
}

export const intialState: IState = {
    trackChanges: false,
    basic: [
        {
            name: "inconsistency_target",
            check: false,
            expand: [
                {
                    name: "ignore_case_t",
                    check: false,
                },
                {
                    name: "ignore_tags_t",
                    check: false,
                },
                {
                    name: "ignore_punctuation_t",
                    check: false,
                },
            ],
        },
        {
            name: "inconsistency_source",
            check: false,
            expand: [
                {
                    name: "ignore_case",
                    check: false,
                },
                {
                    name: "ignore_tags",
                    check: false,
                },
                {
                    name: "ignore_punctuation",
                    check: false,
                },
            ],
        },
        {
            name: "empty_translation",
            check: false,
        },
        {
            name: "target_same_source",
            check: false,
        },
    ],
    common: [
        {
            name: "punctuation_mismatch",
            check: false,
            expand: [
                {
                    name: "incorrect_punctuation",
                    check: false,
                },
                {
                    name: "multiple_punctuation",
                    check: false,
                },
                {
                    name: "extra_spaces_punctuation",
                    check: false,
                },
                {
                    name: "missing_spaces_punctuation",
                    check: false,
                },
                {
                    name: "trailing_space",
                    check: false,
                },
                {
                    name: "bracket_mismatch",
                    check: false,
                },
                {
                    name: "source_target_mismatch",
                    check: false,
                },
            ],
        },
        {
            name: "tag_mismatch",
            check: false,
        },
        {
            name: "url_missmatch",
            check: false,
        },
        {
            name: "camel_missmatch",
            check: false,
        },
        {
            name: "uppercase_missmatch",
            check: false,
        },
        {
            name: "alphanumeric_missmatch",
            check: false,
        },
        {
            name: "numeric_missmatch",
            check: false,
        },
        {
            name: "variable_missmatch",
            check: false,
            value: "\\{\\d+}",
        },
        {
            name: "keyterm_missmatch",
            check: false,
            expand: [{ term: "Hello", translation: "你好" }],
        },
        {
            name: "spaces_check",
            check: false,
            expand: [
                {
                    name: "multiple_spaces",
                    check: false,
                },
                {
                    name: "zero_spaces",
                    check: false,
                },
            ],
        },
        {
            name: "repeated_words",
            check: false,
        },
        {
            name: "forbidden_words",
            check: false,
            value: "alpha beta gemma mega gega",
        },
        {
            name: "not_confirmed",
            check: false,
        },
        {
            name: "fuzzy_match",
            check: false,
        },
    ],
    advance: [
        {
            name: "spell_check",
            check: false,
        },
        {
            name: "translation",
            check: false,
            expand: [
                {
                    name: "engine",
                    value: "Google",
                },
                {
                    name: "similarity",
                    value: "50",
                },
                {
                    name: "percentage",
                    value: "1",
                },
            ],
        },
    ],
    excludeSegments: [
        {
            name: "locked",
            check: false,
        },
        {
            name: "100_matched",
            check: false,
        },
        {
            name: "context_match",
            check: false,
        },
        {
            name: "reviewed",
            check: false,
        },
    ],
};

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