import * as Icons from 'src/material-ui';
// import useStyles from './EditorMenuStyles';
import '../../../src/App.css';

// const classes = useStyles();

const ButtonsList: any = [
    [{
        name: 'Confirm',
        icon: <Icons.CheckIcon />,
        type: 'NONE',
        options: [
            { name: 'Confirm Segment (Ctrl+Enter)', type: 'CONFIRM' },
            { name: 'Confirm Segments of Current Page', type: 'CONFIRM_CURRENT' },
        ],
    }],
    [{
        name: 'Copy',
        icon: <Icons.CopyIcon />,
        type: 'NONE',
        options: [
            { name: 'Copy Source to Target(Ctrl+I)', type: 'COPY' },
            { name: 'Copy all Source to Target of Current Page', type: 'COPY_ALL' },
        ]
    },
    {
        name: 'Clear',
        icon: <Icons.FormatClearOutlinedIcon />,
        type: 'NONE',
        options: [
            { name: 'Clear Translation (Ctrl+D)', type: 'CLEAR' },
            { name: 'Clear All Translation of Current Page', type: 'CLEAR_ALL' },
        ]
    }],
    [
        { name: 'Bold', icon: <Icons.FormatBoldIcon />, type: 'BOLD' },
        { name: 'Underline', icon: <Icons.FormatUnderlinedIcon />, type: 'UNDERLINE' },
        { name: 'Square', icon: <Icons.SupScriptIcon />, type: 'SUPERSCRIPT' },
        { name: 'Italic', icon: <Icons.FormatItalicIcon />, type: 'ITALIC' },
        { name: 'Line Through', icon: <Icons.StrikethroughSIcon />, type: 'STRIKE_THROUGH' },
        { name: 'Square', icon: <Icons.SubScriptIcon />, type: 'SUBSCRIPT' },
    ],
    [
        { name: 'Merge', icon: <Icons.MergeTypeOutlinedIcon />, type: 'MERGE' },
        { name: 'Split', icon: <Icons.CallSplitOutlinedIcon />, type: 'SPLIT' }
    ],
    [{ name: 'Insert Tag', icon: <Icons.CodeIcon />, type: 'SHOW_CODE' }],
    [
        { name: 'Undo', icon: <Icons.UndoOutlinedIcon />, type: 'UNDO' },
        { name: 'Next', icon: <Icons.RedoOutlinedIcon />, type: 'REDO' }
    ],
    [{ name: 'Whitespace', icon: <Icons.VisibilityIcon />, type: 'WHITE_SPACES' }],
    [{
        name: 'Pre-translation',
        icon: <Icons.TranslateOutlinedIcon />,
        type: 'NONE',
    },
    {
        name: 'Machine Translation',
        icon: <Icons.MemoryIcon />,
        type: 'MACHINE_TRANSLATION',
        options: [
            { name: 'Translate this Segment', type: 'TRANSLATE_SEGMENT' },
            { name: 'Translate all Segments', type: 'TRANSLATE_ALL' },
        ]
    }],
    [{
        name: 'Track Changes',
        icon: <Icons.TrackChangesIcon />,
        type: 'TRACK_CHANGES'
    },
    {
        name: 'Accept',
        icon: <Icons.DoneAllIcon />,
        type: 'NONE',
        options: [
            { name: 'Accept Segment Changes', type: 'ACCEPT_CHANGES' },
            { name: 'Accept All Changes', type: 'ACCEPT_ALL_CHANGES' },
        ]
    },
    {
        name: 'Reject',
        icon: <Icons.RejectChangesIcon />,
        type: 'NONE',
        options: [
            { name: 'Reject Segment Changes', type: 'REJECT_CHANGES' },
            { name: 'Reject All Changes', type: 'REJECT_ALL_CHANGES' },
        ]
    }],
    [{ name: 'Replace', icon: <Icons.ListSearchIcon />, type: 'NONE' }],
    [{ name: 'Verify', icon: <Icons.VerifyChangesIcon />, type: 'VERIFY' }],
    [{
        name: 'All Segments',
        icon: <Icons.FilterIcon />,
        type: 'ALL_SEGMENTS',
        options: [
            { name: 'All Segments', type: 'ALL' },
            { name: 'Empty', type: 'EMPTY' },
            { name: 'Target Same as Source', type: 'TARGET_SAME_SOURCE' },
            { name: 'Contains Tags', type: 'CONTAINS_TAGS' },
            { name: '100% Matches', type: '100%_MATCHES' },
            { name: 'Fuzzy Matches', type: 'FUZZY_MATCHES' },
            { name: 'Context Matches', type: 'CONTEXT_MATCHES' },
            { name: 'Auto Translation', type: 'AUTO_TRANSLATION' },
            { name: 'Translated', type: 'TRANSLATED' },
            { name: 'Reviewed', type: 'REVIEWED' },
            { name: 'Rejected', type: 'REJECTED' },
            { name: 'Approved', type: 'APPROVED' },
            { name: 'Unconfirmed', type: 'UNCONFIRMED' },
            { name: 'Not Translated', type: 'NOT_TRANSLATED' },
            { name: 'Draft', type: 'DRAFT' },
            { name: 'Track Changes', type: 'TRACK_CHANGES' },
            { name: 'Locked', type: 'LOCKED' },
            { name: 'Unlocked', type: 'UNLOCKED' },
            { name: 'Error/Warning', type: 'ERROR' },
        ]
    }],
];

export default ButtonsList;