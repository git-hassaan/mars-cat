import { gql } from '@apollo/client';

const LOCK_OR_UNLOCK = gql`mutation lockOrUnlock($data: lockOrUnlockRequest){
    lockOrUnlock(data: $data){
      status
      error
  }
 
  }`;


export default LOCK_OR_UNLOCK;