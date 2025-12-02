

// let search = document.getElementById('search');
// let click = document.getElementById('click');

//  let show_wheather = document.getElementById('show_wheather');


// click.addEventListener('click',function(){

//     if(search.value.length>0)
//     {
//      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search.value}`)
//     .then(res=>res.json())
//     .then(data=>{
//         console.log(data.results[0])
//         console.log("name  "+ data.results[0].name)
//         console.log("latitude " + data.results[0].latitude)
//         console.log("longitude " + data.results[0].longitude)

//     fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current_weather=true`)
//     .then(res=>res.json())
//     .then(result=>{
//         console.log(result)
//     }).catch(err => console.log("Error fetching weather:", err));

//     })

//     }

// })

let search = document.getElementById('search');
let click = document.getElementById('click');
let show_wheather = document.getElementById('show_wheather');

click.addEventListener('click', function() {
    if(search.value.length > 0) {
        show_wheather.innerHTML = "<p style='text-align:center;'>Loading...</p>";

        fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search.value}`)
        .then(res => res.json())
        .then(data => {
            
            if (!data.results || data.results.length === 0) {
                show_wheather.innerHTML = "<p style='color:red; text-align:center;'>City not found!</p>";
                return;
            }

            const city = data.results[0];

            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)
            .then(res => res.json())
            .then(result => {
                const weather = result.current_weather;

                show_wheather.innerHTML = `
                    <h2 style="text-align:center; margin-top:20px;">${city.name}, ${city.country}</h2>
                    <p style="text-align:center; font-size:20px;">🌡️ Temperature: ${weather.temperature}°C</p>
                    <p style="text-align:center; font-size:16px;">💨 Wind Speed: ${weather.windspeed} km/h</p>
                    <p style="text-align:center; font-size:16px;">Wind Direction Code: ${weather.winddirection}</p>
                    <div style="text-align:center; margin-top:10px;">
                        <img src="${weather.temperature > 25 
                            ? 'https://cdn-icons-png.flaticon.com/512/869/869869.png' 
                            : 'https://cdn-icons-png.flaticon.com/512/1163/1163624.png'}" 
                            alt="weather icon" width="60">
                    </div>
                `;
            })
            .catch(err => {
                console.log("Error fetching weather:", err);
                show_wheather.innerHTML = "<p style='color:red; text-align:center;'>Error fetching weather!</p>";
            });

        })
        .catch(err => {
            console.log("Error fetching city data:", err);
            show_wheather.innerHTML = "<p style='color:red; text-align:center;'>Error fetching city data!</p>";
        });
    }
});
