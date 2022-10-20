// import React from "react";
import { Avatar } from "@material-ui/core";
import * as Icons from "src/material-ui";
import EditIcon from "@material-ui/icons/Edit";
import LockOpenIcon from "@material-ui/icons/LockOpen";
import LockIcon from "@material-ui/icons/Lock";
import CheckIcon from "@material-ui/icons/Check";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorIcon from "@material-ui/icons/Error";

const GetIconRandom = (classes: any, state: string) => {
  const icons = [
    // Translated
    { state: "initial", icon: <div className={classes.statusIcon}></div> },
    { state: "draft", icon: <EditIcon className={classes.statusIcon} /> },
    {
      state: "match100",
      icon: (
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">
          100
        </Avatar>
      ),
    },
    {
      state: "match92",
      icon: (
        <Avatar
          className={`${classes.textStatus} transparent`}
          variant="square"
        >
          92
        </Avatar>
      ),
    },
    {
      state: "AT",
      icon: (
        <Avatar
          className={`${classes.textStatus} transparent`}
          variant="square"
        >
          AT
        </Avatar>
      ),
    },
    {
      state: "CM",
      icon: (
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">
          CM
        </Avatar>
      ),
    },
    {
      state: "AP",
      icon: (
        <Avatar
          className={`${classes.textStatus} bg_secondary`}
          variant="square"
        >
          AP
        </Avatar>
      ),
    },
    {
      state: "check_success",
      icon: <Icons.CheckCircleIcon className="color_success" />,
    },
    { state: "check_primery", icon: <Icons.CheckCircleIcon color="primary" /> },
    //   { 'state': 'lock', 'icon': <Icons.LockIcon className={classes.statusIcon} />, },
    { state: "unlock", icon: <LockOpenIcon className={classes.statusIcon} /> },
    { state: "error_secondary", icon: <Icons.ErrorIcon color="secondary" /> },
    {
      state: "lock",
      icon: <LockIcon className={classes.iconStyle} fontSize="small" />,
    },
    {
      state: "translated",
      icon: (
        <CheckIcon className={`${classes.iconStyle} ${classes.iconPrimary}`} />
      ),
    },
    {
      state: "reviewed",
      icon: (
        <CheckCircleIcon
          className={`${classes.iconStyle} ${classes.iconPrimary}`}
          fontSize="small"
        />
      ),
    },
    {
      state: "rejected",
      icon: (
        <ErrorIcon
          className={`${classes.iconStyle} ${classes.iconWarning}`}
          fontSize="small"
        />
      ),
    },
    {
      state: "approved",
      icon: (
        <CheckCircleIcon
          className={`${classes.iconStyle} ${classes.iconSuccess}`}
          fontSize="small"
        />
      ),
    },
  ];
  let res = icons.filter((item) => item.state === state);
  // console.log(' icon ==> ', res[0]?.icon);
  return res[0]?.icon;
};

export default GetIconRandom;
