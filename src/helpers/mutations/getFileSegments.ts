import { gql } from '@apollo/client';
const FILE_SEGMENTS=(projectId:number | string,id:number | string, filename:string,uri:string)=>{  // 202208181660800028

   return gql `mutation{
    getFileSegments(data: {
      id:"${id}",  
      projectId: "${projectId}",
      uri: "${uri}",
      filename: "${filename}",
      srcLang: "en-US",
      filter: "",
        options: []
    }){
      uri
      sl
      tl
      filter
      files {
        name
        units{
          tuId
          segments{
            id
            source
            target
            state
            words
          }
          tags{
            id
            tagType
            tagType
          }
        }
      }
    }
  }`
}


export default FILE_SEGMENTS;

