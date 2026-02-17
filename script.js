function showHome() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <section>
            <h2>What is Digital Humanities in Linguistics?</h2>
            <p>
                Digital Humanities in Linguistics integrates traditional linguistic research with computational 
                methods, data science, and digital technologies. This interdisciplinary field uses tools like 
                corpus analysis software, natural language processing, and machine learning to study language 
                at unprecedented scales.
            </p>
            <p>
                Digital approaches enable linguists to analyze billions of words, track language change in 
                real-time, study endangered languages through digital archives, and develop language 
                technologies that impact millions of users worldwide.
            </p>
        </section>
        
        <section>
            <h2 class="important">Why learn Digital Humanities?</h2>
            <ul>
                <li>Digital tools give you the power to analyze massive amounts of linguistic data.</li>
                <li class="important">Learning digital methods enhances traditional linguistic research skills.</li>
                <li>Knowledge of digital humanities opens doors to careers in academia, language technology, 
                    and computational linguistics.</li>
                <li>You can contribute to language documentation, preservation, and revitalization efforts.</li>
            </ul>
        </section>
        
        <section>
            <h2>My Assignments</h2>
            <p>This portfolio contains four major assignments exploring digital transformation in linguistics:</p>
            <ol>
                <li><strong>Digital Technologies:</strong> Current and emerging technologies in linguistic research</li>
                <li><strong>APIs & GitHub:</strong> How APIs and open-source collaboration enable research</li>
                <li><strong>Critical Reflections:</strong> AI, digital security, and cross-disciplinary communication</li>
                <li><strong>Final Paper:</strong> Comprehensive synthesis of all topics (12-15 pages)</li>
            </ol>
            <p>Click the buttons above to view each assignment.</p>
        </section>
        
        <section>
            <h2>Linguistics Visualized</h2>
            <img id="doodle" src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=400&fit=crop" 
                 alt="Digital Learning and Linguistics">
        </section>
        
        <section>
            <h2>Weather Information</h2>
            <p id="weather-info">Loading Copenhagen weather...</p>
        </section>
        
        <section>
            <h2>Key References</h2>
            <ol>
                <li><a href="https://www.linguisticsociety.org/" target="_blank">Linguistic Society of America</a></li>
                <li><a href="https://aclanthology.org/" target="_blank">ACL Anthology (Computational Linguistics)</a></li>
                <li><a href="https://www.nltk.org/" target="_blank">Natural Language Toolkit (NLTK)</a></li>
                <li><a href="https://github.com/" target="_blank">GitHub - Open Source Collaboration</a></li>
            </ol>
        </section>
    `;
    
    loadWeather();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadMarkdown(filename, title) {
    const content = document.getElementById('content');
    content.innerHTML = '<section><h2>Loading...</h2><p>Please wait while the content loads.</p></section>';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    try {
        const response = await fetch(filename);
        if (!response.ok) throw new Error(`Could not load ${filename}`);
        const markdown = await response.text();
        const html = marked.parse(markdown);
        content.innerHTML = html;
    } catch (error) {
        content.innerHTML = `
            <section>
                <h2>Error Loading Content</h2>
                <p style="color: #e74c3c;">
                    Could not load ${filename}. Please make sure the file is in the same directory as index.html.
                </p>
                <p><strong>Error:</strong> ${error.message}</p>
                <button onclick="showHome()" style="background-color: #667eea; color: white; padding: 0.5rem 1rem; border: none; border-radius: 5px; cursor: pointer;">
                    Back to Home
                </button>
            </section>
        `;
    }
}

async function loadWeather() {
    const weatherElement = document.getElementById('weather-info');
    if (!weatherElement) return;
    
    try {
        const latitude = 55.7;
        const longitude = 11.5;
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode&timezone=auto`
        );
        if (!response.ok) throw new Error('Weather API unavailable');
        const data = await response.json();
        const temperature = Math.round(data.current.temperature_2m);
        const weatherCode = data.current.weathercode;
        const weatherMap = {
            0: { emoji: '☀️', desc: 'Clear' },
            1: { emoji: '🌤️', desc: 'Mainly Clear' },
            2: { emoji: '⛅', desc: 'Partly Cloudy' },
            3: { emoji: '☁️', desc: 'Overcast' },
            45: { emoji: '🌫️', desc: 'Foggy' },
            48: { emoji: '🌫️', desc: 'Foggy' },
            51: { emoji: '🌧️', desc: 'Light Drizzle' },
            53: { emoji: '🌧️', desc: 'Drizzle' },
            55: { emoji: '🌧️', desc: 'Heavy Drizzle' },
            61: { emoji: '🌧️', desc: 'Light Rain' },
            63: { emoji: '🌧️', desc: 'Rain' },
            65: { emoji: '🌧️', desc: 'Heavy Rain' },
            71: { emoji: '❄️', desc: 'Light Snow' },
            73: { emoji: '❄️', desc: 'Snow' },
            75: { emoji: '❄️', desc: 'Heavy Snow' },
            95: { emoji: '⛈️', desc: 'Thunderstorm' }
        };
        const weather = weatherMap[weatherCode] || { emoji: '🌤️', desc: 'Weather' };
        weatherElement.innerHTML = `${weather.emoji} Copenhagen: ${weather.desc}, ${temperature}°C`;
    } catch (error) {
        if (weatherElement) weatherElement.innerHTML = '🌍 Weather data unavailable';
        console.error('Weather API error:', error);
    }
}

if (typeof marked !== 'undefined') {
    marked.setOptions({ breaks: true, gfm: true });
}

document.addEventListener('DOMContentLoaded', function() {
    loadWeather();
    setInterval(loadWeather, 600000);
});

function showAbout() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <section>
            <h2>About Me</h2>
            <p>
                My name is <strong>Julia</strong>, and I am a graduate student in the Master's programme 
                in Linguistics at <strong>Aarhus University</strong> in Denmark.
            </p>
            <p>
                This website represents my first step into the digital world and an exploration of the 
                possibilities that technology offers us in advancing our knowledge across every field. 
                As a linguist, my goal is to actively contribute to the digitization of a traditionally 
                theoretical discipline — bridging the gap between classical linguistic inquiry and the 
                computational tools that are reshaping how we study language today.
            </p>
            <p>
                Through this portfolio, I have explored digital technologies in linguistics, cloud-based 
                APIs, open-source collaboration through GitHub, and the ethical dimensions of artificial 
                intelligence in research. This work reflects both my academic journey and my commitment 
                to becoming a linguist equipped for the challenges and opportunities of the digital age.
            </p>
        </section>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}