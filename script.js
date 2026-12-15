document.getElementById('locateBtn').addEventListener('click', async () => {
    const locateBtn = document.getElementById('locateBtn');
    const locationInfo = document.getElementById('locationInfo');

    // Disable button during request
    locateBtn.disabled = true;
    locateBtn.textContent = 'Locating...';

    try {
        // Get IP address
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const ipAddress = ipData.ip;
        document.getElementById('ipAddress').textContent = ipAddress;

        // Get location data
        const locationResponse = await fetch(`https://ipapi.co/${ipAddress}/json/`);
        const locationData = await locationResponse.json();

        if (!locationData.latitude || !locationData.longitude) {
            throw new Error('Location data unavailable');
        }

        // Create Bing Maps URL (using static image API for iframe)
        const mapUrl = `https://dev.virtualearth.net/REST/v1/Imagery/Map/Road/${locationData.latitude},${locationData.longitude}/14?mapSize=500,350&key=YourBingMapsKey&pp=${locationData.latitude},${locationData.longitude};2`;

        // Update iframe
        document.getElementById('mapFrame').src = mapUrl;

        // Show location info
        locationInfo.classList.remove('hidden');

        // Update button
        locateBtn.textContent = 'Find Again';

    } catch (error) {
        console.error('Error:', error);
        alert('Could not determine your location. Please try again later.');
        locateBtn.textContent = 'Try Again';
    } finally {
        locateBtn.disabled = false;
    }
});
