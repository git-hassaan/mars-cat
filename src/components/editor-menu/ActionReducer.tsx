import { trackChanges } from "src/helpers";
import { ISegment } from "src/interfaces";

export interface IState {
    trackChanges: boolean;
    replace: boolean;
    basic: any;
    common: any;
    advance: any;
    excludeSegments: any;
    //  showWhiteSpace: any;
}
interface IAction {
    type: string,
    payload?: any,
}

export const intialState: IState = {
    trackChanges: false,
    replace: false,
    // showWhiteSpace: false,
    basic: [
        {
            name: "inconsistency_target",
            check: true,
            expand: [
                {
                    name: "ignore_case_t",
                    check: true,
                },
                {
                    name: "ignore_tags_t",
                    check: true,
                },
                {
                    name: "ignore_punctuation_t",
                    check: false,
                },
            ],
        },
        {
            name: "inconsistency_source",
            check: true,
            expand: [
                {
                    name: "ignore_case",
                    check: true,
                },
                {
                    name: "ignore_tags",
                    check: true,
                },
                {
                    name: "ignore_punctuation",
                    check: false,
                },
            ],
        },
        {
            name: "empty_translation",
            check: true,
        },
        {
            name: "target_same_source",
            check: true,
        },
    ],
    common: [
        {
            name: "punctuation_mismatch",
            check: true,
            expand: [
                {
                    name: "incorrect_punctuation",
                    check: false,
                },
                {
                    name: "multiple_punctuation",
                    check: true,
                },
                {
                    name: "extra_spaces_punctuation",
                    check: true,
                },
                {
                    name: "missing_spaces_punctuation",
                    check: true,
                },
                {
                    name: "trailing_space",
                    check: true,
                },
                {
                    name: "bracket_mismatch",
                    check: true,
                },
                {
                    name: "source_target_mismatch",
                    check: true,
                },
            ],
        },
        {
            name: "tag_mismatch",
            check: true,
        },
        {
            name: "url_missmatch",
            check: true,
        },
        {
            name: "camel_missmatch",
            check: true,
        },
        {
            name: "uppercase_missmatch",
            check: false,
        },
        {
            name: "alphanumeric_missmatch",
            check: true,
        },
        {
            name: "numeric_missmatch",
            check: true,
        },
        {
            name: "variable_missmatch",
            check: true,
            value: "\\{\\d+}",
        },
        {
            name: "keyterm_missmatch",
            check: false,
            expand: [],
        },
        {
            name: "spaces_check",
            check: true,
            expand: [
                {
                    name: "multiple_spaces",
                    check: true,
                },
                {
                    name: "zero_spaces",
                    check: true,
                },
            ],
        },
        {
            name: "repeated_words",
            check: true,
        },
        {
            name: "forbidden_words",
            check: false,
            value: "alpha beta gemma mega gega",
        },
        {
            name: "not_confirmed",
            check: true,
        },
        {
            name: "fuzzy_match",
            check: true,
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
                    value: "90",
                },
                {
                    name: "percentage",
                    value: "10",
                },
                {
                    name: "showDiff",
                    value: false,
                }
            ],
        },
    ],
    excludeSegments: [
        {
            name: "locked",
            check: true,
        },
        {
            name: "100_matched",
            check: true,
        },
        {
            name: "context_match",
            check: true,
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

const toggleReplace = (state: IState, action: IAction) => {
    let replace = !state.replace;
    state.replace = action?.payload;
    return replace;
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

// const whiteSpaces = (state: IState, action: IAction) => {
//     let toggle = !state.showWhiteSpace;
//     const data = action.payload;
//     if (data) {
//         if (toggle) {
//             data.forEach((el: ISegment) => {
//                 let targetDoc: any = document.getElementById('custom-editor' + el.id);
//                 let sourceDoc: any = document.getElementById('source-td' + el.id);
//                 if (targetDoc || sourceDoc) {
//                     targetDoc.innerHTML = targetDoc?.textContent?.replace(/\ /g, "•");
//                     sourceDoc.innerHTML = sourceDoc?.textContent?.replace(/\ /g, "•");
//                 }
//             });
//         }
//         else {
//             data.forEach((el: ISegment) => {
//                 let targetDoc: any = document.getElementById('custom-editor' + el.id);
//                 let sourceDoc: any = document.getElementById('source-td' + el.id);
//                 if (targetDoc || sourceDoc) {
//                     targetDoc.innerHTML = targetDoc?.textContent?.replace(/\•/g, " ");
//                     sourceDoc.innerHTML = sourceDoc?.textContent?.replace(/\•/g, " ");
//                 }
//             });
//         }
//     }
//     return toggle;
// }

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
        case 'REPLACE':
            return {
                ...state,
                replace: toggleReplace(state, action)
            };
        // case 'WHITE_SPACES':
        //     return {
        //         ...state,
        //         showWhiteSpace: whiteSpaces(state, action)
        //     };
        default:
            return state;
    }
}

export default ActionReducer;