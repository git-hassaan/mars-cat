import { Box, Button, TextField 
    ,FormControlLabel,
    IconButton,
     Checkbox} from "@material-ui/core"
import * as Icons from 'src/material-ui';

const ReplaceBody=(
    classes:any,
    value:any,
    searchSourceText:any,
    searchTargetText:any,
    targetValue:any,
    replaceText:any,
    disableReplace:any,
    handleReplaceWith:any,
    caseSensitive:any,
    handleCaseCheck:any,
    disableReplaceAll:any,
    handleReplaceAll:any,
    handleClearFilters:any,
    translationDataCount:any)=>{

    return   <Box p={3} display="flex" justifyContent="flex-start">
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
}

export default ReplaceBody;