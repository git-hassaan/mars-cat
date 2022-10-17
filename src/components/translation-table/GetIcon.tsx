// import React from "react";
import { Avatar } from "@material-ui/core";
import * as Icons from "src/material-ui";
import EditIcon from "@material-ui/icons/Edit";
import LockOpenIcon from "@material-ui/icons/LockOpen";

const GetIconRandom = (classes: any, state: string) => {
  const icons = [
    // Translated
    { state: "initial", icon: <></> },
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
      state: "approved",
      icon: <Icons.CheckCircleIcon className="color_success" />,
    },
    { state: "reviewed", icon: <Icons.CheckCircleIcon color="primary" /> },
    { state: "lock", icon: <Icons.LockIcon className={classes.statusIcon} /> },
    { state: "unlock", icon: <LockOpenIcon className={classes.statusIcon} /> },
    { state: "rejected", icon: <Icons.ErrorIcon color="secondary" /> },
    { state: "translated", icon: <Icons.CheckRoundedIcon color="primary" /> },
  ];

  let res = icons.filter((item) => item.state === state);
  // console.log(' icon ==> ', res[0]?.icon);
  return res[0]?.icon;
};

export default GetIconRandom;
