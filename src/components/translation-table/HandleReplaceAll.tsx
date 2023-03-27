interface MyProps {
    targetValue: string,
    translationData: any,
    replaceValue: string,
    onSaveSegments: Function,
    markOption: any
}
const HandleReplaceAll = ({ targetValue, translationData, replaceValue, onSaveSegments, markOption }: MyProps) => {
    function replaceAll(str: any, find: any, replace: any) {
        const flags = markOption.caseSensitive ? "g" : "gi";
        return str.replace(new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags), replace);
    }

    let replacedData: any = [];
    let replacedRows: any = [];
    let searchTargetVal = targetValue;

    for (let i = 0; i < translationData.length; i++) {
        let targetDivContent: any = document?.getElementById('custom-editor' + translationData[i].id);
        let searchTargetString = translationData[i].target;
        let searchTargetHtml = targetDivContent.innerHTML;
        let caseSensitive = markOption.caseSensitive;
        let checkValue = caseSensitive ? searchTargetHtml.includes(searchTargetVal)
            : searchTargetHtml.toLowerCase().includes(searchTargetVal.toLowerCase());

        if (searchTargetVal !== "" && checkValue) {
            searchTargetHtml = replaceAll(searchTargetHtml, searchTargetVal, replaceValue);
            translationData[i].target = replaceAll(searchTargetString, searchTargetVal, replaceValue);
            if (targetDivContent?.innerHTML) {
                targetDivContent.innerHTML = searchTargetHtml;
            }
            replacedRows.push(translationData[i]);
        }
        replacedData.push(translationData[i]);
    }
    onSaveSegments(replacedRows)
    return replacedData;
}
export default HandleReplaceAll;