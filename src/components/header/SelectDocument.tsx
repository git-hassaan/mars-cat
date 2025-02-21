import React, { MouseEvent, useRef } from 'react';
import { Box, MenuItem, Menu, Fade, IconButton, Button, Tooltip } from "@material-ui/core";
import { ShortTextIcon, ArrowBackIosIcon } from 'src/material-ui';
import useStyles from './HeaderStyles';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { LightTooltip } from "./HeaderStyles"; // Import the styled Tooltip

interface IProps {
    data: any;
    chooseFile: Function;
    setIsSelectDoc: any;
    role: any;
    anchorElMenu: any;
    open: any;
    handleClickMenu: any;
    handleCloseMenu: any;
    anchorElButton: any;
    appState: any;
    isFileMenu: any;
    anchorRef: any;
}

const SelectDocument = ({ data, chooseFile, setIsSelectDoc, role, anchorElMenu, open, handleClickMenu, handleCloseMenu, anchorElButton, appState, isFileMenu, anchorRef }: IProps) => {

    const classes = useStyles();
    const navigate = useNavigate();
    const menuRef = React.useRef(null);
    const { t } = useTranslation();

    function backToTaskList() {
        navigate('/');
    }

    return (
        <Box className={classes.headerItem}>

            {isFileMenu ?
                <IconButton edge="start" onClick={handleClickMenu}>
                    <ShortTextIcon color="primary" fontSize="large" />
                </IconButton> :

                <LightTooltip title={appState.selectedFile.filename} placement="bottom-start">
                    <Button
                        ref={anchorRef}
                        aria-controls={open ? 'menu-list-grow' : undefined}
                        aria-haspopup="true"
                        onClick={handleClickMenu}
                        className={classes.fileNameBtn}
                    >
                        {/* {fileName}  */}
                        {appState.selectedFile.filename}
                    </Button>

                </LightTooltip>
            }

            <Menu
                ref={menuRef}
                id="UserMenu"
                className={classes.headerMenu}
                anchorEl={anchorElMenu || anchorElButton}
                keepMounted
                open={open}
                onClose={handleCloseMenu}
                TransitionComponent={Fade}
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
                {/* <MenuItem onClick={backToTaskList}><ArrowBackIosIcon fontSize="medium" /> {t('header.backToTaskList')}</MenuItem> */}
                {(data && data?.length > 0) && data?.map((item: any, index: number) =>
                    <MenuItem key={index}
                        // className={classes.item}
                        onClick={(e) => { chooseFile(e, item?.filename, item); handleCloseMenu(); }}
                    >{item?.filename}</MenuItem>
                )}
            </Menu>

        </Box >
    )
}

export default React.memo(SelectDocument);