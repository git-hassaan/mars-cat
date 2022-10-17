import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Divider,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tooltip,
} from "@material-ui/core";

import * as Icons from "src/material-ui";
import { useRenderTags } from "src/helpers";
import { IAppState, ISegment } from "src/interfaces";
import useStyles from "../../pages/home/HomeStyles";
import Menu from "../../components/menu/Menu";
import { Markup } from "interweave";
import { withStyles, Theme } from "@material-ui/core/styles";
import { useMutation } from "@apollo/client";
import SAVE_SEGMENTS from "src/helpers/mutations/saveSegmentTranslation";

import {
  HandleReplaceWith,
  HandleReplaceAll,
  ClickPropagationFlow,
  RightClickFunction,
  TargetKeyDown,
  MakePropArray,
  GetIcon,
  ReplaceSearch,
} from "src/components/index";

interface IProps {
  appState: IAppState;
  appDispatch: Function;
  toggle: any;
  setToggle: Function;
}

const TranslationTable = ({
  appState,
  appDispatch,
  toggle,
  setToggle,
}: IProps) => {
  const classes = useStyles();
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [propagaionData, setPropagaionData]: any = useState([]);
  const [translationData, setTranslationData]: any = useState([]);
  const [translationDataCount, setTranslationDataCount] = useState(0);
  const [selected, setSelected] = useState<string | number>("");
  const { renderTags } = useRenderTags();
  const [x, setX] = useState<any>(0);
  const [y, setY] = useState<any>(0);
  const [disableReplace, setDisableReplace] = useState(true);
  const [disableReplaceAll, setDisableReplaceAll] = useState(true);
  const [value, setValue] = useState("");
  const [targetValue, setTargetValue] = useState("");
  const [flag, setFlag]: any = useState();
  const [isLocked, setIsLocked]: any = useState(false);

  const [SaveSegments, { data, error }] = useMutation(SAVE_SEGMENTS, {
    errorPolicy: "all",
  });

  const changeTab = (id: any) => {
    setToggle({ seg: "query", id: id });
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

  // const handleContextMenu = (e: any) => {
  //   e.preventDefault();
  //   e.clientX + 347 > window.innerWidth
  //     ? setX(`${window.innerWidth - 377}px`)
  //     : setX(e.clientX);
  //   if (e.clientY < 350) {
  //     if (window.scrollY > 320 && window.scrollY < 360) {
  //       setY(`${e.clientY + 250}px`);
  //     } else {
  //       setY(`${e.clientY + 0}px`);
  //     }
  //   } else if (e.clientY > 650 && window.scrollY > 360) {
  //     setY(`${e.clientY - 10}px`);
  //   } else {
  //     setY(`${e.clientY - 50}px`);
  //   }
  //   setShowMenu(true);
  // };

  const [anchorPoint, setAnchorPoint] = useState({ x: 0, y: 0 });
  const [show, setShow] = useState(false);

  const handleContextMenu = useCallback(
    (event) => {
      event.preventDefault();
      let temp: any = appState.data.filter(
        (item: any) => item.id === appState.selected
      );
      let lock = temp[0]?.isLocked;
      if (!window.scrollY) {
        setAnchorPoint({ x: event.pageX, y: event.pageY });
      } else if (window.scrollY && lock) {
        setAnchorPoint({ x: event.pageX, y: event.pageY });
      } else if (window.scrollY && window.scrollY < 400 && !lock) {
        setAnchorPoint({ x: event.pageX, y: event.pageY });
      } else if (window.scrollY && window.scrollY > 400 && !lock) {
        setAnchorPoint({ x: event.pageX, y: event.pageY - 350 });
      }
      setShow(true);
    },
    [setAnchorPoint, appState.selected]
  );

  const handleClick = useCallback(() => (show ? setShow(false) : null), [show]);

  useEffect(() => {
    document.addEventListener("click", handleClick);
    //document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  });

  /* End ContextMenu */

  useEffect(() => {
    setTranslationData(appState.data);
    checkPropagation();
  }, [appState.data]);

  const onSaveSegments = (flag: any, row: ISegment) => {
    let target1 = row.target === "<br>" ? "" : row.target;
    console.log(
      row.target,
      " :target sSegmentId:",
      row.sSegmentId,
      " tl: ",
      row.tl,
      " \n state: ",
      row.state,
      " isLocked: ",
      row.isLocked
    );

    if (flag === "lock") {
      console.log("saving lock");
      SaveSegments({
        variables: {
          target: target1,
          tSegmentId: row.tSegmentId !== null ? row.tSegmentId : 0,
          sSegmentId: row.sSegmentId,
          tl: row.tl,
          state: row.state,
          isLocked: true,
        },
      });
    } else if (flag === "unlock") {
      console.log("saving unlock");
      SaveSegments({
        variables: {
          target: target1,
          tSegmentId: row.tSegmentId !== null ? row.tSegmentId : 0,
          sSegmentId: row.sSegmentId,
          tl: row.tl,
          state: row.state,
          isLocked: false,
        },
      });
    } else if (flag === "target") {
      console.log("saving target");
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
    } else {
      console.log("saving state");
      SaveSegments({
        variables: {
          target: target1,
          tSegmentId: row.tSegmentId !== null ? row.tSegmentId : 0,
          sSegmentId: row.sSegmentId,
          tl: row.tl,
          state: flag,
          isLocked: row.isLocked,
        },
      });
    }
  };

  const checkPropagation = () => {
    let temp2: any = [];
    for (let index = 0; index < appState?.data?.length; index++) {
      const element = appState.data[index];
      let propFlag = 0;
      appState.data.forEach((element2: any) => {
        if (element.source === element2.source) propFlag++;
      });
      if (propFlag > 1) {
        temp2.push({
          propagation: true,
          id: element.id,
          source: element.source,
        });
      }
    }
    let res = MakePropArray(temp2);
    setPropagaionData(res);
  };

  const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCaseSensitive(event.target.checked);
  };

  const handleInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    let rowHTML: any;

    if (e) {
      rowHTML = e.target.innerHTML;
    } else {
      rowHTML = row.target;
    }

    let lastRedoH = appState.redoHistory[appState.redoHistory.length - 1];
    let lastUndoH = appState.undoHistory[appState.undoHistory.length - 1];
    let redoFound = lastRedoH && lastRedoH.history === rowHTML;
    let undoFound = lastUndoH && lastUndoH.history === rowHTML;
    const idArray: any = [];

    propagaionData.forEach((elem: any) => {
      elem.forEach((el: any) => {
        if (el.id != row.id)
          if (el.source === row.source && el.propagation === true)
            idArray.push(el.id);
      });
    });
    propagaionData.forEach((elem: any) => {
      elem.forEach((el: any) => {
        if (el.id === row.id && el.propagation === true) {
          let i = 0;
          for (i = 0; i < idArray.length; i++) {
            if (idArray[i] != row.id) {
              appState.data.forEach((item: any) => {
                if (item.id === idArray[i]) {
                  let editorHTML = document.getElementById(
                    "custom-editor" + idArray[i]
                  );
                  if (editorHTML) {
                    editorHTML.innerHTML = rowHTML;
                    item.target = rowHTML;
                  }
                }
              });
            }
          }
        }
      });
    });

    appState.data.forEach((item: any) => {
      if (item.id === row.id) {
        item.target = rowHTML;
      }
    });

    if (!redoFound && !undoFound) {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: rowHTML,
        },
      });
    }
  };

  const menuData = async (exec: string) => {
    let targetDivContent: any = document?.getElementById(
      "custom-editor" + selected
    );

    let selected_data = translationData.filter(
      (element: any) => element.id === selected
    );
    let para =
      flag === "t" ? selected_data[0]?.target : selected_data[0]?.source;
    const text: any = window.getSelection()?.toString();
    console.log(" text", text);
    let onRightClickData = text ? text : para;
    let res: any = await RightClickFunction(
      exec,
      translationData,
      targetDivContent,
      onRightClickData,
      selected,
      flag,
      checkPropagation
    );
    if (res && res.length > 0) {
      setTranslationData(res);
      let result = res.filter((row: any) => row.id === selected);

      if (result[0]) {
        onSaveSegments(exec, result[0]);
      }
    }
  };

  const handleFocus = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    handlePropagation(handleInput);

    appState.selected = row.id;

    setSelected(row.id);
    //  alert(abc)
    // setOnRightClickData(row.target);
    setIsLocked(row.isLocked);

    let element = document.getElementById("custom-editor" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    // element?.addEventListener("paste", function (e: any) {
    //   var text = e.clipboardData.getData("text/plain");
    //   document.execCommand("insertHTML", false, renderTags(text));
    //   e.preventDefault();
    // });
    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);
    // console.log(isLocked, 'isLockeddddd')
    if (findRow === undefined) {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: e.target.innerHTML,
        },
      });
    }
    setFlag("t");
  };

  const handleFocusSource = (
    e: React.ChangeEvent<HTMLInputElement>,
    row: ISegment
  ) => {
    appState.selected = row.id;
    setFlag("s");
    appState.selected = row.id;

    setSelected(row.id);
    console.log(row.isLocked, "RoW.islOckedddd");
    setIsLocked(row.isLocked);
    handlePropagation(handleInput);
    // setOnRightClickData(row.source);
    let element = document.getElementById("source-td" + row.id);
    element?.addEventListener("contextmenu", handleContextMenu);

    // element?.addEventListener("paste", function (e: any) {
    //   var text = e.clipboardData.getData("text/plain");
    //   document.execCommand("insertHTML", false, renderTags(text));
    //   e.preventDefault();
    // });
    let oldUndoH = [...appState.undoHistory];
    let findRow = oldUndoH.find((undoH) => undoH.id === row.id);

    if (findRow === undefined) {
      appDispatch({
        type: "ADD_HISTORY",
        payload: {
          id: row.id,
          history: e.target.innerHTML,
        },
      });
    }
  };

  const searchTargetText = (e: any) => {
    if (e.target.value !== "") {
      setTargetValue(e.target.value);
      let filteredData: any = [];
      // for(let i = 0; i < translationData.length; i++) {
      //     if(translationData[i].target.toLowerCase().includes(e.target.value.toLowerCase())) {
      //         filteredData.push(translationData[i]);
      //     }
      // }
      for (let i = 0; i < translationData.length; i++) {
        let searchVal = e.target.value;
        let searchString = translationData[i].target;
        if (!caseSensitive) {
          searchVal = searchVal?.toLowerCase();
          searchString = searchString?.toLowerCase();
        }
        if (searchVal?.includes(" ")) {
          if (searchString.includes(searchVal)) {
            filteredData.push(translationData[i]);
          }
        } else {
          searchString.split(" ").forEach((element: any) => {
            if (element.includes(searchVal)) {
              filteredData.push(translationData[i]);
            }
          });
        }
      }
      setTranslationDataCount(filteredData.length);
      // setTranslationData(filteredData);
    } else {
      setTargetValue(e.target.value);
      setTranslationDataCount(0);
      // setTranslationData(appState && appState.data?appState.data:[]);
    }
  };
  // Hassaan Asim work:
  // const highlightSearch = (searchText: any, id: any) => {
  //   if (searchText !== "") {
  //     console.log(" searchText: ", searchText, ", id:", id);
  //     let doc: any = document.getElementById("source-td" + id);
  //     if (doc) {
  //       const content = doc.textContent;
  //       const searchExp = new RegExp(searchText, "ig");
  //       const matches = content?.match(searchExp);
  //       if (matches) {
  //         setMatchCount(matches.length);
  //         doc.innerHTML = content?.replace(searchExp, function (match: string) {
  //           return renderTags("<span class='highlight'>" + match + "</span>");
  //         });
  //       }
  //     }
  //   } else {
  //     Array.from(document.querySelectorAll(".editorjs")).forEach((el) =>
  //       el.classList.remove("highlight")
  //     );
  //   }
  // };
  const searchSourceText = (e: any) => {
    if (e.target.value !== "") {
      setValue(e.target.value);
      let filteredData: any = [];
      for (let i = 0; i < translationData.length; i++) {
        let searchVal = e.target.value;
        let searchString = translationData[i].source;
        if (!caseSensitive) {
          searchVal = searchVal?.toLowerCase();
          searchString = searchString?.toLowerCase();
        }
        if (searchVal?.includes(" ")) {
          if (searchString.includes(searchVal)) {
            filteredData.push(translationData[i]);
          }
        } else {
          searchString.split(" ").forEach((element: any) => {
            if (element.includes(searchVal)) {
              filteredData.push(translationData[i]);
            }
          });
        }
      }
      setTranslationDataCount(filteredData.length);
      // setTranslationData(filteredData);
    } else {
      setValue(e.target.value);
      setTranslationDataCount(0);
      // setTranslationData(appState && appState.data?appState.data:[]);
    }
  };

  const [replaceValue, setReplaceValue] = useState("");

  const replaceText = (e: any) => {
    const newValue = e.currentTarget.value;
    setReplaceValue(newValue);
    setDisableReplace(e.target.value === "");
    setDisableReplaceAll(e.target.value === "");
  };

  function escapeRegExp(string: any) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
  }

  function replaceAll(str: any, find: any, replace: any) {
    return str.replace(new RegExp(escapeRegExp(find), "g"), replace);
  }

  const handleReplaceWith = async (e: any) => {
    if (value !== "" || targetValue !== "") {
      let replacedData: any = await HandleReplaceWith({
        targetValue,
        translationData,
        value,
        caseSensitive,
        replaceAll,
        replaceValue,
      });
      if (replacedData && replacedData.length > 0)
        setTranslationData(replacedData);
    }
  };

  const handleReplaceAll = async (e: any) => {
    if (value !== "" || targetValue !== "") {
      let replacedData: any = await HandleReplaceAll({
        targetValue,
        translationData,
        value,
        caseSensitive,
        replaceAll,
        replaceValue,
      });
      if (replacedData && replacedData.length > 0)
        setTranslationData(replacedData);
    }
  };

  const handleClearFilters = (e: any) => {
    setValue("");
    setTargetValue("");
  };

  const handlePropagation = (handlePropagation: Function) => {
    appDispatch({
      type: "SELECTED",
      payload: handlePropagation,
    });
  };

  const style = (): any => {
    return {
      WebkitUserModify: "read-only",
    };
  };

  useEffect(() => {
    // console.log("-->", appState.filters);
  }, [appState.filters]);

  if (error) {
    console.log("error ==>", error?.message);

    return <div>Error {error?.message}</div>;
  }

  return (
    <Box>
      {show ? (
        <Menu
          x={x}
          y={y}
          menuData={menuData}
          flag={flag}
          isLocked={isLocked}
          appDispatch={appDispatch}
          appState={appState}
          anchorPoint={anchorPoint}
          show={show}
        />
      ) : (
        ""
      )}
      <Paper className={classes.boxWrap} elevation={1}>
        {ReplaceSearch(
          classes,
          value,
          searchSourceText,
          searchTargetText,
          targetValue,
          replaceText,
          disableReplace,
          handleReplaceWith,
          caseSensitive,
          handleCaseCheck,
          disableReplaceAll,
          handleReplaceAll,
          handleClearFilters,
          translationDataCount
        )}

        <Divider />
        <Box p={3}>
          <TableContainer
          //  onBlur={()=>appState.selected = 0}
          >
            <Table
              className={`${classes.translationTable} custom-table`}
              aria-label="simple table"
            >
              <TableBody>
                {translationData &&
                  translationData.map((row: ISegment, ind: any) => (
                    <TableRow
                      key={row.id}
                      className={`${selected === row.id ? "active" : ""}`}
                      id={"row" + row?.id}
                      // onClick={() => appState.selected = row.id}
                    >
                      <TableCell>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="baseline"
                        >
                          <Box textAlign={"center"} width={"28px"}>
                            {row.segmentCount}
                          </Box>

                          {propagaionData &&
                            propagaionData.map(
                              (item1: any, propIndex: number) =>
                                item1.map((item2: any, i: number) => {
                                  if (item2.id === row.id) {
                                    if (
                                      propagaionData[propIndex][i][
                                        "propagation"
                                      ] === true ||
                                      propagaionData[propIndex][i][
                                        "propagation"
                                      ] === false
                                    ) {
                                      return (
                                        <Box marginLeft={"4px"} key={i}>
                                          <IconButton
                                            style={{ padding: "8px" }}
                                            onClick={(e) =>
                                              ClickPropagationFlow(
                                                e,
                                                item2.id,
                                                propagaionData,
                                                setPropagaionData
                                              )
                                            }
                                          >
                                            <Icons.LinkOutlinedIcon
                                              color={
                                                propagaionData[propIndex][i][
                                                  "propagation"
                                                ]
                                                  ? "primary"
                                                  : "disabled"
                                              }
                                              className="font_14"
                                            />
                                          </IconButton>
                                        </Box>
                                      );
                                    }
                                  }
                                })
                            )}
                        </Box>
                      </TableCell>
                      <TableCell
                        id={"source-td" + row.id}
                        contentEditable
                        suppressContentEditableWarning={true}
                        onFocus={(e: any) => handleFocusSource(e, row)}
                        onDrop={(e: any) => e.preventDefault()}
                        onKeyDown={(e: any) =>
                          TargetKeyDown(
                            e,
                            appDispatch,
                            appState,
                            flag,
                            menuData
                          )
                        }
                        onInput={(e: any) => handleInput(e, row)}
                        onClick={() => {
                          appState.selected = row.id;
                          handlePropagation(handleInput);
                        }}
                        // onBlur = {()=> appState.selected = 0}
                      >
                        <div
                          style={style()}
                          dangerouslySetInnerHTML={{
                            __html: renderTags(row.source),
                          }}
                        />
                        <a
                          onClick={() => {
                            if (!row.isLocked)
                              appDispatch({ type: "COPY", payload: appState });
                          }}
                        >
                          <Icons.LogoutIcon
                            className={`${classes.sourceIcon} custom_icon`}
                          />
                        </a>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Box style={{ float: "left" }}>
                            {row.isLocked === true
                              ? GetIcon(classes, "lock")
                              : (row.state === "draft" ||
                                  row.state === "translated") &&
                                GetIcon(classes, row.state)}
                          </Box>
                          <Box style={{ float: "right" }}>
                            {row.state !== "draft" && row.state !== "translated"
                              ? GetIcon(classes, row.state)
                              : GetIcon(classes, "initial")}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell
                        id={"custom-editor" + row.id}
                        suppressContentEditableWarning={true}
                        contentEditable
                        onInput={(e: any) => handleInput(e, row)}
                        onFocus={(e: any) => handleFocus(e, row)}
                        onDrop={(e: any) => e.preventDefault()}
                        onKeyDown={(e: any) =>
                          TargetKeyDown(
                            e,
                            appDispatch,
                            appState,
                            flag,
                            menuData
                          )
                        }
                        onClick={() => {
                          appState.selected = row.id;
                          handlePropagation(handleInput);
                        }}
                        onBlur={(e: any) => {
                          e?.preventDefault();
                          onSaveSegments("target", translationData[ind]);
                        }}
                        // onBlur = {()=> appState.selected = 0}
                      >
                        {row.isLocked ? (
                          <div
                            style={style()}
                            dangerouslySetInnerHTML={{
                              __html: renderTags(row.target),
                            }}
                          />
                        ) : (
                          <Markup
                            //  className="editorjs"
                            content={renderTags(row.target)}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          alignItems="center"
                          className={classes.qaIcons}
                        >
                          <LightTooltip
                            placement="bottom-end"
                            title="Ask questions"
                            interactive
                          >
                            <Icons.HelpOutlineRoundedIcon
                              onClick={() => changeTab(row.id)}
                            />
                          </LightTooltip>
                          <Icons.WarningIcon color="primary" />
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Paper>
    </Box>
  );
};

export default React.memo(TranslationTable);
