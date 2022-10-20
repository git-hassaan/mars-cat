import { gql } from '@apollo/client';
//   const ADD_TODO = gql`
//   mutation AddTodo($type: String!) {
//     addTodo(type: $type) {
//       id
//       type
//     }
//   }
// `;

const SAVE_SEGMENTS = gql`mutation SaveSegments($data: [SaveSegmentTranslationRequest]){
   saveSegmentTranslation(data: $data){
      status
      error
  }
 
  }`;



export default SAVE_SEGMENTS;

