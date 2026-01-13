// 30 days of Js - day 20,exercise 1

// Q1
const countriesAPI = 'https://restcountries.com/v2/all'
fetch(countriesAPI). then((response) => {
  response.json().then((data)=>{
    console.log(data)
  });
});