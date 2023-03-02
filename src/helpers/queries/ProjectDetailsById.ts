import { gql } from '@apollo/client';
const PROJECT_DETAIL = gql`query GetProjectDetailById($id:String!) {
    getProjectDetailById(id: $id){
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
    }
  }`;



export default PROJECT_DETAIL;

