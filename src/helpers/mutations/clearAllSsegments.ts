import { gql } from '@apollo/client';

const CLEAR_ALL_SEGMENTS = gql`mutation ClearAllSourceSegment($data: ClearAllSourceSegmentRequest){
    clearAllSourceSegment(data: $data){
      status
      error
  }
 
  }`;



export default CLEAR_ALL_SEGMENTS;

