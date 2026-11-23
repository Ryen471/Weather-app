//  appid={b52685dc7dcbc0fda2d3c41a8b38a891}
const weatherDash=document.getElementById('weather-dash')
let latitude
let longitude


navigator.geolocation.getCurrentPosition(async position=>{
  latitude=position.coords.latitude
  longitude=position.coords.longitude
const res = await fetch(
    `/api/openweather?type=current&lat=${latitude}&lon=${longitude}`
)
const data=await res.json()
//  console.log(data)
weatherDash.innerHTML=
`<div>
<i class="fa-solid fa-location-dot"></i>
<p class='location'>${data.name},${data.sys.country}</p>
<div class='About-weather'>
<img class='weather-png' src=${`http://openweathermap.org/img/w/${data.weather[0].icon}.png`}>
<div>
<p class='weather-temp'>${Math.round(data.main.temp)}<sup>°</sup>C</p>
<p class='weather-description'>${data.weather[0].description}</p>
</div>
</div>
<div class='climate'>
<div class='hum'>
<i class="fa-solid fa-droplet icon droplets"></i>
<div>
<p class>Humidity</p>
<p class='humidity'>${data.main.humidity}%</p>
</div>
</div>
<div class='hum'>
<i class="fa-solid fa-wind icon  wind"></i>
<div>
<p>Wind Speed</p>
<p class='wind-speed'>${data.wind.speed}km/hr</p>
</div>
</div>
<div class='hum'>
<i class="fa-solid fa-temperature-high icon temp"></i>
<div class='weather-data'>
<p class='feels'>Feels Like</p>
<p class='feels-like'>${Math.round(data.main.feels_like)}<sup>°</sup>C</p>
</div>
</div>
</div>
`

hourlyForecast(latitude,longitude)
weeklyWeather(latitude,longitude)
})



async function hourlyForecast(latitude,longitude){
  
const response = await fetch(
    `/api/openweather?type=forecast&lat=${latitude}&lon=${longitude}`
)
 const data= await response.json()
//  console.log(data)
 const hourlyForecast=data.list.slice(0,8)
//  console.log(hourlyForecast)

 const htmlTemplate=hourlyForecast.map(elem=>{  
    const time=new Date(elem.dt_txt.replace(' ', 'T')+ 'Z')
    const formattedTime=time.toLocaleTimeString('en-IN',{
    timeZone:'Asia/Kolkata',
    hour:'numeric',
    minute:'2-digit',
    hour12:true
    })
    const temp= Math.round(elem.main.temp)

    return `
    <div class='weather-cards'>
      <p class='hourly-time'>${formattedTime}</p>
      <img class='hourly-image' src=http://openweathermap.org/img/w/${elem.weather[0].icon}.png>
      <p class='hourly-temp'>${temp}°C</p>
    </div>        `

  }) .join(' ')
 
document.getElementById('hourly-weather-dash').innerHTML+=htmlTemplate
 
   
}


async function weeklyWeather(latitude,longitude){
  const response=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`)
  const data=await response.json()
  console.log(data)

  const htmlTemplate=data.daily.time.map((elem,index)=>{
    const dayName=new Date(`${elem}T00:00:00`).toLocaleDateString('en-IN',{
      weekday:'short',
      month:'short',
      day:'numeric'
    })

    const temp_max=Math.round(data.daily.temperature_2m_max[index])
    const temp_min=Math.round(data.daily.temperature_2m_min[index])
    const code = data.daily.weather_code[index]
    const icon = getWeatherIcon(code)

    return `
    <div class=' weather-card'>
    <p class='dayname'>${dayName}</p>
    <i class='fa-solid ${icon} icon'></i>
    <p class=temp-maxmin>${temp_max}°/${temp_min}°</p>
    </div>
    `

  }).join('')


  document.getElementById('weekly-forecast').innerHTML=htmlTemplate

  function getWeatherIcon(code) {
    if (code === 0) return 'fa-sun'
    if ([1, 2].includes(code)) return 'fa-cloud-sun'
    if (code === 3) return 'fa-cloud'
    if ([45, 48].includes(code)) return 'fa-smog'
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'fa-cloud-rain'
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'fa-snowflake'
    if ([95, 96, 99].includes(code)) return 'fa-cloud-bolt'

    return 'fa-cloud'
}

  



  

  

}


