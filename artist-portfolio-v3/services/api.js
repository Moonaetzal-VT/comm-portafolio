export const API_BASE_URL='/api';
export async function getJson(file){const response=await fetch(new URL(`../data/${file}`,import.meta.url));if(!response.ok)throw new Error(`Could not load ${file}`);return response.json();}
export async function apiRequest(path,options={}){const response=await fetch(`${API_BASE_URL}${path}`,{headers:{'Content-Type':'application/json',...(options.headers||{})},...options});if(!response.ok)throw new Error(`API error ${response.status}`);return response.status===204?null:response.json();}
