export const tooltipTitle = (itemType: any) => {
    let title;
    switch (itemType) {
        case "CONFIRM_SEGMENT":
            title = "common.confirmSegments";
            break;
        case "COPY_TEXT":
            title = "common.copy";
            break;
        case "CLEAR_TEXT":
            title = "common.clear";
            break;
        case "PRE_TRANSLATION":
            title = "common.preTranslation";
            break;
        case "TRACK":
            title = "common.trackChanges";
            break;
        case "SEARCH":
            title = "common.search";
            break;
        case "REPLACE":
            title = "common.replace";
            break;
        case "ALL_SEGMENTS":
            title = "common.allSegments";
            break;
        case "BATCH_TASK":
            title = "common.batchTasks";
            break;
        case "MERGE":
            title = "common.mergeSegments";
            break;
        case "SPLIT":
            title = "editorMenu.splitSegments";
            break;
        case "SHOW_CODE":
            title = "editorMenu.insertTagShort"
            break;
        case "UNDO":
            title = "editorMenu.undoLastAction";
            break;
        case "REDO":
            title = "editorMenu.redoLastAction";
            break;
        case "WHITE_SPACES":
            title = "editorMenu.showWhiteSpace";
            break;
        case "VERIFY":
            title = "common.verifyDoc";
            break;
        case "ACCEPT":
            title = "editorMenu.acceptChanges";
            break;
        case "REJECT":
            title = "editorMenu.rejectChanges";
            break;
        case "LOCK":
            title = "editorMenu.lockSelectedSegments";
            break;
        case "UNLOCK":
            title = "editorMenu.unlockSelectedSegments";
            break;
        case "ADD_TERM":
            title = "menu.addNewTerm";
            break;
        case "ASK_QUESTION":
            title = "common.askQuestion";
            break;
        default:
            title = "";
    }
    return title;
};

export const handleTooltip = (item: any) => {
    if (item.length === 1) return true;
};
