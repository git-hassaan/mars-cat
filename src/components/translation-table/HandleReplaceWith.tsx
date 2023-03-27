interface MyProps {
    targetValue: string,
    translationData: any,
    replaceValue: string,
    markOption: any,
    onSaveSegments: Function
}
const HandleReplaceWith = ({ targetValue, translationData, replaceValue, onSaveSegments, markOption }: MyProps) => {

    function replaceFirst(str: string, find: string, replace: string) {
        const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        return str.replace(regex, replace);
    }

    let isReplace = 0;
    let replacedRow = {};
    let replacedData: any = [];
    let searchTargetVal = targetValue;

    for (let i = 0; i < translationData.length; i++) {
        let targetDivContent: any = document?.getElementById('custom-editor' + translationData[i].id);
        let searchTargetString = translationData[i].target;
        let searchTargetHtml = targetDivContent.innerHTML;
        let caseSensitive = markOption.caseSensitive;
        let checkValue = caseSensitive ? searchTargetHtml.includes(searchTargetVal)
            : searchTargetHtml.toLowerCase().includes(searchTargetVal.toLowerCase());

        if (searchTargetVal !== "" && isReplace === 0 && checkValue) {
            if (caseSensitive === true) {
                let regex = new RegExp(searchTargetVal);
                searchTargetHtml = searchTargetHtml.replace(regex, replaceValue);
                translationData[i].target = searchTargetString.replace(regex, replaceValue);
            } else {
                searchTargetHtml = replaceFirst(searchTargetHtml, searchTargetVal, replaceValue);
                translationData[i].target = replaceFirst(searchTargetString, searchTargetVal, replaceValue);
            }
            if (targetDivContent?.innerHTML) {
                targetDivContent.innerHTML = searchTargetHtml;
            }
            replacedRow = translationData[i];
            isReplace = 1;
        }
        replacedData.push(translationData[i]);
    }
    onSaveSegments(replacedRow, isReplace)
    return replacedData;
}

export default HandleReplaceWith