import useRenderTags from "src/helpers/custom-hooks/RenderTags";
import { ISegment } from "src/interfaces";

async function MenuData(exec: string, temp: any, targetDivContent: any, onRightClickData: string, selected: string | number, flag: any, checkPropagation: Function) {
  //let targetDivContent1: any = document?.getElementById('custom-editor' + selected);
  // alert(onRightClickData)
  //  let temp= translationData;
  let ret: any = [];
  const { renderTags } = useRenderTags();
  switch (exec) {

    case 'cut':
      //   // console.log('cut ',selected); //   
      //   if (flag === 't') {
      //     navigator?.clipboard?.writeText(onRightClickData).then(function () {
      //       temp.forEach((element: ISegment) => {
      //         if (element.id === selected && element.isLocked === false) {
      //           element.target = ' ';
      //           //  console.log('cut ==> ',element.target);
      //           if (targetDivContent?.innerHTML) {
      //             targetDivContent.innerHTML = ' ';
      //             console.log('cut ==> ', element.target);
      //           }
      //         }
      //       });
      //       // setTranslationData(temp);
      //       ret = temp;
      //     }, function (err) {
      //       console.error('Async: Could not copy text: ', err);
      //     });
      //   }
      // let data: any = window.getSelection ? window.getSelection : "";
      temp.forEach((element: any) => {
        if (element.id === selected && element.isLocked === false) {
          navigator?.clipboard?.writeText(onRightClickData);
          element.target = element.target.replace(onRightClickData, "");
          // doc!.innerHTML = element.target;
          if (targetDivContent?.innerHTML) {
            targetDivContent.innerHTML = element.target.replace(onRightClickData, "");
          }
          alert('cut ==> ' + element.target);
        }
      })
      ret = temp;
      console.log("ret:::::    ", temp)
      break;

    case 'paste':
      const text = await navigator?.clipboard?.readText();
      temp.forEach((element: ISegment) => {
        if (element.id === selected && element.isLocked === false) {
          let t = element.target;
          element.target = t + ' ' + text;
          if (targetDivContent?.innerHTML) {
            let t1 = t + ' ' + text
            targetDivContent.innerHTML =
              // '<span contenteditable class="editorjs">' + 
              renderTags(t1)
            // + '</span>';
            // console.log('paste ==> ', element.target);
            if (text !== "") {
              element.state = "draft";
            }
          }
        }
      });
      ret = temp;
      break;

    case 'lock':
      if (onRightClickData) {
        temp.forEach((element: ISegment) => {

          if (element.id === selected) {

            element.isLocked = true;
            let editor: any = document.getElementById("custom-editor" + element.id);
            let name = editor?.childNodes;
            console.log(name, " nameeeeeeeeeee ", name[0]);
            if (!editor.innerHTML.includes('<div class="disableInput">') && editor.innerHTML.includes('div')) {
              let str = editor.innerHTML;
              let output = str.replace('<div>', '<div class="disableInput">');
              editor.innerHTML = output;

            } else if (!editor.innerHTML.includes('div') === true) {
              editor.innerHTML = '<div class="disableInput">' + editor.innerHTML + '</div>';
            }

          }

        });
        ret = temp;
      }
      break;

    case 'unlock':
      // console.log(editorJS?.contentEditable,' unlock 2',editorJS);
      if (onRightClickData) {
        temp.forEach((element: ISegment) => {
          if (element.id === selected) {
            element.isLocked = false;

            let editor: any = document.getElementById("custom-editor" + element.id);
            if (editor.innerHTML.includes('<div class="disableInput">')) {
              let str = editor.innerHTML;
              let output1 = str.replace('<div class="disableInput">', '');
              let output = output1.replace('</div>', '');
              editor.innerHTML = output;
            }

          }
        });
        ret = temp;
      }
      break;

    case 'translated':
      if (onRightClickData) {
        temp.forEach((element: ISegment) => {
          if (element.id === selected && element.isLocked === false) {
            element.state = 'translated';
          }
        });
        ret = temp;
      }
      break;

    case 'draft':
      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected && element.isLocked === false) {
            element.state = 'draft';
          }
        });
        ret = temp;
      }
      break;

    case 'merge':
      temp.forEach((element: ISegment, index: number) => {
        if (element.id === selected && element.isLocked === false) {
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
    case 'extendSelection':
      temp.forEach((element: any) => {
        if (element.id === selected) {
          const node = document.getElementById('custom-editor' + selected);
          if (node) {
            const selection: any = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(node);
            selection.removeAllRanges();
            selection.addRange(range);
          }
        }
      });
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
    case 'approved':

      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected && element.isLocked === false) {
            element.state = 'approved';
          }
        });
        ret = temp;
      }
      break;
    case 'rejected':
      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected && element.isLocked === false) {
            element.state = 'rejected';
          }
        });
        ret = temp;
      }
      break;

    case 'reviewed':

      if (onRightClickData) {
        temp.forEach((element: any) => {
          if (element.id === selected && element.isLocked === false) {
            element.state = 'reviewed';
          }
        });
        ret = temp;
      }
      break;

    default:

      break;
  }
  return ret;
}

export default MenuData;