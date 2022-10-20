import React, { useState, useEffect } from "react";
import useStyles from "./MenuStyle";
import ShuffleIcon from "@material-ui/icons/Shuffle";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import TextFormatIcon from "@material-ui/icons/TextFormat";
import HelpOutlineIcon from "@material-ui/icons/HelpOutline";
import RemoveIcon from "@material-ui/icons/Remove";
import SwapHorizIcon from "@material-ui/icons/SwapHoriz";
import ArrowDropDownCircleOutlinedIcon from "@material-ui/icons/ArrowDropDownCircleOutlined";
import DoubleArrowOutlinedIcon from "@material-ui/icons/DoubleArrowOutlined";
import GradientOutlinedIcon from "@material-ui/icons/GradientOutlined";
import LockIcon from "@material-ui/icons/Lock";
import LockOpenIcon from "@material-ui/icons/LockOpen";
import EditIcon from "@material-ui/icons/Edit";
import CheckIcon from "@material-ui/icons/Check";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorIcon from "@material-ui/icons/Error";
import SearchIcon from "@material-ui/icons/Search";
import AddIcon from "@material-ui/icons/Add";

const Menu = ({
  x,
  y,
  menuData,
  flag,
  isLocked,
  appDispatch,
  appState,
  anchorPoint,
  show,
}: any) => {
  const classes = useStyles({});
  const user_type = appState?.user_type?.translate;
  const style = (): any => {
    return {
      width: "347px",
      height: "auto",
      zIndex: 1,
      backgroundColor: "#ffffff",
      borderRadius: "0px",
      color: "#353535",
      flexDirection: "column",
      padding: "0 10px",
      top: anchorPoint.y,
      left: anchorPoint.x,
      position: "absolute",
      display: show ? "flex" : "none",
      border: "1px solid #c5c5c5",
    };
  };

  const checkOs =
    window?.navigator?.userAgent?.indexOf("Mac") !== -1 ? false : true;
  // const onClick = () => alert('hi');
  let text = window?.getSelection()?.toString();
  const onCut = (e: any) => {
    menuData("cut");
  };

  const onCopy = (e: any) => {
    // e.preventDefault();
    // menuData("copy");
    let temp = appState.data.filter(
      (item: any) => item.id === appState.selected
    );

    let onRightClickData = text ? text : temp[0]?.target;

    if (onRightClickData)
      navigator?.clipboard?.writeText(onRightClickData).then(
        function () {
          alert(onRightClickData);
          console.log("Async: Copying to clipboard was successful!");
        },
        function (err) {
          console.error("Async: Could not copy text: ", err);
        }
      );
  };

  const onPaste = (e: any) => {
    menuData("paste");
  };

  const onLock = (e: any) => {
    e?.preventDefault();
    menuData("lock");
    // console.log(isLocked, "isLockedddddddd")
  };

  const onUnLock = (e: any) => {
    e?.preventDefault();
    menuData("unlock");
    let temp = menuItem;
    temp.forEach((item: any) => {
      if (item.id === 11) {
        item.enable = 0;
      } else {
        item.enable = 1;
      }
    });
    setMenuItem(temp);
  };

  const onDraft = (e: any) => {
    console.log("onDraft ", e);
    menuData("draft");
  };

  const onTranslated = (e: any) => {
    console.log("onTranslated ", e);
    menuData("translated");
  };

  const onReviewed = (e: any) => {
    console.log("onReviewed ", e);
    menuData("reviewed");
  };

  const onTranslationApproved = (e: any) => {
    console.log("onTranslationApproved ", e);

    menuData("approved");
  };

  const onTranslationRejected = (e: any) => {
    console.log("onTranslationRejected ", e);
    menuData("rejected");
  };

  const onAddNewTerm = (e: any) => {
    console.log("onAddNewTerm ", e);
    menuData("addNewTerm");
  };

  const onApplyMachineTranslation = (e: any) => {
    console.log("onApplyMachineTranslation ", e);
  };

  const onApplyMachineTranslationWithoutTags = (e: any) => {
    console.log("onApplyMachineTranslationWithoutTags ", e);
  };

  const onMultiEngineMachineTranslation = (e: any) => {
    console.log("onMultiEngineMachineTranslation ", e);
  };

  const onMergeSegments = (e: any) => {
    e?.preventDefault();
    menuData("merge");
  };

  const onExtendSelection = (e: any) => {
    console.log("onExtendSelection ", e);
  };

  const onNextTextRange = (e: any) => {
    e?.preventDefault();
    menuData("next_text_range");
  };

  const onCopySourcetoTarget = (e: any) => {
    appDispatch({
      type: "COPY",
      payload: appState,
    });
    console.log("onCopySourcetoTarget ", e);
  };

  const onClearTranslation = (e: any) => {
    e?.preventDefault();
    appDispatch({
      type: "CLEAR",
      payload: appState,
    });
  };

  const onConcordanceSearch = (e: any) => {
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text },
    });
  };

  // const windowOrMac = () => {

  //   window.navigator.userAgent.indexOf("Mac") !== -1
  //     ? setCheckOs(false)
  //     : setCheckOs(true);
  // };
  // React.useEffect(() => {
  //   windowOrMac();

  // }, []);

  const [menuItem, setMenuItem]: any = useState([
    {
      id: 0,
      title: "Cut",
      icon: <ShuffleIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + X" : "Cmd + X",
      enable: 1,
      function: onCut,
    },
    {
      id: 1,
      title: "Copy",
      icon: <FileCopyIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + C" : "Cmd + C",
      enable: 1,
      function: onCopy,
    },
    {
      id: 2,
      title: "Paste",
      icon: <FileCopyIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + V" : "Cmd + V",
      enable: 1,
      function: onPaste,
    },
    {
      id: 3,
      title: "Apply Machine Translation",
      icon: <TextFormatIcon className={classes.iconStyle} fontSize="small" />,
      key: "F1",
      enable: 1,
      function: onApplyMachineTranslation,
    },
    {
      id: 4,
      title: "Apply Machine Translation (Without Tags)",
      icon: <TextFormatIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl+X" : "Cmd+X",
      enable: 1,
      function: onApplyMachineTranslationWithoutTags,
    },
    {
      id: 5,
      title: "Multi-Engine Machine Translation",
      icon: <HelpOutlineIcon className={classes.iconStyle} fontSize="small" />,
      key: "F2",
      enable: 1,
      function: onMultiEngineMachineTranslation,
    },
    {
      id: 6,
      title: "Merge Segments",
      icon: <RemoveIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + M" : "Cmd + M",
      enable: 1,
      function: onMergeSegments,
    },
    {
      id: 7,
      title: "Extend Selection",
      icon: <SwapHorizIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + Q" : "Cmd + Q",
      enable: 1,
      function: onExtendSelection,
    },
    {
      id: 8,
      title: "Next Text Range",
      icon: (
        <ArrowDropDownCircleOutlinedIcon
          className={classes.iconStyle}
          fontSize="small"
        />
      ),
      key: checkOs ? "Ctrl + R" : "Cmd + R",
      enable: 1,
      function: onNextTextRange,
    },
    {
      id: 9,
      title: "Copy Source to Target",
      icon: (
        <DoubleArrowOutlinedIcon
          className={classes.iconStyle}
          fontSize="small"
        />
      ),
      key: checkOs ? "Ctrl + I" : "Cmd + I",
      enable: 1,
      function: onCopySourcetoTarget,
    },
    {
      id: 10,
      title: "Clear Translation",
      icon: (
        <GradientOutlinedIcon className={classes.iconStyle} fontSize="small" />
      ),
      key: checkOs ? "Ctrl + D" : "Cmd + D",
      enable: 1,
      function: onClearTranslation,
    },
    {
      id: 11,
      title: "Lock",
      icon: <LockIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + L" : "Cmd + L",
      enable: 1,
      function: onLock,
    },
    {
      id: 12,
      title: "Unlock",
      icon: <LockOpenIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "Ctrl + K" : "Cmd + K",
      enable: 1,
      function: onUnLock,
    },
    {
      id: 13,
      title: "Draft",
      icon: (
        <EditIcon
          className={`${classes.iconStyle} ${classes.iconPrimary}`}
          fontSize="small"
        />
      ),
      key: "",
      enable: 1,
      function: onDraft,
    },
    {
      id: 14,
      title: "Translated",
      icon: (
        <CheckIcon
          className={`${classes.iconStyle} ${classes.iconPrimary}`}
          fontSize="small"
        />
      ),
      key: checkOs ? "Ctrl + Enter" : "Cmd + Enter",
      enable: 1,
      function: onTranslated,
    },
    {
      id: 15,
      title: "Reviewed",
      icon: (
        <CheckCircleIcon
          className={`${classes.iconStyle} ${classes.iconPrimary}`}
          fontSize="small"
        />
      ),
      key: checkOs ? "ALT+Enter" : "Option + Enter",
      enable: 1,
      function: onReviewed,
    },
    {
      id: 16,
      title: "Translation Rejected",
      icon: (
        <ErrorIcon
          className={`${classes.iconStyle} ${classes.iconWarning}`}
          fontSize="small"
        />
      ),
      key: checkOs ? "ALT + P" : "Option + P",
      enable: 1,
      function: onTranslationRejected,
    },
    {
      id: 17,
      title: "Translation Approved",
      icon: (
        <CheckCircleIcon
          className={`${classes.iconStyle} ${classes.iconSuccess}`}
          fontSize="small"
        />
      ),
      key: checkOs ? "ALT + A" : "Option + A",
      enable: 1,
      function: onTranslationApproved,
    },
    {
      id: 18,
      title: "Concordance Search",
      icon: <SearchIcon className={classes.iconStyle} fontSize="small" />,
      key: checkOs ? "F3" : "fn + F3",
      enable: 1,
      function: onConcordanceSearch,
    },
    {
      id: 19,
      title: "Add New Term",
      icon: <AddIcon className={classes.iconStyle} fontSize="small" />,
      key: "F4",
      enable: 1,
      function: onAddNewTerm,
    },
  ]);

  React.useEffect(() => {
    let temp = menuItem;
    let tempArr: any = [];
    if (temp.length > 0) {
      temp.forEach((item: any) => {
        if (isLocked === false || item.id === 1 || item.id === 12) {
          item.enable = 1;
        } else {
          item.enable = 0;
        }

        if ((item.id === 15 || item.id === 17) && user_type === true) {
          item.enable = 0;
        }
        if (item.id === 14 && user_type === false) {
          item.enable = 0;
        }

        tempArr.push(item);
      });
    }

    setMenuItem(tempArr);
  }, [isLocked]);

  return (
    <>
      {show ? (
        <div style={style()}>
          {menuItem.map((item: any, index: any) =>
            item.enable === 1 ? (
              <div
                className={
                  flag === "t"
                    ? `${classes.menuDiv} menuItem`
                    : index === 0 || index === 2
                    ? `${classes.sourceMenuDiv} menuItem`
                    : `${classes.menuDiv} menuItem`
                }
                onClick={item.function}
              >
                <div className={classes.menuItems}>
                  <div className={classes.menuIcon}>{item.icon}</div>

                  <div className={classes.menuTitle}>{item.title}</div>
                </div>

                <div className={classes.menuInfo}>{item.key}</div>
              </div>
            ) : (
              <></>
            )
          )}
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default Menu;
