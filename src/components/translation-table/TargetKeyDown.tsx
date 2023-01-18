import { IAppState } from "src/interfaces";
const TargetKeyDown = (
  event: any,
  appDispatch: any,
  appState: IAppState,
  flag: any,
  menuData: Function,
  setOpen: Function,
  setToggle: Function
) => {
  var code = event?.keyCode;

  if (code === 77 && (event?.ctrlKey || event.metaKey)) {
    appDispatch({
      type: "MERGE",
    });
  }

  if (code === 73 && (event?.ctrlKey || event.metaKey)) {
    event.preventDefault();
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

  // Tab
  if (code === 9) {
    event?.preventDefault();
    menuData("next_text_range");
  }

  // if (event?.ctrlKey && code === 81) {
  //   alert('sad');
  //   event.preventDefault();
  //   event.stopPropagation();
  // }
  // Ctrl + Q

  // document.addEventListener('keydown', function (event) {
  //   if (event.ctrlKey && event.keyCode == 81 && !(event.shiftKey || event.altKey || event.metaKey))
  //     alert("Q Pressed");
  // });

  if ((event?.ctrlKey || event.metaKey) && code === 81) {
    event?.preventDefault();
    menuData("extendSelection");
  }

  // Lock 
  if (code === 76 && (event?.ctrlKey || event.metaKey)) {
    event?.preventDefault();
    menuData("lock");
  }

  // Unlock
  if (code === 75 && (event?.ctrlKey || event.metaKey)) {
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

  if (code === 115) {
    let text = window?.getSelection()?.toString();
    setToggle({ seg: "tm|tb", id: '', textInput: '' });
    appDispatch({
      type: "ADD_NEW_TERM",
      payload: { flag, text },
    });
    setOpen(true);
  }
};
export default TargetKeyDown;