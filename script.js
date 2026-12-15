document.getElementById('locateBtn').addEventListener('click', async () => {
    try {
        // Show loading state
        const locateBtn = document.getElementById('locateBtn');
        locateBtn.textContent = 'Finding Location...';
        locateBtn.disabled = true;

        // Get IP and location data
        const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const ipAddress = ipData.ip;

        // Get approximate location based on IP
        const locationResponse = await fetch(`https://ipapi.co/${ipAddress}/json/`);
        const locationData = await locationResponse.json();

        const latitude = locationData.latitude;
        const longitude = locationData.longitude;

        // Display IP
        document.getElementById('ipAddress').textContent = ipAddress;

        // Create Apple Maps URL
        const mapUrl = `https://maps.apple.com/?ll=${latitude},${longitude}&z=14`;

        // Update iframe
        const mapFrame = document.getElementById('mapFrame');
        mapFrame.src = mapUrl;

        // Show location info
        document.getElementById('locationInfo').classList.remove('hidden');

        // Reset button
        locateBtn.textContent = 'Find My Location Again';
        locateBtn.disabled = false;

    } catch (error) {
        console.error('Error:', error);
        alert('Unable to determine your location. Please try again.');
        document.getElementById('locateBtn').textContent = 'Try Again';
        document.getElementById('locateBtn').disabled = false;
    }
});
