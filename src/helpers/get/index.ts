
import axios from 'axios';

export async function getRequest( requested_path : any) {

  // console.log('path --> ',requested_path);

   var config:any = {
    method: 'get',
    url:requested_path, 
    headers: {

    }
   };

   let resp = await axios(config);

   return resp;
     
}