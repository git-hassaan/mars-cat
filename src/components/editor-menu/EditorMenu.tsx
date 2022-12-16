import React, { useReducer, useState } from "react";
import { Box, Button, ButtonGroup, Card, CardContent } from "@material-ui/core";
import { IButton } from "./Interfaces";
import { IAppState } from "src/interfaces";
import ActionReducer, { intialState } from "./ActionReducer";
import ActionWraper from "./ActionWraper";
import ButtonsList from "./ButtonsList";
import useStyles from "./EditorMenuStyles";
interface IProps {
  appState: IAppState;
  appDispatch: Function;
  scrollValue: any;
}
const EditorMenu = ({ appState, appDispatch, scrollValue }: IProps) => {
  const [update, setUpdate] = useState(true);
  const classes = useStyles();
  const [state, dispatch] = useReducer(ActionReducer, intialState);

  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
  }

  const [boldData, setBoldData] = useState([{
    "id": 0,
    "text": "",
    "isBold": false
  },]);

  const applyBoldClass = (textToBold: any) => {
    if (textToBold) {
      let change: any = "<span class='bold'>" + textToBold + "</span>";
      console.log(change)
      return change;
    }
    // setUpdate(!update)
  }

  const handleClick = (type: string) => {
    if (
      type === "UNDO" || type === "REDO" || type === "SHOW_CODE"
    ) {
      appDispatch({ type: type });
    }
    else if (type === "CONFIRM" && appState.selected === 0) {
      // appState.selected === 0
    }
    else if (type === "MERGE") {
      appDispatch({ type: type, payload: appState });
    }
    else if (type === "BOLD") {
      // <b> alpha </b>
      // appState.data.forEach((element: any) => {
      //   let target = element.target;
      //   if (element?.id === appState.selected && element.isLocked === false) {
      //     let text = window?.getSelection()?.toString();
      //     let selection: any = window.getSelection();
      //     let { nodeName } = selection.anchorNode?.parentElement;
      //     if (text) {
      //       if (nodeName === "B") {
      //         let abc = target.split('<b>').join('');
      //         let xyz = abc.split('</b>').join('');
      //         element.target = xyz;
      //       } else {
      //         let replaceText = '<b>' + text + '</b>';
      //         element.target = target.replace(text, replaceText);
      //       }
      //     }
      //     else {
      //       if (target.includes('<b>')) {
      //         let abc = target.replace(new RegExp(escapeRegExp('<b>'), 'g'), '');
      //         let xyz = abc.replace(new RegExp(escapeRegExp('</b>'), 'g'), '');
      //         element.target = xyz;
      //       } else {
      //         let replaceText = '<b>' + target + '</b>';
      //         element.target = replaceText;
      //       }
      //     }
      //   }
      // });
      setUpdate(!update)

      appDispatch({ type: type });
    }
    else if (type === "WHITE_SPACES") {
      dispatch({ type: type, payload: appState.data });
    }
    else {
      dispatch({ type: type, payload: appState.data });
    }

  };

  return (
    <Box className={scrollValue < 64 ? classes.sticky : `${classes.stickyShadow} ${classes.sticky}`}>
      {ButtonsList.map((item: any, idx1: number) => {
        if (item.length > 3) {
          return <Card className={classes.actionWrap}
            key={idx1}
          >
            <CardContent>
              <ButtonGroup
                className={classes.buttonGroup}
                variant="outlined"
                color="default"
              >
                {item.map((btn: IButton, idx2: number) =>
                  <Button onClick={(e) => handleClick(btn.type)} key={idx2}>
                    {btn.icon}
                  </Button>
                )}
              </ButtonGroup>
            </CardContent>
          </Card>
        } else {
          return <ActionWraper
            actionState={state}
            appState={appState}
            actionDispatch={dispatch}
            appDispatch={appDispatch}
            actionButtons={item}
            btnClick={handleClick}
            key={idx1}
          />
        }
      }
      )}
    </Box>
  );
};

export default React.memo(EditorMenu);