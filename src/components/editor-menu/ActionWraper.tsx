import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Button,
  Typography,
  ButtonGroup,
  MenuItem,
  Menu,
  Fade,
  Box,
  IconButton,
  Modal,
  FormControlLabel,
  Checkbox,
  Tooltip,
} from "@material-ui/core";
import { ArrowDropDownIcon } from "src/material-ui";
import { IButton, Options } from "./Interfaces";
import { IAppState } from "src/interfaces";
import useStyles from "./EditorMenuStyles";
import { IState } from "./ActionReducer";
// import { isTemplateExpression } from 'typescript';
import LaunchIcon from "@material-ui/icons/Launch";
import CheckBoxBasic from "./CheckBoxBasic";
import CheckBoxCommon from "./CheckBoxCommon";
import CheckBoxAdvance from "./CheckBoxAdvance";
// import AppReducer, { initialState } from "../../AppReducer";
import { withStyles, Theme } from "@material-ui/core/styles";
import { useMutation, gql } from "@apollo/client";
import SAVE_SEGMENTS from "src/helpers/mutations/saveSegmentTranslation";
import axios from "axios";

interface IProps {
  actionButtons: IButton[];
  appState: IAppState;
  actionState: IState;
  btnClick: Function;
  actionDispatch: Function;
  appDispatch: Function;
}
interface IAnchor {
  [x: number]: Element | ((element: Element) => Element) | null | undefined;
}

const ActionWraper = ({
  actionButtons,
  btnClick,
  actionDispatch,
  appState,
  actionState,
  appDispatch,
}: IProps) => {
  // const [app, setApp]: any = React.useState(appState);
  const classes = useStyles();
  const [anchorEl, setAnchorEl]: any = useState<IAnchor>();
  // const [state1, dispatch] = useReducer(AppReducer, initialState);
  const [open, setOpen] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const [SaveSegments, { data, error }] = useMutation(SAVE_SEGMENTS, {
    errorPolicy: "all",
  });
  const handleModalOpen = () => {
    setOpen(true);
  };
  const handleModalClose = () => {
    setOpen(false);
  };

  const LightTooltip = withStyles((theme: Theme) => ({
    tooltip: {
      backgroundColor: theme.palette.common.white,
      color: "#494949",
      border: "1px solid #E0E0E0",
      fontSize: 12,
      margin: "2px 0",
    },
  }))(Tooltip);

  useEffect(() => {}, [appState]);

  const handleClick = (
    event: React.MouseEvent<HTMLElement>,
    index: number,
    val: string | undefined
  ) => {
    if (val) {
      btnClick(val);
    }
    setAnchorEl({ ...anchorEl, [index]: event.currentTarget });
  };

  const handleClose = (index: number) => {
    setAnchorEl({ ...anchorEl, [index]: null });
  };

  const handleMenuClick = (index: number, type: string) => {
    handleClose(index);
    if (type === "CONFIRM") {
      //  alert("Confirm Segment (Ctrl+Enter)");
      onConfirmSegment();
    } else if (type === "CONFIRM_CURRENT") {
      confirmAllSegments();
      //  alert("Confirm Segments of Current Page");
    } else if (
      type === "COPY" ||
      type === "COPY_ALL" ||
      type === "CLEAR" ||
      type === "CLEAR_ALL"
    ) {
      appDispatch({
        type: type,
        payload: appState,
      });
    } else if (type === "TRANSLATE_SEGMENT") {
      alert("Translate this Segment");
    } else if (type === "TRANSLATE_ALL") {
      alert("Translate all Segments");
    } else {
      console.log("click");
      appDispatch({
        type: type,
        payload: appState,
      });
    }
  };

  const onConfirmSegment = () => {
    let selected = appState.selected;
    let data = appState.data;
    let filterData = data.filter((item: any) => item.id === selected);
    if (filterData[0]) {
      let row = filterData[0];
      let abc = row?.target?.replace(new RegExp(escapeRegExp("<br>"), "g"), "");
      let xyz = abc?.replace(new RegExp(escapeRegExp("</br>"), "g"), "");
      let target1 = xyz;
      SaveSegments({
        variables: {
          target: target1,
          tSegmentId: row.tSegmentId !== null ? row.tSegmentId : 0,
          sSegmentId: row.sSegmentId,
          tl: row.tl,
          state: row.state,
          isLocked: row.isLocked,
        },
      });
      setOpenAlert(true);
    }
  };

  const confirmAllSegments = () => {
    let d = appState.data;
    const data = d.map(
      ({
        segmentCount,
        source,
        id,
        sl,
        words,
        __typename,
        propagation,
        propagationId,
        name,
        code,
        autoTranslationStatus,
        ...rest
      }) => ({ ...rest })
    );
    if (data && data.length > 0) {
      console.log(data);
      console.log(" .............. ");

      // console.log(JSON.parse(JSON.stringify(data)));
      console.log(" .........nnn..... ");

      // console.log(JSON.stringify(data, null, 4));
      const SAVE_ALL_SEGMENTS = gql`mutation{
        saveSegmentTranslation(data:${data} ){
            status
            error
          }
        }
      `;

      let data1 = JSON.stringify({
        query: SAVE_ALL_SEGMENTS,
        variables: {},
      });
      console.log(data1);

      // const config: any = {
      //   method: 'get',
      //   url: 'https://mebackend.marshub.com/',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   data: data1
      // };
      // axios(config)
      //   .then(function (response) {
      //     console.log('All segment save response ..... ', response);

      //     if (response?.data)
      //       console.log(JSON.stringify(response.data));
      //   })
      //   .catch(function (error) {
      //     console.log(error);
      //   });
    }
  };

  if (data?.saveSegmentTranslation?.status) {
    if (data.saveSegmentTranslation.status === "ok" && openAlert === true) {
      alert("Segment is saved.");
      setOpenAlert(false);
    }
    // console.log('on save data ========>', data.saveSegmentTranslation.status);
  }

  function escapeRegExp(string: any) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
  }

  const [state, setState] = useState([
    {
      name: "All Segments",
      status: true,
    },
  ]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    name: string
  ) => {
    const check = event.target.checked;
    const data = { name: name, status: check };

    if (name === "All Segments") {
      setState([{ name: "All Segments", status: true }]);
    } else if (name !== "All Segments" && event.target.checked === true) {
      state.push(data);
      setState((prev) => {
        const newState = prev.filter((prev) => prev.name !== "All Segments");
        return newState;
      });
    } else if (event.target.checked === false) {
      setState((prev) => {
        const newState = prev.filter((prev) => prev.name !== data.name);
        return newState;
      });
      if (state.length === 1)
        setState([{ name: "All Segments", status: true }]);
    }
  };

  useEffect(() => {
    const filters = state.map((item: any) => item.name);
    appDispatch({
      type: "APPLY_FILTERS",
      payload: [appState, filters],
    });
  }, [state]);

  const handleTooltip = (item: any) => {
    if (isHover && item.length === 1) return true;
  };
  const tooltipTitle = (itemType: any) => {
    let title;
    switch (itemType) {
      case "MERGE":
        title = "Merge Segments";
        break;
      case "SPLIT":
        title = "Split Segment";
        break;
      case "SHOW_CODE":
        title = "Insert a tag (F8)";
        break;
      case "UNDO":
        title = "Undo the last action";
        break;
      case "REDO":
        title = "Redo the last action";
        break;
      case "WHITE_SPACES":
        title = "Show Whitespace Characters";
        break;
      case "VERIFY":
        title = "Verify Document";
        break;
      default:
        title = "";
    }
    return title;
  };

  return (
    <Card className={classes.actionWrap}>
      <CardContent>
        <ButtonGroup variant="outlined" color="default">
          {actionButtons.map((item: IButton, index) => (
            <Box key={index}>
              <Button
                onMouseOver={() => setIsHover(true)}
                onMouseLeave={() => setIsHover(false)}
                id={
                  item.type === "WHITE_SPACES"
                    ? "toggleSpace"
                    : "actionWraper-" + index.toString()
                }
                disableTouchRipple
                className={`
                                    ${
                                      actionButtons.length > 1
                                        ? index === 0
                                          ? classes.firstBtn
                                          : classes.secondBtn
                                        : classes.singleBtn
                                    }
                                    ${
                                      item.type === "WHITE_SPACES" &&
                                      appState.showWhiteSpace
                                        ? classes.activeBtn
                                        : ""
                                    }
                                    ${
                                      item.type === "SHOW_CODE" &&
                                      appState.showCode
                                        ? classes.activeBtn
                                        : ""
                                    }
                                    ${
                                      item.type === "TRACK_CHANGES" &&
                                      actionState.trackChanges
                                        ? classes.activeBtn
                                        : ""
                                    }
                                `}
                onClick={(e: React.MouseEvent<HTMLElement>) =>
                  handleClick(e, index, item.type)
                }
              >
                <LightTooltip
                  title={tooltipTitle(item.type)}
                  placement="bottom-start"
                  open={handleTooltip(item)}
                >
                  <Box
                    display={"flex"}
                    flexDirection={"column"}
                    alignItems={"center"}
                  >
                    {item.icon}
                    <Typography variant="body2">
                      {" "}
                      {item.type === "ALL_SEGMENTS" ? state[0].name : item.name}
                    </Typography>
                    {item.options && (
                      <ArrowDropDownIcon className={classes.actionIcon} />
                    )}
                  </Box>
                </LightTooltip>
              </Button>

              {
                // item.type === "WHITE_SPACES" && (
                //   <>
                //     {/* <Button id='toggleSpace'
                //                  // onClick={(e:React.MouseEvent<HTMLElement>) => toggleSpaceEvent(e,index,item.type)} //
                //                   >toggleSpace</Button> */}
                //     <Button id="parseTagBtn">Pars Tag</Button>
                //     <Button id="convertTagBtn">Convert Tag</Button>
                //   </>
                // )
              }

              {item.type === "VERIFY" && (
                <>
                  <IconButton
                    onClick={handleModalOpen}
                    size={"small"}
                    style={{ position: "absolute", bottom: "0", right: "0" }}
                  >
                    <LaunchIcon className={classes.iconBtn} />
                  </IconButton>
                </>
              )}

              <Modal
                open={open}
                onClose={handleModalClose}
                aria-labelledby="parent-modal-title"
                aria-describedby="parent-modal-description"
                className="MuiModal-root"
              >
                <Box className={classes.parentModalStyles}>
                  <Box className={classes.modalTitle} key={0}>
                    List of Checks
                  </Box>
                  <Box className={classes.modalBody} key={1}>
                    <Box
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      <CheckBoxBasic actionState={actionState} />
                      <CheckBoxCommon actionState={actionState} />
                      <CheckBoxAdvance actionState={actionState} />
                    </Box>
                  </Box>
                  <Box className={classes.modalFooter} key={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleModalClose}
                    >
                      Close
                    </Button>
                  </Box>
                </Box>
              </Modal>

              {anchorEl && item.options && (
                <Menu
                  id="UserMenu"
                  className={classes.headerMenu}
                  anchorEl={anchorEl[index]}
                  keepMounted
                  open={Boolean(anchorEl[index])}
                  onClose={() => handleClose(index)}
                  TransitionComponent={Fade}
                  anchorOrigin={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                          vertical: "bottom",
                          horizontal: "left",
                        }
                      : {
                          vertical: "bottom",
                          horizontal: "right",
                        }
                  }
                  transformOrigin={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                          vertical: "top",
                          horizontal: "left",
                        }
                      : {
                          vertical: "top",
                          horizontal: "right",
                        }
                  }
                  PaperProps={
                    item.type !== "ALL_SEGMENTS"
                      ? {
                          style: {
                            minWidth: 200,
                          },
                        }
                      : {
                          style: {
                            minWidth: 200,
                            height: "305px",
                            overflowY: "scroll",
                            paddingLeft: "15px",
                            top: "86px !important",
                          },
                        }
                  }
                >
                  {item.options.map((option: any) => (
                    <Box>
                      {item.type === "ALL_SEGMENTS" ? (
                        <Box display={"flex"} flexDirection={"row"}>
                          <FormControlLabel
                            className={classes.labelStyle}
                            control={
                              <Checkbox
                                checked={state.some((item) => {
                                  if (item.name === option.name) return true;
                                })}
                                onChange={(e) => handleChange(e, option.name)}
                                inputProps={{
                                  "aria-label": "primary checkbox",
                                }}
                                className={classes.checkboxColor}
                              />
                            }
                            label={
                              window?.navigator.userAgent.indexOf("Mac") !== -1
                                ? option.name.replace("Ctrl", "Cmd")
                                : option.name
                            }
                          />
                        </Box>
                      ) : (
                        <MenuItem
                          onClick={() => handleMenuClick(index, option.type)}
                          disabled={
                            (option.type === "CONFIRM" ||
                              option.type === "COPY" ||
                              option.type === "CLEAR" ||
                              option.type === "TRANSLATE_SEGMENT" ||
                              option.type === "ACCEPT_CHANGES" ||
                              option.type === "REJECT_CHANGES") &&
                            appState.selected === 0
                              ? true
                              : false
                          }
                        >
                          {window?.navigator.userAgent.indexOf("Mac") !== -1
                            ? option.name.replace("Ctrl", "Cmd")
                            : option.name}
                        </MenuItem>
                      )}
                    </Box>
                  ))}
                </Menu>
              )}
            </Box>
          ))}
        </ButtonGroup>
      </CardContent>
    </Card>
  );
};

export default React.memo(ActionWraper);
