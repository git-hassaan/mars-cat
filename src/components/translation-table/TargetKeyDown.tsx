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
    const text: any = window.getSelection()?.toString();
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text },
    });
  }
};

export default TargetKeyDown;
