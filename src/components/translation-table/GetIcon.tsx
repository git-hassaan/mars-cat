// import React from "react";
import { Avatar } from "@material-ui/core";
import * as Icons from 'src/material-ui';

const GetIconRandom = (index: number, classes: any, state: string) => {

    const iconArr = [
        // <Icons.EditIcon className="custom_icon" />,
        { '': '', 'match': <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar> },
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
    console.log('ramdomNo ==> ', iconArr[ramdomNo]);

    return iconArr[ramdomNo];
};

export default GetIconRandom;

