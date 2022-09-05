const TargetKeyUp = (
  event: any,
  menuData: Function,
  row: any,
  appDispatch: any,
  appState: any
) => {
  var code = event?.keyCode;
  if (code === 77 && event?.ctrlKey) {
    menuData("merge");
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
};

export default TargetKeyUp;
