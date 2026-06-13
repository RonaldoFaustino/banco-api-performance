import http from "k6/http";
import { sleep, check } from "k6";
import { obterToken } from "../helpers/autenticacao.js";
import { baseUrl } from '../utils/variaveis.js';


export const options = {
  iterations: 100,
};

export default function () {
  const token = obterToken();

  const url = baseUrl() + '/transferencias';

  const payload = JSON.stringify({
    contaOrigem: 1,
    contaDestino: 2,
    valor: 150
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
  };

  const resposta =  http.post(url, payload, params);

  console.log('Status:', resposta.status);
  console.log('Body:', resposta.body);

  
  check(resposta, { "status is 201": (res) => res.status === 201, 
                    "Transferência realizada com sucesso.": (res) => res.json('message') == "Transferência realizada com sucesso."});
  sleep(0.5);
}
