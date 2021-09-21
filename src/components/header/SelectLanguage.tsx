import React, { MouseEvent } from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import LanguageIcon from '@material-ui/icons/Language';
import useStyles from './HeaderStyles';


const SelectLanguage = () => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  
    const handleClick = (event: MouseEvent<HTMLElement>) => {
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
                className={classes.headerMenu}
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

export default React.memo(SelectLanguage);