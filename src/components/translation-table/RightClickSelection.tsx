import useRenderTags from "src/helpers/custom-hooks/RenderTags";

async function MenuData(exec: string, temp: any, targetDivContent: any, onRightClickData: string, selected: string | number, flag: any, checkPropagation: Function) {
  //  let targetDivContent:any = document?.getElementById('custom-editor'+selected);
  //  let sourceDivContent: any = document?.getElementById('source-td' + selected);
  //  let temp= translationData;
  let ret: any = [];
  const { renderTags } = useRenderTags();
  switch (exec) {
    case 'copy':
      // console.log('copy ',selected);
      {
        onRightClickData && flag === 't' ?
          navigator?.clipboard?.writeText(onRightClickData).then(function () {
            console.log('Async: Copying to clipboard was successful!');
          }, function (err) {
            console.error('Async: Could not copy text: ', err);
          }) :
          navigator?.clipboard?.writeText(flag).then(function () {
            console.log('Async: Copying to Source');
          }, function (err) {
            console.error('Async: Source error: ', err);
          })
      }
      break;

    case 'cut':
      // console.log('cut ',selected);
      navigator?.clipboard?.writeText(onRightClickData).then(function () {
        temp.forEach((element: any) => {
          if (element.id === selected) {
            element.target = ' ';
            //  console.log('cut ==> ',element.target);
            if (targetDivContent?.innerHTML) {
              targetDivContent.innerHTML = ' ';
              console.log('cut ==> ', element.target);
            }
          }
        });
        // setTranslationData(temp);
        ret = temp;
      }, function (err) {
        console.error('Async: Could not copy text: ', err);
      });
      break;

    case 'paste':
      const text = await navigator?.clipboard?.readText();
      temp.forEach((element: any) => {
        if (element.id === selected) {
          let t = element.target;
          element.target = t + ' ' + text;
          if (targetDivContent?.innerHTML) {
            targetDivContent.innerHTML =
              // '<span contenteditable class="editorjs">' + 
              renderTags(t) + ' ' + renderTags(text)
            // + '</span>';
            console.log('paste ==> ', element.target);
          }
        }
      });
      ret = temp;
      break;

    case 'lock':

      let editorJS = targetDivContent?.querySelector('.editorjs');
      if (onRightClickData && editorJS?.contentEditable) {

        editorJS.contentEditable = false;
        temp.forEach((element: any) => {
          if (element.id === selected) {
            element.isLocked = true;
          }
        });
        ret = temp;
      }
      break;

    case 'unlock':
      let editorJS2 = targetDivContent?.querySelector('.editorjs');
      // console.log(editorJS?.contentEditable,' unlock 2',editorJS);
      if (onRightClickData && editorJS2?.contentEditable) {

        editorJS2.contentEditable = true;
        temp.forEach((element: any) => {
          if (element.id === selected) {
            element.isLocked = false;
          }
        });
        ret = temp;
      }
      break;

    case 'translated':
      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected) {
            element.state = 'translated';
          }
        });
        ret = temp;
      }
      break;

    case 'draft':
      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected) {
            element.state = 'draft';
          }
        });
        ret = temp;
      }
      break;

    case 'merge':
      temp.forEach((element: any, index: number) => {
        if (element.id === selected) {
          if (index + 1 < temp?.length) {
            let next_t = element.target + ' ' + temp[index + 1].target;
            let next_s = element.source + ' ' + temp[index + 1].source;
            element.target = next_t;
            element.source = next_s;
            temp = temp.filter((item: any) => item.id !== temp[index + 1].id);

            if (targetDivContent?.innerHTML) {
              targetDivContent.innerHTML =
                // '<span contenteditable class="editorjs"> ' + 
                renderTags(next_t)
              // + ' </span>';

            }
            console.log(temp[index].target, ' <--pp');
            ret = temp;
          }
        }
      });
      let time_go = setTimeout(() => {
        checkPropagation();
        clearTimeout(time_go);
      }, 800);
      break;
    case 'next_text_range':

      temp.forEach((element: any, index: number) => {
        if (element.id === selected) {
          if (index + 1 < temp?.length) {
            let ele: any = document.getElementById('custom-editor' + temp[index + 1]?.id);
            ele.focus();
          }

        }
      });
      break;
    default:

      break;
  }
  return ret;
}

export default MenuData;