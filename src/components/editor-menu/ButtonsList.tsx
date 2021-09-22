import * as Icons from '../../material-ui'

const ButtonsList = [
    [
        {name:'Confirm', icon:<Icons.CheckIcon />, options:['Confirm', 'Confirm All Segments']}
    ],
    [
        {name:'Copy', icon:<Icons.CopyIcon />, options:['Copy', 'Copy to All Empty']},
        {name:'Clear', icon:<Icons.FormatClearOutlinedIcon />, options:['Clear', 'Clear All']}
    ],
    [
        {name:'Bold', icon:<Icons.FormatBoldIcon />},
        {name:'Underline', icon:<Icons.FormatUnderlinedIcon />},
        {name:'Square', icon:<Icons.XSquareIcon />},
        {name:'Italic', icon:<Icons.FormatItalicIcon />},
        {name:'Line Through', icon:<Icons.StrikethroughSIcon />},
        {name:'Square', icon:<Icons.XSquareIcon />},
    ],
    [
        {name:'Merge', icon:<Icons.MergeTypeOutlinedIcon />},
        {name:'Split', icon:<Icons.CallSplitOutlinedIcon />}
    ],
    [{name:'Insert Tag', icon:<Icons.CodeIcon />}],
    [
        {name:'Undo', icon:<Icons.UndoOutlinedIcon />},
        {name:'Next', icon:<Icons.RedoOutlinedIcon />}
    ],
    [{name:'Whitespace', icon:<Icons.VisibilityIcon />}],
    [
        {name:'PT', icon:<Icons.TranslateOutlinedIcon />, options:['Option 1', 'Option 2']},
        {name:'MT', icon:<Icons.MemoryIcon />, options:['Option 1', 'Option 2']}
    ],
    [
        {name:'Track Changes', icon:<Icons.TrackChangesIcon />},
        {name:'Accept', icon:<Icons.DoneAllIcon />, options:['Accept Segment Changes', 'Accept All Changes']},
        {name:'Reject', icon:<Icons.RejectChangesIcon />, options:['Reject Segment Changes', 'Reject All Changes']}
    ],
    [{name:'Replace', icon:<Icons.ListSearchIcon />}],
    [{name:'Verify', icon:<Icons.VerifyChangesIcon />}],
    [
        {name:'All Segments', icon:<Icons.FilterIcon />, options:['Option 1', 'Option 2']}
    ],
];

export default ButtonsList;