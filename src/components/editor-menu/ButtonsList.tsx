import * as Icons from 'src/material-ui'

const ButtonsList = [
    [
        {name:'Confirm', icon:<Icons.CheckIcon />, options:['Confirm', 'Confirm All Segments']}
    ],
    [
        {name:'Copy', icon:<Icons.CopyIcon />, options:['Copy', 'Copy to All Empty']},
        {name:'Clear', icon:<Icons.FormatClearOutlinedIcon />, options:['Clear', 'Clear All']}
    ],
    [
        {name:'Bold', icon:<Icons.FormatBoldIcon />, type:'bold'},
        {name:'Underline', icon:<Icons.FormatUnderlinedIcon />, type:'underline'},
        {name:'Square', icon:<Icons.SupScriptIcon />, type: 'superscript'},
        {name:'Italic', icon:<Icons.FormatItalicIcon />, type:'italic'},
        {name:'Line Through', icon:<Icons.StrikethroughSIcon />, type:'strikethrough'},
        {name:'Square', icon:<Icons.SubScriptIcon />, type:'subscript'},
    ],
    [
        {name:'Merge', icon:<Icons.MergeTypeOutlinedIcon />},
        {name:'Split', icon:<Icons.CallSplitOutlinedIcon />}
    ],
    [{name:'Insert Tag', icon:<Icons.CodeIcon />}],
    [
        {name:'Undo', icon:<Icons.UndoOutlinedIcon />, type:'undo'},
        {name:'Next', icon:<Icons.RedoOutlinedIcon />, type:'redo'}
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