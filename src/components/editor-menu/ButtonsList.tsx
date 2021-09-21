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
import CodeIcon from '@material-ui/icons/Code';
import MemoryIcon from '@material-ui/icons/Memory';
import { ReactComponent as TrackChanges } from '../../shared/icons/track-changes.svg';
import { ReactComponent as ListSearch } from '../../shared/icons/list-search.svg';
import { ReactComponent as VerifyChanges } from '../../shared/icons/verify-changes.svg';
import { ReactComponent as Filter } from '../../shared/icons/filter.svg';


const ButtonsList = [
    [
        {name:'Confirm', icon:<CheckIcon />, options:['Confirm', 'Confirm All Segments']}
    ],
    [
        {name:'Copy', icon:<FileCopyOutlinedIcon />, options:['Copy', 'Copy to All Empty']},
        {name:'Clear', icon:<FormatClearOutlinedIcon />, options:['Clear', 'Clear All']}
    ],
    [
        {name:'Merge', icon:<MergeTypeOutlinedIcon />},
        {name:'Split', icon:<CallSplitOutlinedIcon />}
    ],
    [{name:'Insert Tag', icon:<CodeIcon />}],
    [
        {name:'Undo', icon:<UndoOutlinedIcon />},
        {name:'Next', icon:<RedoOutlinedIcon />}
    ],
    [{name:'Whitespace', icon:<VisibilityIcon />}],
    [
        {name:'PT', icon:<TranslateOutlinedIcon />, options:['Option 1', 'Option 2']},
        {name:'MT', icon:<MemoryIcon />, options:['Option 1', 'Option 2']}
    ],
    [
        {name:'Track Changes', icon:<TrackChanges />},
        {name:'Accept', icon:<DoneAllIcon />, options:['Accept Segment Changes', 'Accept All Changes']},
        {name:'Reject', icon:<ClearIcon />, options:['Reject Segment Changes', 'Reject All Changes']}
    ],
    [{name:'Replace', icon:<ListSearch />}],
    [{name:'Verify', icon:<VerifyChanges />}],
    [
        {name:'All Segments', icon:<Filter />, options:['Option 1', 'Option 2']}
    ],
];

export default ButtonsList;