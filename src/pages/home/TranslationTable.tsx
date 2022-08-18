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
import useStyles from "./HomeStyles";
import Menu from "../../components/menu/Menu";
// import Editor from '../../components/marsEditor';
import {Markup} from 'interweave';
// import { setSourceMapRange } from "typescript";
interface IProps{
    appState: IAppState,
    appDispatch: Function,
}
// interface IDifObjYo {
//      part: any,
//   }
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

    const handleContextMenu = 
        (e:any) => {
        e.preventDefault();
        e.clientX + 347 > window.innerWidth ? setX(`${window.innerWidth - 377}px`) : setX(e.clientX);
        // if(e.clientY + 477 > window.innerHeight){
        //     console.log("greater")
        //    setY(`${window.innerHeight - 375}px`);
        // }else if(e.clientY + 477 < window.innerHeight){
        //     console.log("smaller")
        //     setY(`${window.innerHeight - 570}px`);
        // }   
     

        if(e.clientY<350){
            if(window.scrollY>320 && window.scrollY < 360){
                setY(`${e.clientY+250}px`);
            } else {
                setY(`${e.clientY+0}px`);
            }
        }else if(e.clientY > 650 && window.scrollY > 360) {
            setY(`${e.clientY-10}px`);
        }else{
            setY(`${e.clientY-50}px`);
        }
        // e.pageY + 477 < window.innerHeight ? setYPos(`${window.innerHeight - 525}px`) : setYPos(`${e.pageY}px`);
        // setX(e.clientX);
        // setY(e.clientY - window.innerHeight+900);
        setShowMenu(true);
        }
  
    useEffect(() => {
        setTranslationData(appState.data)
        const handleClick  = () => {
            setShowMenu(false);
        };
        document.addEventListener("click", handleClick);
        // document.addEventListener("contextmenu", handleContextMenu);
        return () => {
        document.removeEventListener("click", handleClick);
        document.removeEventListener("contextmenu", handleContextMenu);
        };
    },[appState.data]);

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
        let sourceDivContent:any = document?.getElementById('source-td'+selected);
        let temp= translationData;
 
      switch (exec) {
        case 'copy':
           // console.log('copy ',selected);
            navigator?.clipboard?.writeText(onRightClickData).then(function() {
              console.log('Async: Copying to clipboard was successful!');
            }, function(err) {
              console.error('Async: Could not copy text: ', err);
            });  
            
            break;
        case 'cut':
           // console.log('cut ',selected);
            navigator?.clipboard?.writeText(onRightClickData).then(function() {
                temp.forEach((element:any) => {
                    if(element.id===selected){
                        element.t=' ';
                      //  console.log('cut ==> ',element.t);
                        if(targetDivContent?.innerHTML){
                            targetDivContent.innerHTML =' ';
                            console.log('cut ==> ',element.t);            
                        }
                    }
                   
                });
               setTranslationData(temp);
              }, function(err) {
                console.error('Async: Could not copy text: ', err);
              });
            break; 
          
        case 'paste':  
                const text = await navigator?.clipboard?.readText();
            
                temp.forEach((element:any) => {
                    if(element.id===selected){
                        let t=element.t;
                        element.t=t+' '+text;
                    if(targetDivContent?.innerHTML){
                        targetDivContent.innerHTML = '<span contenteditable class="editorjs">' + renderTags(t)+' '+ renderTags(text)+'</span>';
                        console.log('paste ==> ',element.t);            
                    }
                    }
                });
                setTranslationData(temp);
             break;
        case 'lock':
              if(targetDivContent){
                let editorJS = targetDivContent?.querySelector('.editorjs');
                 editorJS.contentEditable = false;
              }
             break;
        case 'unlock':
                let editorJS = targetDivContent?.querySelector('.editorjs');
                editorJS.contentEditable = true;
            // console.log(editorJS?.contentEditable,' unlock 2',editorJS);
                break;     
        case 'merge':
                temp.forEach((element:any,index:number) => {
                if(element.id===selected){
  
                    if(index+1 < temp?.length){
                
                        let next_t= element.t+ ' '+temp[index+1].t;
                        let next_s= element.s+ ' '+ temp[index+1].s;
                        element.t=  next_t;
                        element.s=  next_s;
                 
                        let merged_array = temp.filter((item:any)=>item.id !== temp[index+1].id );
                        // console.log(merged_array[index].t ,' <--');
                        if(targetDivContent?.innerHTML){
                            targetDivContent.innerHTML = '<span contenteditable class="editorjs"> ' + renderTags(next_t)+' </span>';
                                
                        }

                        // if(sourceDivContent?.innerHTML){
                        //     targetDivContent.innerHTML =  renderTags(next_s);

                        // }
             
                    setTranslationData(merged_array);

                    }
                
                                    
              
                }
                });
             
             
            break;

        default:
            break;
      }
             
    }
    const [onRightClickData,setOnRightClickData]:any=useState();
    const handleFocus = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        setSelected(row.id);
        setOnRightClickData(row.t);
        let element = document.getElementById('custom-editor'+row.id);
        // element?.addEventListener('contextmenu', function(e:any){
        //     e.preventDefault();
        //     const xPos = e.pageX + "px";
        //     const yPos = e.pageY + "px";
        // });
        /* ContextMenu Event*/ 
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
    const [isColor,setColor]:any=useState([]);
     useEffect(()=>{
      var temp:any=[];
          for (let index = 0; index < appState.data.length; index++) {
              const element = appState.data[index];
              temp.push({'id':element.id,'propagation':true});
             }
       setColor(temp);
       return ;
     },[appState.data]);

    function  onClickPropagationFlow(e:any,idx:any) {
      e['target']['style']['background']='secondary';
        let temp1 = isColor;
        let temp2:any =[];
        temp1.forEach((element:any) => {
         if(element.id===idx){
            let change=!element.propagation;
            element.propagation=change;
            temp2.push(element);
         }else{
            temp2.push(element);
         }
        });
        setColor(temp2);
        // temp.forEach(element => {
        //     if(element.id==)
        // });
    }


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
                    searchVal = searchVal.toLowerCase();
                    searchString = searchString.toLowerCase();
                }
                if(searchString.includes(searchVal)) {
                    filteredData.push(translationData[i]);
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
                    searchVal = searchVal.toLowerCase();
                    searchString = searchString.toLowerCase();
                }

                if(searchString.includes(searchVal)) {
                    filteredData.push(translationData[i]);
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

    const handleReplaceWith = (e:any) =>{
        let replacedData:any = [];
        if(value !== "" || targetValue !== "") {

            let isReplace = 0;

            for(let i = 0; i < translationData.length; i++) {

                let searchVal = value;
                let searchTargetVal = targetValue;
                let searchSourceString = translationData[i].s;
                let searchTargetString = translationData[i].t;

                if(!caseSensitive) {
                    searchVal = searchVal.toLowerCase();
                    searchTargetVal = searchTargetVal.toLowerCase();
                    searchSourceString = searchSourceString.toLowerCase();
                    searchTargetString = searchTargetString.toLowerCase();
                }

                if(searchTargetVal !== "" && isReplace === 0 && searchTargetString.includes(searchTargetVal)) {
                    translationData[i].t = replaceAll(searchTargetString, searchTargetVal, replaceValue);
                    isReplace = 1;
                }
                
                if(searchVal!=="" && isReplace === 0 && searchSourceString.includes(searchVal)){
                    translationData[i].s = replaceAll(searchSourceString, searchVal, replaceValue);
                    isReplace = 1;
                } 
                replacedData.push(translationData[i]);
                // console.log(replacedData)
            }
            setTranslationData(replacedData);
        }
    }

    const handleReplaceAll = (e:any) =>{
        let replacedData:any = [];
        if(value !== "" || targetValue !== "") {
            for(let i = 0; i < translationData.length; i++) {

                let searchVal = value;
                let searchTargetVal = targetValue;
                let searchSourceString = translationData[i].s;
                let searchTargetString = translationData[i].t;

                if(!caseSensitive) {
                    searchVal = searchVal.toLowerCase();
                    searchTargetVal = searchTargetVal.toLowerCase();
                    searchSourceString = searchSourceString.toLowerCase();
                    searchTargetString = searchTargetString.toLowerCase();
                }

                if(searchTargetVal !== "" && searchTargetString.includes(searchTargetVal)) {
                    translationData[i].t = replaceAll(searchTargetString, searchTargetVal, replaceValue);
                }
                
                if(searchVal!=="" && searchSourceString.includes(searchVal)) {
                    translationData[i].s = replaceAll(searchSourceString, searchVal, replaceValue); 
                }

                replacedData.push(translationData[i]);
            }

            setTranslationData(replacedData);
        }
    }

    const handleClearFilters = (e:any) =>{
        setValue('');
        setTargetValue('');
    }

    const onTargetKeyPress=(event:any)=>{  // 

        var name = event?.key;
        var code = event?.keyCode;
  
        console.log('onTargetKeyPress ',name);
        console.log(code);
        if (code == 77 && event?.ctrlKey) {
            menuData('merge');
        }
        
    
    }

	return (
       
		<Box>  
            {showMenu ? 
            <Menu x={x} y={y} showMenu={showMenu} menuData={menuData} />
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
                        {/* <Tooltip title="Up">
                            <IconButton>
                                <Icons.ArrowUpwardRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Down">
                            <IconButton>
                                <Icons.ArrowDownwardRoundedIcon />
                            </IconButton>
                        </Tooltip> */}
                        <IconButton>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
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
                                    let flag=0;
                                    translationData.forEach((element:any) => 
                                        {
                                        if(element.s=== row.s)
                                        flag++;
                                        });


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
                                               
                                                {flag>1 && 
                                                     <Box marginLeft={'4px'}>
                                                        <IconButton style={{padding: "8px"}}
                                                            onClick={e=>onClickPropagationFlow(e,row.id)}>
                                                            <Icons.LinkOutlinedIcon color={ (isColor.length>0 && isColor[ind]['propagation']) ? "primary":"disabled"} className="font_14" /> 
                                                        </IconButton> 
                                                    </Box>
                                                } 
                                            </Box>
                                        </TableCell>
                                        <TableCell id={"source-td"+row.id}>
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(row.s)}} />
                                            <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.CheckRoundedIcon color="primary" />
                                                
                                                {/* {ind} */}
                                                {getIconRandom(ind)}
                                                

                                                {/*
                                                 <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AT</Avatar>
                                                <Icons.EditIcon className="custom_icon" />
                                                <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar>
                                                <Icons.CheckCircleIcon className="color_success" />
                                                <Icons.ErrorIcon color="secondary" />
                                                <Icons.LockIcon />
                                                <Icons.CheckCircleIcon color="primary" />
                                                <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar>
                                                <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar>
                                                <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar>
                                                <Avatar className={`${classes.textStatus} bg_success`} variant="square">CM</Avatar>
                                                 */}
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
                                            onKeyUp={e=> onTargetKeyPress(e)}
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
                                                {/* <Icons.HelpIcon className={classes.infoIconBlue} />
                                                <Icons.SmsOutlinedIcon className="clickable_icon" />
                                                <Icons.ReportProblemOutlinedIcon /> */}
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