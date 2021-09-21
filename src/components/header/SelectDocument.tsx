import React, { MouseEvent } from 'react';
import { Box, MenuItem, Menu, Fade, IconButton } from "@material-ui/core";
import ShortTextIcon from '@material-ui/icons/ShortText';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import useStyles from './HeaderStyles';

const SelectDocument = () => {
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
            <IconButton edge="start" onClick={handleClick}>
                <ShortTextIcon color="primary" fontSize="large" />
            </IconButton>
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
                <MenuItem onClick={handleClose}><ArrowBackIosIcon fontSize="medium" /> Back To Task List</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展2.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展3.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展4.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展5.docx</MenuItem>
            </Menu>

        </Box>
    )
}

export default React.memo(SelectDocument);