import { gql } from '@apollo/client';
//   const ADD_TODO = gql`
//   mutation AddTodo($type: String!) {
//     addTodo(type: $type) {
//       id
//       type
//     }
//   }
// `;
const FILE_SEGMENTS = gql`mutation GetFileSegments($projectId:String!,$fileId:Int!,$uri:String!,$filename:String!,$srcLang:String!){

    getFileSegments(data: {
      projectId: $projectId,
      fileId:$fileId,  
      uri: $uri,
      filename: $filename,
      srcLang: $srcLang,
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
            tSegmentId
            sSegmentId
            isLocked
            __typename
          }
          tags{
            id
            tagType
          }
        }
      }
    }
   
  }`;



export default FILE_SEGMENTS;

