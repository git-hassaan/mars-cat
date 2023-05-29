import { gql } from '@apollo/client';

const VERIFY_USER_SETTINGS = gql`mutation verifyUserSettings($data: [VerifyUserSettings]){
    verifyUserSettings(data: $data){
      status
      error
  }
 
  }`;



export default VERIFY_USER_SETTINGS;

