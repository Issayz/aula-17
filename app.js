// app.js
const API_KEY = "e27198bd2a6e79a81d92657d0a90a791";

// Função principal chamada ao clicar no botão
function getWeather() {
    const cityInput = document.getElementById('city').value.trim();
    const method = document.getElementById('method').value;

    if (!cityInput) {
        displayError('Por favor, insira o nome de uma cidade');
        return;
    }

    const city = encodeURIComponent(cityInput); // codifica acentos/espaços

    if (method === 'fetch') {
        fetchWeather(city);
    } else if (method === 'axios') {
        axiosWeather(city);
    }
}

// 3.1 Função usando Fetch
async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Cidade não encontrada ou erro na API');
        }
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        displayError(error.message);
    }
}

// 3.2 Função usando Axios
async function axiosWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`;

    try {
        const response = await axios.get(url);
        displayWeather(response.data);
    } catch (error) {
        if (error.response) {
            displayError('Erro: ' + (error.response.data.message || 'Cidade não encontrada ou erro na API'));
        } else {
            displayError(error.message);
        }
    }
}

// 4.1 Função para exibir os dados do clima
function displayWeather(data) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h2>Clima em ${data.name}, ${data.sys.country}</h2>
        <p>Temperatura: ${data.main.temp}°C</p>
        <p>Sensação térmica: ${data.main.feels_like}°C</p>
        <p>Descrição: ${data.weather[0].description}</p>
        <p>Umidade: ${data.main.humidity}%</p>
        <p>Pressão: ${data.main.pressure} hPa</p>
        <p>Vento: ${data.wind.speed} m/s</p>
    `;
    document.getElementById('error').innerHTML = '';  // limpa erros
}

// 4.2 Função para exibir erros
function displayError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.innerHTML = `<p style="color: red;">Erro: ${message}</p>`;
    document.getElementById('result').innerHTML = ''; // limpa resultados
}
