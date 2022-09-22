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
import React from "react";

const Menu = (
  { x, y, showMenu, menuData, flag, appDispatch }: any,
  props: any
) => {
  const style = (): any => {
    return {
      width: "347px",
      height: "477px",
      zIndex: 1,
      backgroundColor: "#ffffff",
      borderRadius: "0px",
      color: "#353535",
      flexDirection: "column",
      padding: "0 10px",
      top: y,
      left: x,
      position: "absolute",
      display: showMenu ? "flex" : "none",
      border: "1px solid #c5c5c5",
    };
  };

  const classes = useStyles({});
  const [selection, setSelection] = React.useState("");
  React.useEffect(() => {
    const selectedText: any = window.getSelection()?.toString();
    setSelection(selectedText);
  }, []);

  const [checkOs, setCheckOs] = React.useState(true);
  // const onClick = () => alert('hi');

  const onCut = (e: any) => {
    menuData("cut");
  };

  const onCopy = (e: any) => {
    menuData("copy");
  };

  const onPaste = (e: any) => {
    menuData("paste");
  };

  const onLock = (e: any) => {
    console.log("onLock ", e);
    menuData("lock");
  };

  const onUnLock = (e: any) => {
    console.log("onUnLock ", e);
    menuData("unlock");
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
    menuData("translationApproved");
  };

  const onConcordanceSearch = (e: any) => {
    // alert(selection);
    const text = selection;
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text },
    });
  };

  const onTranslationRejected = (e: any) => {
    console.log("onTranslationRejected ", e);
    menuData("translationRejected");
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
    // console.log('onMergeSegments ' ,e);
    appDispatch({
      type: "MERGE",
    });
  };

  const onExtendSelection = (e: any) => {
    console.log("onExtendSelection ", e);
  };

  const onNextTextRange = (e: any) => {
    console.log("onNextTextRange ", e);
  };

  const onCopySourcetoTarget = (e: any) => {
    console.log("onCopySourcetoTarget ", e);
  };

  const onClearTranslation = (e: any) => {
    console.log("onClearTranslation ", e);
  };

  const windowOrMac = () => {
    window.navigator.userAgent.indexOf("Mac") != -1
      ? setCheckOs(false)
      : setCheckOs(true);
  };
  React.useEffect(() => {
    windowOrMac();
  });

  return (
    <div style={style()} className="customMenu">
      <div className={`${classes.menuDiv} menuItem`} onClick={onCut}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <ShuffleIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Cut</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + X" : "Cmd + X"}
        </div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onCopy}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <FileCopyIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Copy</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + C" : "Cmd + C"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onPaste}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <FileCopyIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Paste</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + V" : "Cmd + V"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} menuItem`}
        onClick={onApplyMachineTranslation}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <TextFormatIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Apply Machine Translation</div>
        </div>

        <div className={classes.menuInfo}>F1</div>
      </div>

      <div
        className={`${classes.menuDiv} menuItem`}
        onClick={onApplyMachineTranslationWithoutTags}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <TextFormatIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>
            Apply Machine Translation (Without Tags)
          </div>
        </div>

        <div className={classes.menuInfo}>{checkOs ? "Ctrl+X" : "Cmd+X"}</div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onMultiEngineMachineTranslation}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <HelpOutlineIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>
            Multi-Engine Machine Translation
          </div>
        </div>

        <div className={classes.menuInfo}>F2</div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onMergeSegments}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <RemoveIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Merge Segments</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + M" : "Cmd + M"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} menuItem`}
        onClick={onExtendSelection}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <SwapHorizIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Extend Selection</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + Q" : "Cmd + Q"}
        </div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onNextTextRange}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <ArrowDropDownCircleOutlinedIcon
              className={classes.iconStyle}
              fontSize="small"
            />
          </div>

          <div className={classes.menuTitle}>Next Text Range</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + R" : "Cmd + R"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} menuItem`}
        onClick={onCopySourcetoTarget}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <DoubleArrowOutlinedIcon
              className={classes.iconStyle}
              fontSize="small"
            />
          </div>

          <div className={classes.menuTitle}>Copy Source to Target</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + I" : "Cmd + I"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onClearTranslation}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <GradientOutlinedIcon
              className={classes.iconStyle}
              fontSize="small"
            />
          </div>

          <div className={classes.menuTitle}>Clear Translation</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + D" : "Cmd + D"}
        </div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onLock}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <LockIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Lock</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + L" : "Cmd + L"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onUnLock}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <LockOpenIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Unlock</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + K" : "Cmd + K"}
        </div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onDraft}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <EditIcon className={classes.iconPrimary} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Draft</div>
        </div>

        <div className={classes.menuInfo}></div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onTranslated}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <CheckIcon className={classes.iconPrimary} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Translated</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "Ctrl + Enter" : "Cmd + Enter"}
        </div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onReviewed}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <CheckCircleIcon className={classes.iconPrimary} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Reviewed</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "ALT+Enter" : "Option + Enter"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} menuItem`}
        onClick={onTranslationRejected}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <ErrorIcon className={classes.iconWarning} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Translation Rejected</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "ALT+P" : "Option + P"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onTranslationApproved}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <CheckCircleIcon className={classes.iconSuccess} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Translation Approved</div>
        </div>

        <div className={classes.menuInfo}>
          {checkOs ? "ALT+A" : "Option + A"}
        </div>
      </div>

      <div
        className={`${classes.menuDiv} ${classes.textStyle} menuItem`}
        onClick={onConcordanceSearch}
      >
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <SearchIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Concordance Search</div>
        </div>

        <div className={classes.menuInfo}>F3</div>
      </div>

      <div className={`${classes.menuDiv} menuItem`} onClick={onAddNewTerm}>
        <div className={classes.menuItems}>
          <div className={classes.menuIcon}>
            <AddIcon className={classes.iconStyle} fontSize="small" />
          </div>

          <div className={classes.menuTitle}>Add New Term</div>
        </div>

        <div className={classes.menuInfo}>F2</div>
      </div>
    </div>
  );
};

export default Menu;
