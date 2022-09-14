import { gql } from '@apollo/client';
//   const ADD_TODO = gql`
//   mutation AddTodo($type: String!) {
//     addTodo(type: $type) {
//       id
//       type
//     }
//   }
// `;
const SAVE_SEGMENTS = gql`mutation SaveSegments($target:String!,$tSegmentId:Int!,$sSegmentId:Int!,$tl:String!,$state:String!,$isLocked:Boolean! ){
   saveSegmentTranslation(data: {
    target:$target
    tSegmentId: $tSegmentId
    sSegmentId: $sSegmentId
    tl: $tl
    state: $state
    isLocked:$isLocked
  }){
      status
      error
  }
 
  }`;



export default SAVE_SEGMENTS;

