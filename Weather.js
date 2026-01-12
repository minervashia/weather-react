import React from "react";
import axios from "axios";

export default function Weather(props) {
     function handleResponse(response) {
       alert(
         `The weather in ${response.data.name} is ${response.data.main.temp}℃`
       );
     }

 
    let apiKey = "f11f933c20efd3709889a2b1a4018580";
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=${apiKey}&units=metric;`

    axios.get(apiUrl).then(handleResponse);
  
  

  return <h2>Hello from Weather</h2>;
}


