import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Server } from 'socket.io';
import http from 'http';
import Parser from 'rss-parser';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*", methods: ["GET", "POST"] } });
const parser = new Parser();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Hardcoded Baseline Coordinates for Metro Hubs
const METRO_COORDS: Record<string, [number, number]> = {
  "Delhi": [28.6139, 77.2090],
  "Noida": [28.5355, 77.3910],
  "Mumbai": [19.0760, 72.8777],
  "Bangalore": [12.9716, 77.5946],
  "Chennai": [13.0827, 80.2707],
  "Kolkata": [22.5726, 88.3639],
  "Pune": [18.5204, 73.8567],
  "Hyderabad": [17.3850, 78.4867],
  "Gurgaon": [28.4595, 77.0266],
};

let liveZones: any[] = [];

// Base "Green Zones" if no news is active
const generateBaselineZones = () => {
    return Object.entries(METRO_COORDS).map(([city, coords], index) => ({
        id: `base-${index}`,
        name: `${city} Central`,
        type: 'low',
        coords: coords,
        radius: 2000,
        headline: 'No major incidents reported. Normal activity.'
    }));
};

const updateLiveZones = async () => {
    try {
        console.log("Fetching live news events for India...");
        const feed = await parser.parseURL('https://news.google.com/rss/search?q=accident+OR+fire+OR+crime+OR+protest+location:India&hl=en-IN&gl=IN&ceid=IN:en');
        
        const newZones: any[] = generateBaselineZones();

        // Process recent news items into Risk Zones
        feed.items.slice(0, 15).forEach((item, index) => {
            const title = item.title?.toLowerCase() || '';
            const link = item.link || '';
            
            // Keyword threshing for severity
            let type = 'medium'; // Default to yellow warning
            if (title.includes('fire') || title.includes('killed') || title.includes('fatal') || title.includes('clash') || title.includes('riot') || title.includes('murder')) {
                type = 'high'; // Red alert
            }

            // Find matching city tag
            const matchingCity = Object.keys(METRO_COORDS).find(city => title.includes(city.toLowerCase()));
            
            if (matchingCity) {
                // Add jitter to coordinates so multiple incidents don't perfectly stack
                const baseCoords = METRO_COORDS[matchingCity];
                const offsetLat = baseCoords[0] + (Math.random() - 0.5) * 0.05;
                const offsetLng = baseCoords[1] + (Math.random() - 0.5) * 0.05;

                newZones.push({
                    id: `${Date.now()}-${index}`,
                    name: `Incident near ${matchingCity}`,
                    type: type,
                    coords: [offsetLat, offsetLng],
                    radius: type === 'high' ? 1200 : 800,
                    headline: item.title || 'Breaking Alert',
                    link: link,
                    timestamp: item.pubDate || new Date().toISOString()
                });
            }
        });

        liveZones = newZones;
        console.log(`Live Mapping Complete: ${liveZones.length} active zones tracked.`);
    } catch (e) {
        console.error("Failed to parse RSS feed - falling back to baseline.", e);
        if (liveZones.length === 0) liveZones = generateBaselineZones();
    }
}

// Initial fetch + 5-minute polling loop
updateLiveZones();
setInterval(updateLiveZones, 5 * 60 * 1000);

app.get('/api/risk-zones', (req, res) => {
  res.json(liveZones);
});

app.post('/api/sos', (req, res) => {
  const { userId, location, message } = req.body;
  console.log(`SOS Alert from User ${userId}: ${message}`);
  res.status(200).json({ status: 'success', message: 'Help is on the way!' });
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  // Real-time pushes intentionally omitted for MVP to save memory, client uses polling
  socket.on('disconnect', () => console.log('Client disconnected'));
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
