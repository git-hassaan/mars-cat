import React, { MouseEvent, useEffect } from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import { LanguageIcon } from 'src/material-ui';
import { ISegment } from 'src/interfaces';
import useStyles from './HeaderStyles';
import axios, { AxiosResponse } from 'axios';

interface IProps{
    appDispatch: Function
}

interface IResponse extends AxiosResponse{
    data:{
        segments?: ISegment[]
    }
}

const SelectLanguage = ({ appDispatch }:IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [language, setLanguage] = React.useState('japanese');
  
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

    useEffect(() => {
        if(language){
            axios.get(`/assets/json/${language}.json`)
            .then((res:IResponse) => {
                appDispatch({
                    type: 'UPDATE_DATA',
                    payload: res.data.segments
                })
            })
        }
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
                <MenuItem disabled={language==="arabic"} onClick={() => selectLanguage('arabic')}>Arabic</MenuItem>
                <MenuItem disabled={language==="burmese"} onClick={() => selectLanguage('burmese')}>Burmese</MenuItem>
                <MenuItem disabled={language==="chinese(PRC)"} onClick={() => selectLanguage('chinese(PRC)')}>Chinese(PRC)</MenuItem>
                <MenuItem disabled={language==="chinese(traditional)"} onClick={() => selectLanguage('chinese(traditional)')}>Chinese(Traditional)</MenuItem>
                <MenuItem disabled={language==="english"} onClick={() => selectLanguage('english')}>English</MenuItem>
                <MenuItem disabled={language==="japanese"} onClick={() => selectLanguage('japanese')}>Japanese</MenuItem>
                <MenuItem disabled={language==="korean"} onClick={() => selectLanguage('korean')}>Korean</MenuItem>
                <MenuItem disabled={language==="spanish"} onClick={() => selectLanguage('spanish')}>Spanish</MenuItem>
                <MenuItem disabled={language==="thai"} onClick={() => selectLanguage('thai')}>Thai</MenuItem>
            </Menu>

        </Box>
    )
}

export default React.memo(SelectLanguage);