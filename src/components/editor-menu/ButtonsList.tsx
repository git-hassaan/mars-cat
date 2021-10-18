import * as Icons from 'src/material-ui'

const ButtonsList = [
    [{
        name:'Confirm', 
        icon:<Icons.CheckIcon />,
        type:'NONE',
        options:[
            {name: 'Confirm', type:'NONE'},
            {name: 'Confirm All Segments', type:'NONE'},
        ],
    }],
    [{
        name:'Copy', 
        icon:<Icons.CopyIcon />, 
        type:'NONE',
        options:[
            {name: 'Copy', type:'NONE'},
            {name: 'Copy to All Empty', type:'NONE'},
        ]
    },
    {
        name:'Clear', 
        icon:<Icons.FormatClearOutlinedIcon />, 
        type:'NONE',
        options:[
            {name: 'Clear', type:'NONE'},
            {name: 'Clear All', type:'NONE'},
        ]
    }],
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
    [{name:'Insert Tag', icon:<Icons.CodeIcon />, type:'SHOW_CODE'}],
    [
        {name:'Undo', icon:<Icons.UndoOutlinedIcon />, type:'UNDO'},
        {name:'Next', icon:<Icons.RedoOutlinedIcon />, type:'REDO'}
    ],
    [{name:'Whitespace', icon:<Icons.VisibilityIcon />, type:'WHITE_SPACES'}],
    [{
        name:'PT', 
        icon:<Icons.TranslateOutlinedIcon />, 
        type:'NONE',
        options:[
            {name: 'Option 1', type:'NONE'},
            {name: 'Option 2', type:'NONE'},
        ]
    },
    {
        name:'MT', 
        icon:<Icons.MemoryIcon />, 
        type:'NONE',
        options:[
            {name: 'Option 1', type:'NONE'},
            {name: 'Option 2', type:'NONE'},
        ]
    }],
    [{
        name:'Track Changes', 
        icon:<Icons.TrackChangesIcon />, 
        type:'TRACK_CHANGES'
    },
    {
        name:'Accept', 
        icon:<Icons.DoneAllIcon />,
        type:'NONE',
        options:[
            {name: 'Accept Segment Changes', type:'ACCEPT_CHANGES'}, 
            {name: 'Accept All Changes', type:'ACCEPT_ALL_CHANGES'}, 
        ]
    },
    {
        name:'Reject', 
        icon:<Icons.RejectChangesIcon />,
        type:'NONE',
        options:[
            {name: 'Reject Segment Changes', type:'REJECT_CHANGES'}, 
            {name: 'Reject All Changes', type:'REJECT_ALL_CHANGES'}, 
        ]
    }],
    [{name:'Replace', icon:<Icons.ListSearchIcon />, type:'REPLACE'}],
    [{name:'Verify', icon:<Icons.VerifyChangesIcon />, type:'NONE'}],
    [{
        name:'All Segments', 
        icon:<Icons.FilterIcon />, 
        type:'NONE',
        options:[
            {name: 'Option 1', type:'NONE'},
            {name: 'Option 2', type:'NONE'},
        ]
    }],
];

export default ButtonsList;