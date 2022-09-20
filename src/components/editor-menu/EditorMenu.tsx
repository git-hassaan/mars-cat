import React, { useReducer } from "react";
import { Box, Button, ButtonGroup, Card, CardContent } from "@material-ui/core";
import { IButton } from "./Interfaces";
import { IAppState } from "src/interfaces";
import ActionReducer, { intialState } from "./ActionReducer";
import ActionWraper from "./ActionWraper";
import ButtonsList from "./ButtonsList";
import useStyles from "./EditorMenuStyles";
import menuData from "../../components/menu/Menu";
interface IProps {
  appState: IAppState;
  appDispatch: Function;
}

const EditorMenu = ({ appState, appDispatch }: IProps) => {
  const classes = useStyles();
  const [state, dispatch] = useReducer(ActionReducer, intialState);

  const handleClick = (type: string) => {
    if (
      type === "UNDO" ||
      type === "REDO" ||
      type === "SHOW_CODE" ||
      type === "WHITE_SPACES"
    ) {
      appDispatch({ type: type });
    }
    else if(type === "CONFIRM" && appState.selected === 0){
       
    }
    else if (type === "MERGE") {
      appDispatch({ type: type, payload: appState });
    } else {
      dispatch({ type: type, payload: appState.data });
    }

  };

  return (
    <Box>
      {ButtonsList.map((item: any, idx1: number) => (
        <>
          {item.length > 3 ? (
            <Card className={classes.actionWrap} key={idx1}>
              <CardContent>
                <ButtonGroup
                  className={classes.buttonGroup}
                  variant="outlined"
                  color="default"
                >
                  {item.map((btn: IButton, idx2: number) => (
                    <Button onClick={() => handleClick(btn.type)} key={idx2}>
                      {btn.icon}
                    </Button>
                  ))}
                </ButtonGroup>
              </CardContent>
            </Card>
          ) : (
            <ActionWraper
              actionState={state}
              appState={appState}
              actionDispatch={dispatch}
              appDispatch={appDispatch}
              actionButtons={item}
              btnClick={handleClick}
              key={idx1}
            />
          )}
        </>
      ))}
    </Box>
  );
};

export default React.memo(EditorMenu);
