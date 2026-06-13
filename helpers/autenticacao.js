// Import the http module to make HTTP requests. From this point, you can use `http` methods to make HTTP requests.
import http from 'k6/http';
import { check } from 'k6';
import { baseUrl } from '../utils/variaveis.js';

const postLogin = JSON.parse(open('../fixtures/postLogin.json'))

export function obterToken(){
    
     // Make a GET request to the target URL
      const url = baseUrl() + '/login';
      
      const payload = JSON.stringify(postLogin)
          
      const params = {
        headers: {
          'Content-Type': 'application/json',
        },
      };
    
      const resposta =  http.post(url, payload, params);

      check(resposta, {
          'Validar status 200': (r) => r.status === 200,
          'Validar que o Token é String': (r) => typeof(r.json().token) == 'string'
        });

      console.log(resposta)   

      return resposta.json('token')
}