import { gql } from '@apollo/client';
const PROJECT_DETAIL = gql`query GetProjectDetailById($id:String!, $readonly: Int) {
    getProjectDetailById(id: $id, readonly: $readonly) {
      id
      sl {
        code
        name
      }
      tl {
        code
        name
      }
      services {
          code
          name
          isAssigned
      }
      files {
        filename
        url
        id
      }
      settings
      isMTEnabled
      engines {
          sl
          tl
          engines
      }
    }
  }`;



export default PROJECT_DETAIL;

