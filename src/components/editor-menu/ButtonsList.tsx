import CheckIcon from '@material-ui/icons/Check';
import FileCopyOutlinedIcon from '@material-ui/icons/FileCopyOutlined';
import FormatClearOutlinedIcon from '@material-ui/icons/FormatClearOutlined';
import MergeTypeOutlinedIcon from '@material-ui/icons/MergeTypeOutlined';
import CallSplitOutlinedIcon from '@material-ui/icons/CallSplitOutlined';
import UndoOutlinedIcon from '@material-ui/icons/UndoOutlined';
import RedoOutlinedIcon from '@material-ui/icons/RedoOutlined';
import TranslateOutlinedIcon from '@material-ui/icons/TranslateOutlined';
import VisibilityIcon from '@material-ui/icons/Visibility';
import DoneAllIcon from '@material-ui/icons/DoneAll';
import ClearIcon from '@material-ui/icons/Clear';
import PlaylistAddCheckIcon from '@material-ui/icons/PlaylistAddCheck';
import SearchIcon from '@material-ui/icons/Search';
import CodeIcon from '@material-ui/icons/Code';


const ButtonsList = [
    [
        {name:'Confirm', icon:<CheckIcon />, more:true , options:['Confirm', 'Confirm All Segments']}
    ],
    [
        {name:'Copy', icon:<FileCopyOutlinedIcon />, more:true, options:['Confirm', 'Confirm All Segments']},
        {name:'Clear', icon:<FormatClearOutlinedIcon />, more:true, options:['Confirm', 'Confirm All Segments']}
    ],
    [
        {name:'Merge', icon:<MergeTypeOutlinedIcon />, more:false},
        {name:'Split', icon:<CallSplitOutlinedIcon />, more:false}
    ],
    [
        {name:'Undo', icon:<UndoOutlinedIcon />, more:false},
        {name:'Next', icon:<RedoOutlinedIcon />, more:false}
    ],
    [{name:'MT', icon:<TranslateOutlinedIcon />, more:false}],
    [{name:'Whitespace', icon:<VisibilityIcon />, more:false}],
    [
        {name:'Accept', icon:<DoneAllIcon />, more:true, options:['Confirm', 'Confirm All Segments']},
        {name:'Refuse', icon:<ClearIcon />, more:true, options:['Confirm', 'Confirm All Segments']}
    ],
    [{name:'QA', icon:<PlaylistAddCheckIcon />, more:true, options:['Confirm', 'Confirm All Segments']}],
    [{name:'Replace', icon:<SearchIcon />, more:false}],
    [{name:'Insert Tag', icon:<CodeIcon />, more:false}],
];

export default ButtonsList;