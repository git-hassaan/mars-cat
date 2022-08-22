import React, { MouseEvent, useEffect } from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import { LanguageIcon } from 'src/material-ui';
import { ISegment } from 'src/interfaces';
import useStyles from './HeaderStyles';
import axios, { AxiosResponse } from 'axios';

interface IProps{
    appDispatch: Function,
    languageArray: ISegment[],
}

interface IResponse extends AxiosResponse{
    data:{
        segments?: ISegment[]
    }
}

const SelectLanguage = ({ appDispatch,languageArray }:IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [language, setLanguage] = React.useState((languageArray && languageArray.length>0)?languageArray[0]['name']:'English');
  
    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };

    const selectLanguage = (val:string) => {
        setLanguage(val);
        handleClose();
    }

    useEffect(()=>{
        if(languageArray){
            let lang=languageArray[0]?.name;
            setLanguage(lang);
        }
    },[languageArray]);

    useEffect(() => {
        if(language && language?.includes('Chinese')){
            axios.get(`/assets/json/chinese(PRC).json`)
            .then((res:IResponse) => {
                appDispatch({
                    type: 'CONVERT_DATA',
                    payload: res.data.segments
                })
            })
        }
        else if(language && language?.includes('Arabic')){
            axios.get(`/assets/json/arabic.json`)
            .then((res:IResponse) => {
                appDispatch({
                    type: 'CONVERT_DATA',
                    payload: res.data.segments
                })
            })
        }
        // else if(language && language?.includes('English')){
        //     axios.get(`/assets/json/english.json`)
        //     .then((res:IResponse) => {
        //         appDispatch({
        //             type: 'CONVERT_DATA',
        //             payload: res.data.segments
        //         })
        //     })
        // }

        // else{
            // axios.get(`/assets/json/english.json`)
            // .then((res:IResponse) => {
            //     appDispatch({
            //         type: 'CONVERT_DATA',
            //         payload: res.data.segments
            //     })
            // })
      //  }




    },[language, appDispatch])

    return(
        <Box ml={2}>
            <Button color="inherit" onClick={handleClick}>
                <LanguageIcon color="primary" fontSize="medium" />
                <Box ml={1}>
                    <Typography variant="body2" style={{textTransform:'capitalize'}}>{language}</Typography>
                </Box>
            </Button>
            <Menu
                id="UserMenu"
                className={classes.headerMenu}
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                TransitionComponent={Fade}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left'}}
                transformOrigin={{ vertical: 'top', horizontal: 'left'}}
                PaperProps={{
                    style: { minWidth: 200 },
                }}
            >
                {(languageArray && languageArray.length>0) && languageArray.map((item:any)=> {
                    return <MenuItem disabled={language===item?.name} onClick={() => selectLanguage(item?.name)}>{item?.name}</MenuItem>
                })}
            </Menu>

        </Box>
    )
}

export default React.memo(SelectLanguage);