// import React from "react";
import { Avatar } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import EditIcon from '@material-ui/icons/Edit';
import LockOpenIcon from '@material-ui/icons/LockOpen';

const GetIconRandom = (index: number, classes: any, state: string) => {

    const icons = [ // Translated
        { 'state': 'initial', 'icon': <></> },
        { 'state': 'draft', 'icon': <EditIcon className={classes.statusIcon} /> },
        { 'state': 'match100', 'icon': <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar> },
        { 'state': 'match92', 'icon': <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar> },
        { 'state': 'AT', 'icon': <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar> },
        { 'state': 'CM', 'icon': <Avatar className={`${classes.textStatus} bg_success`} variant="square" >CM</Avatar > },
        { 'state': 'AP', 'icon': <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar> },
        { 'state': 'check_success', 'icon': <Icons.CheckCircleIcon className="color_success" /> },
        { 'state': 'check_primery', 'icon': <Icons.CheckCircleIcon color="primary" /> },
        { 'state': 'lock', 'icon': <Icons.LockIcon className={classes.statusIcon} />, },
        { 'state': 'unlock', 'icon': <LockOpenIcon className={classes.statusIcon} />, },
        { 'state': 'error_secondary', 'icon': <Icons.ErrorIcon color="secondary" /> },
        { 'state': 'translated', 'icon': <Icons.CheckRoundedIcon color="primary" /> },
    ];

    let res = icons.filter(item => item.state === state)
    // console.log(' icon ==> ', res[0]?.icon);

    return res[0]?.icon;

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
    let ind = index >= 9 ? index % 9 : index;
    let ramdomNo = Math.floor(ind);
    return iconArr[ramdomNo];

    const state_icons = [
        { 'state': 'initial' },
        { 'state': 'draft' },
        { 'state': 'match100' },
        { 'state': 'match92' },
        { 'state': 'AT' },
        { 'state': 'CM' },
        { 'state': 'AP' },
        { 'state': 'check_success' },
        { 'state': 'check_primery' },
        { 'state': 'lock' },
        { 'state': 'unlock' },
        { 'state': 'error_secondary' },
        { 'state': 'translated' },
    ];
};




export default GetIconRandom;





