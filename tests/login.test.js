// Import the http module to make HTTP requests. From this point, you can use `http` methods to make HTTP requests.
import http from 'k6/http';
// Import the sleep function to introduce delays. From this point, you can use the `sleep` function to introduce delays in your test script.
import { sleep } from 'k6';
import { check } from 'k6';
import { baseUrl } from '../utils/variaveis.js';

const postLogin = JSON.parse(open('../fixtures/postLogin.json'))

export const options = {
  // Define the number of iterations for the test
  //iterations: 20,
  //duration:'60s',
  //vus:50,
  stages:[
    {"duration":'10s',"target":10},
    {"duration":'20s',"target":10},
    {"duration":'10s',"target":30},
    {"duration":'20s',"target":30},
    {"duration":'20s',"target":0}
  ],
  thresholds:{
    http_req_duration: ['p(90)<3', 'max<3'],
    http_req_failed: ['rate<0.01']
  } 
};


// The default exported function is gonna be picked up by k6 as the entry point for the test script. It will be executed repeatedly in "iterations" for the whole duration of the test.
export default function () {
  // Make a GET request to the target URL
  const url = baseUrl() + '/login';
  
  const payload = JSON.stringify(postLogin)
  // ({
  //   username: 'julio.lima',
  //   senha: '123456',
  // });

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

  

  // Sleep for 1 second to simulate real-world usage
  sleep(0.5);
}