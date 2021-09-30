import React, { useEffect, useReducer } from 'react';
import { Box, Button, ButtonGroup, Card, CardContent } from '@material-ui/core';
import { IButton } from './Interfaces';
import { IAppState, ISegment } from 'src/interfaces';
import { useTrackChanges } from 'src/helpers';
import ActionReducer, { intialState } from './ActionReducer';
import ActionWraper from './ActionWraper';
import ButtonsList from './ButtonsList';
import useStyles from './EditorMenuStyles';

interface IProps{
    appState: IAppState,
    appDispatch: Function
}

const EditorMenu = ({appState, appDispatch}:IProps) => {
    const classes = useStyles();
    const {trackChanges} = useTrackChanges();
    const [state, dispatch] = useReducer(ActionReducer, intialState);

    const handleClick = (type:string) => {
        if(type==='UNDO' || type==="REDO"){
            appDispatch({ type:type })
        }else{
            dispatch({ type:type })
        }
    }

    useEffect(() => {
        if(state.trackChanges){
            appState.data.forEach((el:ISegment) => {
                let row = document.getElementById('custom-editor'+el.id);
                row?.addEventListener('beforeinput', trackChanges, false);
            });
        }else{
            appState.data.forEach((el:ISegment) => {
                let row = document.getElementById('custom-editor'+el.id);
                row?.removeEventListener('beforeinput', trackChanges, false);
            });
        }
    },[state, appState.data, trackChanges])


    return(
        <Box>
            {ButtonsList.map((item) => (
                <>
                    {item.length>3 ?
                         <Card className={classes.actionWrap}>
                            <CardContent>
                                <ButtonGroup className={classes.buttonGroup} variant="outlined" color="default">
                                    {item.map((btn:IButton) => (
                                        <Button onClick={() => handleClick(btn.type)}>
                                            {btn.icon}
                                        </Button>
                                    ))}
                                </ButtonGroup>
                            </CardContent>
                        </Card>:
                        <ActionWraper actionButtons={item} btnClick={handleClick} />
                    }
                </>
            ))}
        </Box>
    )
}

export default React.memo(EditorMenu);