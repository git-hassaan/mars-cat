import { gql } from '@apollo/client';
const PROJECT_DETAIL=(id:number | string)=>{  // 202208181660800028

   return gql `query{
        getProjectDetailById(id: "${id}" ){ 
          id
          sl {
            code
            name
          }
          tl {
            code
            name
          }
          files {
            filename
            url
          }
        }
      }`
}


export default PROJECT_DETAIL;

