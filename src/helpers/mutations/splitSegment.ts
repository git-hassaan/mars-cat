import { gql } from '@apollo/client';

const SPLIT_SEGMENT = gql`mutation SplitSegment($data: SplitSegmentRequest){
    splitSegment(data: $data){
      status
      error
  }
 
  }`;

export default SPLIT_SEGMENT;