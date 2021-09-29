import * as Icons from 'src/material-ui'

const ButtonsList = [
    [
        {name:'Confirm', icon:<Icons.CheckIcon />, options:['Confirm', 'Confirm All Segments'], type:'NONE'}
    ],
    [
        {name:'Copy', icon:<Icons.CopyIcon />, options:['Copy', 'Copy to All Empty'], type:'NONE'},
        {name:'Clear', icon:<Icons.FormatClearOutlinedIcon />, options:['Clear', 'Clear All'], type:'NONE'}
    ],
    [
        {name:'Bold', icon:<Icons.FormatBoldIcon />, type:'BOLD'},
        {name:'Underline', icon:<Icons.FormatUnderlinedIcon />, type:'UNDERLINE'},
        {name:'Square', icon:<Icons.SupScriptIcon />, type: 'SUPERSCRIPT'},
        {name:'Italic', icon:<Icons.FormatItalicIcon />, type:'ITALIC'},
        {name:'Line Through', icon:<Icons.StrikethroughSIcon />, type:'STRIKE_THROUGH'},
        {name:'Square', icon:<Icons.SubScriptIcon />, type:'SUBSCRIPT'},
    ],
    [
        {name:'Merge', icon:<Icons.MergeTypeOutlinedIcon />, type:'NONE'},
        {name:'Split', icon:<Icons.CallSplitOutlinedIcon />, type:'NONE'}
    ],
    [{name:'Insert Tag', icon:<Icons.CodeIcon />, type:'NONE'}],
    [
        {name:'Undo', icon:<Icons.UndoOutlinedIcon />, type:'UNDO'},
        {name:'Next', icon:<Icons.RedoOutlinedIcon />, type:'REDO'}
    ],
    [{name:'Whitespace', icon:<Icons.VisibilityIcon />, type:'NONE'}],
    [
        {name:'PT', icon:<Icons.TranslateOutlinedIcon />, options:['Option 1', 'Option 2'], type:'NONE'},
        {name:'MT', icon:<Icons.MemoryIcon />, options:['Option 1', 'Option 2'], type:'NONE'}
    ],
    [
        {name:'Track Changes', icon:<Icons.TrackChangesIcon />, type:'TRACK_CHANGES'},
        {name:'Accept', icon:<Icons.DoneAllIcon />, options:['Accept Segment Changes', 'Accept All Changes'], type:'NONE'},
        {name:'Reject', icon:<Icons.RejectChangesIcon />, options:['Reject Segment Changes', 'Reject All Changes'], type:'NONE'}
    ],
    [{name:'Replace', icon:<Icons.ListSearchIcon />, type:'NONE'}],
    [{name:'Verify', icon:<Icons.VerifyChangesIcon />, type:'NONE'}],
    [
        {name:'All Segments', icon:<Icons.FilterIcon />, options:['Option 1', 'Option 2'], type:'NONE'}
    ],
];

export default ButtonsList;