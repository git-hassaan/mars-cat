import { IAppState } from "src/interfaces";
const TargetKeyDown = (
  event: any,
  appDispatch: any,
  appState: IAppState,
  flag: any,
  menuData: Function,
) => {
  var code = event?.keyCode;
  if (code === 77 && (event?.ctrlKey || event.metaKey)) {
    appDispatch({
      type: "MERGE",
    });
  }
  if (code === 73 && (event?.ctrlKey || event.metaKey)) {
    appDispatch({
      type: "COPY",
      payload: appState,
    });
  }
  if (code === 68 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    appDispatch({
      type: "CLEAR",
      payload: appState,
    });
  }
  if (code === 114) {
    event?.preventDefault();
    const text: any = window.getSelection()?.toString();
    appDispatch({
      type: "CONCORDANCE_SEARCH",
      payload: { flag, text },
    });
  }
  if (code === 81 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    appState.data.forEach((element: any, index: number) => {
      if (element.id === appState.selected) {
        if (index + 1 < appState.data?.length) {
          let ele: any = document.getElementById('custom-editor' + appState.data[index + 1]?.id);
          ele.focus();
        }

      }
    })
  }

  if (code === 76 && (event?.ctrlKey || event.metaKey)) { // lock
    event?.preventDefault();
    menuData("lock");
  }

  if (code === 75 && (event?.ctrlKey || event.metaKey)) { // unlock
    event?.preventDefault();
    menuData("unlock");
  }
  if (code === 13 && (event?.ctrlKey || event.metaKey) && appState?.user_type?.translate === true) {

    event?.preventDefault();
    menuData("translated");
  }

  if (code === 13 && (event?.altKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();
    menuData("reviewed");
  }
  if (code === 80 && (event?.altKey || event.metaKey)) {
    event?.preventDefault();
    menuData("rejected");
  }
  if (code === 65 && (event?.altKey || event.metaKey) && appState?.user_type?.translate === false) {
    event?.preventDefault();
    menuData("approved");
  }



};

export default TargetKeyDown;


// const TargetKeyUp = (
//   event: any,
//   menuData: Function,
//   appDispatch: any,
//   appState: any
// ) => {
//   var code = event?.keyCode;
//   if (code === 77 && event?.ctrlKey) {
//     menuData("merge");
//   }
//   if (code === 73 && event?.ctrlKey) {
//     appDispatch({
//       type: "COPY",
//       payload: appState,
//     });
//   }
//   if (code === 81 && event?.ctrlKey) {
//     appDispatch({
//       type: "CLEAR",
//       payload: appState,
//     });
//   }
// };

// export default TargetKeyUp;
