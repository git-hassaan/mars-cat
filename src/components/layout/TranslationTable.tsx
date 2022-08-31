import React, { useEffect, useState } from "react";
import { Avatar,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    TextField,
  //  Tooltip 
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import { useRenderTags } from "src/helpers";
import { IAppState, ISegment } from "src/interfaces";
import useStyles from "../../pages/home/HomeStyles";
import Menu from "../../components/menu/Menu";
import {Markup} from 'interweave';
import { HandleReplaceWith , HandleReplaceAll, ClickPropagationFlow,
    RightClickFunction,TargetKeyUp} from 'src/components/index';
interface IProps{
    appState: IAppState,
    appDispatch: Function,
}

const TranslationTable = ({appState, appDispatch}:IProps) => {
	const classes = useStyles();
    const [caseSensitive, setCaseSensitive] = useState(false);
    const [translationData, setTranslationData]:any = useState([]);
    const [translationDataCount, setTranslationDataCount] = useState(0);
    const [selected, setSelected] = useState<string|number>('');
    const {renderTags} = useRenderTags();
     /* ContextMenu code */
    const [x, setX] = useState<any>(0);
    const [y, setY] = useState<any>(0);
    const [showMenu, setShowMenu] = useState(false);
    // const [sourceSearch, setSourceSearch] = useState(false);
    const [disableReplace, setDisableReplace] = useState(true);
    const [disableReplaceAll, setDisableReplaceAll] = useState(true);
    const [value, setValue] = useState("");
    const [targetValue, setTargetValue] = useState("");

    const [sourceDiv, setSourceDiv] = useState("");

    const handleContextMenu = (e:any) => {
        e.preventDefault();
        e.clientX + 347 > window.innerWidth ? setX(`${window.innerWidth - 377}px`) : setX(e.clientX);
        if(e.clientY<350){
            if(window.scrollY>320 && window.scrollY < 360){
                setY(`${e.clientY+250}px`);
            } 
            else 
            {
                setY(`${e.clientY+0}px`);
            }
        }
        else if(e.clientY > 650 && window.scrollY > 360) {
            setY(`${e.clientY-10}px`);
        }
        else{
            setY(`${e.clientY-50}px`);
        }
        setShowMenu(true);
    }
  
    useEffect(() => {
        var temp:any=[];
        for (let index = 0; index < appState.data.length; index++) {
            const element = appState.data[index];
            let propFlag=0;
            appState.data.forEach((element2:any) => 
            {
                if(element.s=== element2.s)
                propFlag++;
            })
            if(propFlag>1)
            {
                const allObjects = Object.assign( element,{'propagation':true,'propagationId':element.s?.length>20?element.s.substring(0,20):element.s}); // 'propagationId':index
                temp.push(allObjects); 
            }
            else{
                temp.push(element); 
            }
        }
        setTranslationData(temp);
        const handleClick  = () => {
            setShowMenu(false);
        };
        document.addEventListener("click", handleClick);
        // document.addEventListener("contextmenu", handleContextMenu);
        return () => {
            document.removeEventListener("click", handleClick);
            document.removeEventListener("contextmenu", handleContextMenu);
        };
    },[appState.data]
    );
    /* End ContextMenu */

    const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCaseSensitive(event.target.checked);
    };

    const handleInput = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        let rowHtml = e.target.innerHTML;
        let lastRedoH = appState.redoHistory[appState.redoHistory.length-1];
        let lastUndoH = appState.undoHistory[appState.undoHistory.length-1];
        let redoFound = (lastRedoH && lastRedoH.history === rowHtml);
        let undoFound = (lastUndoH && lastUndoH.history === rowHtml);
        if(!redoFound && !undoFound){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: rowHtml
                }
            })
        }
    }

    const menuData =async (exec:string)=>{
        let targetDivContent:any = document?.getElementById('custom-editor'+selected);
        let res:any =await RightClickFunction(exec,translationData,targetDivContent,onRightClickData,selected,flag);
        if(res && res.length>0)
        {
            setTranslationData(res);
        }             
    }

    const [onRightClickData,setOnRightClickData]:any=useState();

    const handleFocus = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        setSelected(row.id);
        setOnRightClickData(row.t);
        let element = document.getElementById('custom-editor'+row.id);
        element?.addEventListener("contextmenu", handleContextMenu);
        element?.addEventListener('paste', function(e:any){
            var text = e.clipboardData.getData('text/plain')
            document.execCommand('insertHTML', false, renderTags(text))
            e.preventDefault()
        });
        let oldUndoH = [...appState.undoHistory];
        let findRow = oldUndoH.find(undoH => undoH.id === row.id);
        if(findRow === undefined){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: e.target.innerHTML
                }
            })
        }
        setFlag('t');
    }

    const [flag,setFlag]:any=useState();

    const handleFocusSource = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        setFlag('s');
        setSelected(row.id);
        // setOnSourceClickData(row.s);
        let element = document.getElementById('source-td'+row.id);
        element?.addEventListener("contextmenu", handleContextMenu);
        element?.addEventListener('paste', function(e:any){
            var text = e.clipboardData.getData('text/plain')
            document.execCommand('insertHTML', false, renderTags(text))
            e.preventDefault()
        });
        let oldUndoH = [...appState.undoHistory];
        let findRow = oldUndoH.find(undoH => undoH.id === row.id);
        if(findRow === undefined){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: e.target.innerHTML
                }
            })
        }
    }

    const iconArr = [ 
        // <Icons.EditIcon className="custom_icon" />,
        <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar>,
        <Icons.CheckCircleIcon className="color_success" />,
        <Icons.ErrorIcon color="secondary" />,
        <Icons.LockIcon />,
        <Icons.CheckCircleIcon color="primary" />,
        <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar>,
        <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar>,
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar>,
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">CM</Avatar>
    ];

    const getIconRandom = (index:any) => {
        let ind = index >= 9 ? index % 9 : index;
        let ramdomNo = Math.floor(ind)
        return iconArr[ramdomNo];
    };

    const searchTargetText = (e:any) =>{
        if(e.target.value !== "") {
            setTargetValue(e.target.value);
            let filteredData:any = [];
            // for(let i = 0; i < translationData.length; i++) {
            //     if(translationData[i].t.toLowerCase().includes(e.target.value.toLowerCase())) {
            //         filteredData.push(translationData[i]);
            //     }
            // }
            for(let i = 0; i < translationData.length; i++) {
                let searchVal = e.target.value;
                let searchString = translationData[i].t;
                if(!caseSensitive) {
                    searchVal = searchVal?.toLowerCase();
                    searchString = searchString?.toLowerCase();
                }
                if(searchVal?.includes(' ')){
                    if(searchString.includes(searchVal)) {
                        filteredData.push(translationData[i]);
                    }
                }
                else{
                    searchString.split(' ').forEach((element:any) => {
                        if(element.includes(searchVal)) {
                            filteredData.push(translationData[i]);
                        }
                    });
                }
            }
            setTranslationDataCount(filteredData.length);
            // setTranslationData(filteredData);
        } else {
            setTargetValue(e.target.value);
            setTranslationDataCount(0);
            // setTranslationData(appState && appState.data?appState.data:[]);
        }
    }

    const searchSourceText = (e:any) =>{
        if(e.target.value !== "") {
            setValue(e.target.value);
            let filteredData:any = [];
            for(let i = 0; i < translationData.length; i++) {
                let searchVal = e.target.value;
                let searchString = translationData[i].s;

                if(!caseSensitive) {
                    searchVal = searchVal?.toLowerCase();
                    searchString = searchString?.toLowerCase();
                }
                if(searchVal?.includes(' ')){
                    if(searchString.includes(searchVal)) {
                        filteredData.push(translationData[i]);
                    }
                }
                else{
                    searchString.split(' ').forEach((element:any) => {
                        if(element.includes(searchVal)) {
                            filteredData.push(translationData[i]);
                        }
                    });
                }
            }
            setTranslationDataCount(filteredData.length);
            // setTranslationData(filteredData);
        } 
        else 
        {
            setValue(e.target.value);
            setTranslationDataCount(0);
            // setTranslationData(appState && appState.data?appState.data:[]);
        }
    }

    const [replaceValue, setReplaceValue] = useState("");

    const replaceText = (e:any) => {
        const newValue = e.currentTarget.value;
        setReplaceValue(newValue);
        setDisableReplace(e.target.value === '');
        setDisableReplaceAll(e.target.value === '');
    }

    function escapeRegExp(string:any) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
    }
    
    function replaceAll(str:any, find:any, replace:any) {
        return str.replace(new RegExp(escapeRegExp(find), 'g'), replace);
    }

    const handleReplaceWith =async(e:any) =>{
        if(value !== "" || targetValue !== "") {
            let replacedData:any =await HandleReplaceWith({targetValue,translationData,value,caseSensitive,replaceAll,replaceValue});
            if(replacedData && replacedData.length>0)
            setTranslationData(replacedData);
        }
    }

    const handleReplaceAll =async (e:any) =>{
        if(value !== "" || targetValue !== "") {
            let replacedData:any =await HandleReplaceAll({targetValue,translationData,value,caseSensitive,replaceAll,replaceValue});
            if(replacedData && replacedData.length>0)
            setTranslationData(replacedData);
        }
    }

    const handleClearFilters = (e:any) =>{
        setValue('');
        setTargetValue('');
    }

    const style = ():any =>{
        return{
            webkitUserModify: 'read-only',
        };
    };

	return (
		<Box>  
            {showMenu ? 
            <Menu x={x} y={y} showMenu={showMenu} menuData={menuData} flag={flag}/>
            : ''}
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3} display="flex" justifyContent="flex-start">
                    <Box className={classes.searchIcon} mr={2.75}>
                        <Icons.ListSearchIcon className="custom_icon" />
                    </Box>
                    <Box className={classes.fieldWrap} position="relative">
                        <TextField 
                            variant="outlined" 
                            size="small" 
                            placeholder="Original" 
                            onChange={searchSourceText} 
                            value={value}
                        />
                        <TextField 
                            variant="outlined" 
                            size="small" 
                            onChange={searchTargetText} 
                            placeholder="Translation" 
                            value={targetValue}
                        />
                        <TextField 
                            variant="outlined" 
                            size="small" 
                            placeholder="Replace with" 
                            className={classes.replaceWithField} 
                            onChange={replaceText}
                        />
                        <Box position="absolute" bottom={0} right={-220}>
                            <Button 
                                size="small" 
                                variant="contained" 
                                color="primary" 
                                className={classes.replaceBtn} 
                                disabled={disableReplace} 
                                onClick={handleReplaceWith}
                            >
                                Replace
                            </Button>
                            <Button 
                                size="small" 
                                variant="contained" 
                                color="primary" 
                                className={classes.replaceBtn} 
                                disabled={disableReplaceAll}
                                onClick={handleReplaceAll}
                            >
                                Replace All
                            </Button>
                        </Box>
                    </Box>
                    <Box height={48} ml={3} mt={-1} display="flex">
                        <FormControlLabel
                            control={<Checkbox checked={caseSensitive} onChange={handleCaseCheck} name="caseSensitive" />}
                            label="Aa"
                        />
                        {value ? 
                            <IconButton onClick={searchSourceText}>
                                <Icons.CachedRoundedIcon />
                            </IconButton>
                            :targetValue ?
                                <IconButton onClick={searchTargetText}>
                                    <Icons.CachedRoundedIcon />
                                </IconButton>
                            :
                            <IconButton disabled>
                                <Icons.CachedRoundedIcon />
                            </IconButton>
                        }
                        <IconButton onClick={handleClearFilters} style={{width:48}}>
                            <Icons.CleanIcon className="custom_icon" />
                        </IconButton>
                        {translationDataCount ? 
                        <Box p={2} color={'#7f7f7f'}>
                            Found:<span style={{marginLeft: "4px", color: "#7f7f7f", fontWeight: "bold"}}>{translationDataCount}</span>
                        </Box> : ""}
                    </Box>
                </Box>
                <Divider />
                <Box p={3}>
                    <TableContainer>
                        <Table className={`${classes.translationTable} custom-table`} aria-label="simple table">
                            <TableBody>
                                {translationData && translationData.map((row:ISegment,ind:any) => {

                                   return <TableRow key={row.id} className={`${selected===row.id ? 'active':''}`}>
                                        <TableCell>
                                            <Box 
                                                display="flex" 
                                                justifyContent="space-between" 
                                                alignItems="baseline"
                                            >
                                                <Box width={'15px'}>
                                                    {row.id } 
                                                </Box>
                                               
                                                {(row?.propagation == true || row?.propagation == false) && 
                                                     <Box marginLeft={'4px'}>
                                                        <IconButton style={{padding: "8px"}}
                                                            onClick={e=>
                                                             ClickPropagationFlow(e,row.id,translationData,setTranslationData)
                                                            }>
                                                            <Icons.LinkOutlinedIcon color={ (translationData.length>0 && translationData[ind]['propagation']) ? "primary":"disabled"} className="font_14" /> 
                                                        </IconButton> 
                                                    </Box>
                                                } 
                                            </Box>
                                        </TableCell>
                                        <TableCell 
                                            id={"source-td"+row.id}
                                            contentEditable
                                            suppressContentEditableWarning={false}
                                            onFocus={(e:any) => handleFocusSource(e,row)}
                                            onDrop={e => e.preventDefault()}
                                            onKeyUp={e=> TargetKeyUp(e,menuData)}
                                            onInput={(e:any) => handleInput(e,row)}
                                        >
                                            <div style={style()} dangerouslySetInnerHTML={{ __html: renderTags(row.s)}} />
                                            <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.CheckRoundedIcon color="primary" />
                                                {getIconRandom(ind)}                                               
                                            </Box>
                                        </TableCell>
                                        <TableCell 
                                            id={"custom-editor"+row.id} 
                                            suppressContentEditableWarning={true}
                                            // contentEditable   
                                            // @ts-ignore
                                            onInput={e => handleInput(e,row)}
                                            // @ts-ignore
                                            onFocus={e => handleFocus(e,row)}
                                            onDrop={e => e.preventDefault()}
                                            onKeyUp={e=> TargetKeyUp(e,menuData)}
                                        >    
                                        <Markup  
                                           className='editorjs'
                                           content={renderTags(row.t)}
                                        />            
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.HelpOutlineRoundedIcon />
                                                <Icons.WarningIcon color="primary" />
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default React.memo(TranslationTable);