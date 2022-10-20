import React, { MouseEvent } from 'react';
import { Box, MenuItem, Menu, Fade, IconButton } from "@material-ui/core";
import { ShortTextIcon, ArrowBackIosIcon } from 'src/material-ui';
import useStyles from './HeaderStyles';

interface IProps {
    data: any;
    chooseFile: Function;
}

const SelectDocument = ({ data, chooseFile }: IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const [open, setOpen] = React.useState(false);

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setOpen(!open);
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setOpen(false);
        setAnchorEl(null);
    };


    return (
        <Box ml={2}>
            <IconButton edge="start" onClick={handleClick}>
                <ShortTextIcon color="primary" fontSize="large" />
            </IconButton>
            <Menu
                id="UserMenu"
                className={classes.headerMenu}
                anchorEl={anchorEl}
                keepMounted
                open={open}
                onClose={handleClose}
                TransitionComponent={Fade}
                // anchorOrigin={{
                //     vertical: 'bottom',
                //     horizontal: 'left',
                // }}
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

                {(data && data?.length > 0) && data?.map((item: any, index: number) =>
                    <MenuItem key={index}
                        // className={classes.item}
                        onClick={(e) => { chooseFile(e, item?.filename, item); handleClose(); }}
                    >{item?.filename}</MenuItem>
                )}

                {/*
                <MenuItem onClick={handleClose}><ArrowBackIosIcon fontSize="medium" /> Back To Task List</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展2.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展3.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展4.docx</MenuItem>
                <MenuItem onClick={handleClose}>反对不正当竞争 推动高质量发展5.docx</MenuItem> 
                */}
            </Menu>

        </Box>
    )
}

export default React.memo(SelectDocument);