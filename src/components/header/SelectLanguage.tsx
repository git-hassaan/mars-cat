import React from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import useStyles from './HeaderStyles';
import LanguageIcon from '@material-ui/icons/Language';


const SelectLanguage = () => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState(null);
  
    const handleClick = (event:any) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };

    return(
        <Box ml={2}>
            <Button color="inherit" onClick={handleClick}>
                <LanguageIcon color="primary" fontSize="medium" />
                <Box ml={1}>
                    <Typography variant="body2">English</Typography>
                </Box>
            </Button>
            <Menu
                id="UserMenu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                TransitionComponent={Fade}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                PaperProps={{
                    style: {
                        minWidth: 200,
                    },
                }}
            >
                <MenuItem onClick={handleClose}>Japanese</MenuItem>
                <MenuItem onClick={handleClose}>French</MenuItem>
                <MenuItem onClick={handleClose}>Spanish</MenuItem>
                <MenuItem onClick={handleClose}>Greek</MenuItem>
            </Menu>

        </Box>
    )
}

export default SelectLanguage;