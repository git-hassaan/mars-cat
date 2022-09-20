const TargetKeyDown = (
  event: any,
  appDispatch: any,
  appState: any,
  flag: any
) => {
  var code = event?.keyCode;
  if (code === 77 && event?.ctrlKey) {
    appDispatch({
      type: "MERGE",
    });
  }
  if (code === 73 && event?.ctrlKey) {
    appDispatch({
      type: "COPY",
      payload: appState,
    });
  }
  if (code === 81 && event?.ctrlKey) {
    appDispatch({
      type: "CLEAR",
      payload: appState,
    });
  }
  if (code == 114) {
    event.preventDefault();
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { appState, flag },
    });
  }
};

export default TargetKeyDown;
