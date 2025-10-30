import axios from 'axios';

// Server Component - async để fetch data
export default async function WeatherPage() {
    let weatherData = null;
    let error = null;

    try {
        const response = await axios.get(
            'https://api.openweathermap.org/data/2.5/weather?q=Hanoi&appid=1fbb12d81d28cd43ec6842cf3aaf77d2&units=metric'
        );
        weatherData = response.data;
    } catch (err) {
        error = "Failed to fetch weather data.";
        console.error('Error fetching weather data:', err);
    }

    return (
        <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h1>Thời tiết Hà Nội, Việt Nam</h1>

            {error ? (
                <div style={{ color: 'red', padding: '20px', border: '1px solid red', borderRadius: '5px' }}>
                    {error}
                </div>
            ) : weatherData ? (
                <div>
                    {/* Thông tin tổng quan */}
                    <div style={{
                        backgroundColor: '#f8f9fa',
                        padding: '20px',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        textAlign: 'center'
                    }}>
                        <h2 style={{ margin: '0 0 10px 0' }}>
                            {weatherData.name}, {weatherData.sys.country}
                        </h2>
                        <p style={{ margin: '0', fontSize: '1.1em' }}>
                            {new Date().toLocaleDateString('vi-VN', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </p>
                    </div>

                    {/* Bảng thông tin thời tiết */}
                    <table style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        marginTop: '20px',
                        backgroundColor: 'white',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        borderRadius: '8px',
                        overflow: 'hidden'
                    }}>
                        <thead>
                            <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
                                <th style={{ padding: '15px', border: 'none', textAlign: 'left' }}>Thông tin</th>
                                <th style={{ padding: '15px', border: 'none', textAlign: 'left' }}>Giá trị</th>
                                <th style={{ padding: '15px', border: 'none', textAlign: 'center' }}>Biểu tượng/Mô tả</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style={{ backgroundColor: "#ffffff" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🌡️ Nhiệt độ hiện tại
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontSize: '1.2em', color: '#007bff' }}>
                                    {Math.round(weatherData.main.temp)}°C
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    Cảm giác như {Math.round(weatherData.main.feels_like)}°C
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#f8f8f8" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🌤️ Thời tiết
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textTransform: 'capitalize' }}>
                                    {weatherData.weather[0].description}
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    <img
                                        src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                                        alt={weatherData.weather[0].description}
                                        style={{ width: '50px', height: '50px' }}
                                    />
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#ffffff" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    📊 Min/Max
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    Min: {Math.round(weatherData.main.temp_min)}°C | Max: {Math.round(weatherData.main.temp_max)}°C
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {weatherData.main.temp_min < 20 ? '🥶 Lạnh' :
                                        weatherData.main.temp_max > 30 ? '🔥 Nóng' : '😊 Dễ chịu'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#f8f8f8" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    💧 Độ ẩm
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {weatherData.main.humidity}%
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {weatherData.main.humidity > 80 ? '💦 Ẩm ướt' :
                                        weatherData.main.humidity > 60 ? '💧 Ẩm' : '🌵 Khô'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#ffffff" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🌬️ Gió
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {weatherData.wind?.speed || 0} m/s - Hướng: {weatherData.wind?.deg || 0}°
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {(weatherData.wind?.speed || 0) > 10 ? '💨 Gió mạnh' :
                                        (weatherData.wind?.speed || 0) > 5 ? '🍃 Gió nhẹ' : '🌱 Gió yếu'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#f8f8f8" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🔽 Áp suất khí quyển
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {weatherData.main.pressure} hPa
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {weatherData.main.pressure > 1020 ? '⬆️ Cao' :
                                        weatherData.main.pressure > 1000 ? '➡️ Bình thường' : '⬇️ Thấp'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#ffffff" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    👁️ Tầm nhìn
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {(weatherData.visibility / 1000).toFixed(1)} km
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {weatherData.visibility > 8000 ? '👀 Rất tốt' :
                                        weatherData.visibility > 5000 ? '😐 Tốt' : '😷 Kém'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#f8f8f8" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    ☁️ Mây che
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {weatherData.clouds.all}%
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    {weatherData.clouds.all > 80 ? '☁️ Nhiều mây' :
                                        weatherData.clouds.all > 50 ? '⛅ Ít mây' : '☀️ Quang đãng'}
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#ffffff" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🌅 Mặt trời mọc
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString('vi-VN')}
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    🌅 Bình minh
                                </td>
                            </tr>

                            <tr style={{ backgroundColor: "#f8f8f8" }}>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', fontWeight: 'bold' }}>
                                    🌇 Mặt trời lặn
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6' }}>
                                    {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString('vi-VN')}
                                </td>
                                <td style={{ padding: '15px', border: '1px solid #dee2e6', textAlign: 'center' }}>
                                    🌇 Hoàng hôn
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '50px' }}>
                    <div>Đang tải dữ liệu thời tiết...</div>
                </div>
            )}
        </div>
    );
}