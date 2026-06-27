# Google Maps API Setup Guide

## Getting Your Google Maps API Key

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable billing (required for Maps API, but free tier available)

### Step 2: Enable Required APIs

Enable these APIs in your project:
- **Maps JavaScript API** - For displaying maps
- **Geocoding API** - For converting coordinates to addresses

1. Go to "APIs & Services" > "Library"
2. Search for "Maps JavaScript API" and enable it
3. Search for "Geocoding API" and enable it

### Step 3: Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy your API key

### Step 4: Restrict API Key (Recommended)

For security, restrict your API key:

1. Click on your API key to edit it
2. Under "Application restrictions":
   - Select "HTTP referrers (web sites)"
   - Add your domain: `http://localhost:3002/*` (for development)
   - Add production domain when deploying
3. Under "API restrictions":
   - Select "Restrict key"
   - Choose only: "Maps JavaScript API" and "Geocoding API"
4. Save changes

### Step 5: Add to Frontend .env

Create or update `.env` file in the project root:

```env
VITE_GOOGLE_MAPS_API_KEY=your-api-key-here
```

### Features Using Google Maps API

1. **SOS Emergency Button**
   - Shows interactive Google Map with emergency location
   - Voice announcement with location details
   - Red marker pointing to exact location

2. **Live Map Component**
   - Enhanced address lookup using Google Geocoding
   - More accurate location information

### Free Tier Limits

Google Maps API offers:
- $200 free credit per month
- Maps JavaScript API: Free for most use cases
- Geocoding API: First 40,000 requests/month free

### Fallback Behavior

If no API key is configured:
- System falls back to OpenStreetMap for address lookup
- Maps still work but with less accurate geocoding
- SOS button will show coordinates instead of full address

### Troubleshooting

**Map not loading:**
- Check API key is correct in .env
- Verify APIs are enabled in Google Cloud Console
- Check browser console for errors
- Ensure API key restrictions allow your domain

**Voice not working:**
- Check browser supports Web Speech API
- Grant microphone permissions if prompted
- Try in Chrome or Edge (best support)

