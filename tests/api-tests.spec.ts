import {test,expect} from '@playwright/test'

test('APIGETREQUEST',async ({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');
    expect(response.status()).toBe(200);
    const text = await response.text();
    console.log(text);
});
test('APIPOSTREQUEST',async ({request})=>{
    const response = await request.post('https://jsonplaceholder.typicode.com/posts',{
        
  data : {"userId": 1,
  "id": 1,
  "title": "post api",
  "body": "API testing is done using playwright"
}
 } );
    expect(response.status()).toBe(201);
    const text = await response.text();
    console.log(text);
});

test('APIPUTREQUEST',async ({request})=>{
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1',{
        
  data : {"userId": 1,
  "id": 1,
  "title": "put api",
  "body": "API testing is done using playwright"
}
 } );
    expect(response.status()).toBe(200);
    const text = await response.text();
    console.log(text);
});
test.only('APIDELETEREQUEST',async ({request})=>{
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1' );
    expect(response.status()).toBe(200);
});