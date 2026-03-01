import axios from 'axios';

const url = "https://tastedive.com/api/similar";
const params = {
    q: "movie:Inception",
    type: "movie",
    k: "1069611-Annapurn-7F8F23E4",
    info: 1
};

axios.get(url, { params })
    .then(response => {
        console.log(JSON.stringify(response.data, null, 2));
    })
    .catch(error => {
        console.error("Error:", error.message);
        if (error.response) console.error("Data:", error.response.data);
    });
