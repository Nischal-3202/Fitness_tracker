// Get DOM elements
const form = document.getElementById("location-form");
const resultsDiv = document.getElementById("results");
const locationInput = document.getElementById("location-input");
const mapContainer = document.getElementById("map-container");
const hospitalList = document.getElementById("hospital-list");

// Replace with your Mapbox Access Token
const mapboxAccessToken = "pk.eyJ1Ijoic2V0aDEyMyIsImEiOiJjbTdhazB6bHkwNHQ0MnJzZG52b3FwbzRoIn0.W7VhW59JeJZSJ5RR4Q3T3A";

// Initialize Mapbox map with India as the default center
mapboxgl.accessToken = mapboxAccessToken;
const map = new mapboxgl.Map({
  container: 'map-container',
  style: 'mapbox://styles/mapbox/streets-v11', // Changed to colored streets style
  center: [78.9629, 20.5937], // Default center (India)
  zoom: 4 // Zoomed out to show most of India
});

// Add navigation controls to the map
map.addControl(new mapboxgl.NavigationControl());

// Add geolocate control to the map
const geolocateControl = new mapboxgl.GeolocateControl({
  positionOptions: {
    enableHighAccuracy: true
  },
  trackUserLocation: true
});
map.addControl(geolocateControl);

// Store markers for later reference
window.hospitalMarkers = [];

// Add markers layer source and layer
map.on('load', () => {
  map.addSource('hospitals', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: []
    }
  });

  map.addLayer({
    id: 'hospital-markers',
    type: 'circle',
    source: 'hospitals',
    paint: {
      'circle-radius': 8,
      'circle-color': '#E74C3C',
      'circle-stroke-width': 1,
      'circle-stroke-color': '#ffffff'
    }
  });
});

// When map is clicked, update the location input and place a marker
map.on('click', (e) => {
  const { lng, lat } = e.lngLat;
  locationInput.value = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  
  // Clear existing user marker
  if (window.userMarker) {
    window.userMarker.remove();
  }
  
  // Add marker at clicked location
  window.userMarker = new mapboxgl.Marker({ color: '#3498DB' })
    .setLngLat([lng, lat])
    .addTo(map);
});

// Function to reset all markers to normal size and color
function resetMarkerSizes() {
  window.hospitalMarkers.forEach(marker => {
    // Reset size
    marker.getElement().style.transform = marker.getElement().style.transform.replace(/scale\([^)]*\)/, 'scale(1)');
    
    // Reset color - Create a new marker with the original red color
    const lngLat = marker.getLngLat();
    const popup = marker.getPopup();
    
    // Remove the old marker
    marker.remove();
    
    // Create and add a new marker with the original color
    const newMarker = new mapboxgl.Marker({ color: '#E74C3C' })
      .setLngLat(lngLat)
      .setPopup(popup)
      .addTo(map);
    
    // Replace the old marker reference with the new one
    const index = window.hospitalMarkers.indexOf(marker);
    if (index !== -1) {
      window.hospitalMarkers[index] = newMarker;
    }
  });
}

// Function to highlight a specific marker
function highlightMarker(index) {
  // First reset all markers
  resetMarkerSizes();
  
  // Then highlight the selected one
  const marker = window.hospitalMarkers[index];
  if (marker) {
    // Get the current LngLat and popup
    const lngLat = marker.getLngLat();
    const popup = marker.getPopup();
    
    // Remove the current marker
    marker.remove();
    
    // Create a new marker with green color
    const newMarker = new mapboxgl.Marker({ 
      color: '#2ECC71', // Green color
      scale: 1.5 // Make it 1.5 times larger
    })
      .setLngLat(lngLat)
      .setPopup(popup)
      .addTo(map);
    
    // Ensure the highlighted marker is on top
    newMarker.getElement().style.zIndex = 999;
    
    // Update reference in the array
    window.hospitalMarkers[index] = newMarker;
    
    // Open the popup
    newMarker.togglePopup();
  }
}

// Handle form submission
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const location = locationInput.value.trim();

  if (!location) return;

  // Show loading message
  hospitalList.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Searching for hospitals near "${location}"...</p>
    </div>
  `;

  try {
    let lat, lng;
    
    // Check if the input is coordinates (lat, lng)
    const coordsMatch = location.match(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/);
    
    if (coordsMatch) {
      // User entered coordinates directly
      lat = parseFloat(coordsMatch[1]);
      lng = parseFloat(coordsMatch[3]);
    } else {
      // Geocode the location to get latitude and longitude
      const geocodeUrl = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(location)}.json?access_token=${mapboxAccessToken}`;
      const geoRes = await fetch(geocodeUrl);
      const geoData = await geoRes.json();

      if (!geoData.features || !geoData.features.length) {
        hospitalList.innerHTML = `
          <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            <p>Location not found. Please try again with a different location.</p>
          </div>
        `;
        return;
      }

      [lng, lat] = geoData.features[0].center;
      
      // Update the location input with the geocoded place name
      locationInput.value = geoData.features[0].place_name;
    }

    // Update map center and add marker for user location
    map.flyTo({
      center: [lng, lat],
      zoom: 12
    });
    
    // Clear existing user marker
    if (window.userMarker) {
      window.userMarker.remove();
    }
    
    // Add marker for user location
    window.userMarker = new mapboxgl.Marker({ color: '#3498DB' })
      .setLngLat([lng, lat])
      .addTo(map);

    // Use Overpass API to find only hospitals and clinics
    // Search radius fixed at 5 km
    const overpassUrl = `https://overpass-api.de/api/interpreter`;
    const radius = 5; // 5 km search radius (fixed)
    
    const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:${radius * 1000},${lat},${lng});
        node["amenity"="clinic"](around:${radius * 1000},${lat},${lng});
        way["amenity"="hospital"](around:${radius * 1000},${lat},${lng});
        way["amenity"="clinic"](around:${radius * 1000},${lat},${lng});
      );
      out center;
    `;
    
    const response = await fetch(overpassUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `data=${encodeURIComponent(query)}`
    });

    const data = await response.json();
    
    if (!data.elements || data.elements.length === 0) {
      hospitalList.innerHTML = `
        <div class="no-results">
          <i class="fas fa-search"></i>
          <p>No hospitals or clinics found within 5km of "${location}".</p>
          <p class="sub-message">Try another location or increase the search area.</p>
        </div>
      `;
      return;
    }

    // Process and sort the results by distance
    const processedFacilities = data.elements.map((facility) => {
      // Get coordinates based on element type
      let facilityLat, facilityLng;
      
      if (facility.type === "node") {
        facilityLat = facility.lat;
        facilityLng = facility.lon;
      } else {
        // For ways and relations, use the center point
        facilityLat = facility.center.lat;
        facilityLng = facility.center.lon;
      }
      
      const name = facility.tags.name || "Unnamed Healthcare Facility";
      const type = facility.tags.amenity || "Healthcare Facility";
      
      // Calculate the distance from the search location
      const distance = calculateDistance(lat, lng, facilityLat, facilityLng);

      return {
        name,
        type,
        lat: facilityLat,
        lng: facilityLng,
        distance,
        tags: facility.tags
      };
    });

    // Sort facilities by distance (closest first)
    processedFacilities.sort((a, b) => a.distance - b.distance);
    
    // Limit to maximum 50 entries
    const limitedFacilities = processedFacilities.slice(0, 50);

    // Add facilities to the map
    const geojsonFeatures = limitedFacilities.map((facility, index) => {
      return {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [facility.lng, facility.lat]
        },
        properties: {
          id: index,
          name: facility.name,
          type: facility.type === "hospital" ? "Hospital" : "Clinic",
          distance: facility.distance,
          phone: facility.tags.phone || 'N/A',
          website: facility.tags.website || 'N/A',
          emergency: facility.tags.emergency || 'Unknown'
        }
      };
    });

    // Update the GeoJSON data
    map.getSource('hospitals').setData({
      type: 'FeatureCollection',
      features: geojsonFeatures
    });

    // Fit map to include all markers
    const bounds = new mapboxgl.LngLatBounds();
    bounds.extend([lng, lat]); // Include user location
    
    limitedFacilities.forEach(facility => {
      bounds.extend([facility.lng, facility.lat]);
    });
    
    map.fitBounds(bounds, {
      padding: 50
    });

    // Clear existing hospital markers
    window.hospitalMarkers.forEach(marker => marker.remove());
    window.hospitalMarkers = [];

    // Add popups to hospitals
    geojsonFeatures.forEach((feature, index) => {
      const coordinates = feature.geometry.coordinates.slice();
      const properties = feature.properties;
      
      // Determine if emergency service is available
      let emergencyStatus = "";
      if (properties.emergency === "yes") {
        emergencyStatus = `<p><i class="fas fa-ambulance"></i> 24/7 Emergency Services</p>`;
      } else if (properties.emergency === "no") {
        emergencyStatus = `<p><i class="fas fa-times-circle"></i> No Emergency Services</p>`;
      }
      
      // Create popup
      const popup = new mapboxgl.Popup({ offset: 25 })
        .setLngLat(coordinates)
        .setHTML(`
          <h3>${properties.name}</h3>
          <p><i class="fas fa-hospital"></i> ${properties.type}</p>
          <p><i class="fas fa-route"></i> ${properties.distance.toFixed(2)} km away</p>
          <p><i class="fas fa-phone"></i> ${properties.phone}</p>
          ${emergencyStatus}
          ${properties.website !== 'N/A' ? `<p><i class="fas fa-globe"></i> <a href="${properties.website}" target="_blank">Website</a></p>` : ''}
        `);
      
      // Add marker with popup
      const marker = new mapboxgl.Marker({ color: '#E74C3C' })
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);
      
      // Store reference to marker
      window.hospitalMarkers.push(marker);
    });

    // Display the results in the list
    hospitalList.innerHTML = `<h2><i class="fas fa-hospital-alt"></i> Found the following Healthcare Facilities </h2>`;
    
    limitedFacilities.forEach((facility, index) => {
        // Determine facility type icon and display text
        let typeIcon, typeDisplay;
        if (facility.type === "hospital") {
          typeIcon = "hospital";
          typeDisplay = "Hospital";
        } else {
          typeIcon = "clinic-medical";  // Using clinic-medical instead of just clinic for better icon
          typeDisplay = "Clinic";
        }
        
        // Determine if emergency service is available
        let emergencyStatus = "";
        if (facility.tags.emergency === "yes") {
          emergencyStatus = `<p><i class="fas fa-ambulance"></i> <span>Emergency: Available 24/7</span></p>`;
        } else if (facility.tags.emergency === "no") {
          emergencyStatus = `<p><i class="fas fa-times-circle"></i> <span>Emergency: Not available</span></p>`;
        }
        
        const facilityElement = document.createElement('div');
        facilityElement.className = 'hospital';
        facilityElement.innerHTML = `
          <h3>${facility.name}</h3>
          <p><i class="fas fa-${typeIcon}"></i> <span>${typeDisplay}</span></p>
          <p><i class="fas fa-route"></i> <span>${facility.distance.toFixed(2)} km away</span></p>
          <p><i class="fas fa-phone"></i> <span>${facility.tags.phone || 'Not available'}</span></p>
          ${emergencyStatus}
          ${facility.tags.website ? `<p><i class="fas fa-globe"></i> <span><a href="${facility.tags.website}" target="_blank">Visit website</a></span></p>` : ''}
          <div class="hospital-actions">
            <button class="zoom-to-facility" data-index="${index}"><i class="fas fa-map-marker-alt"></i> Show on Map</button>
            <button class="open-google-maps" data-lat="${facility.lat}" data-lng="${facility.lng}"><i class="fab fa-google"></i> Open in Google Maps</button>
          </div>
        `;
        
        hospitalList.appendChild(facilityElement);
    });
      
    // Add event listeners for Google Maps buttons
    document.querySelectorAll('.open-google-maps').forEach(button => {
        button.addEventListener('click', (e) => {
          e.preventDefault();
          const lat = button.getAttribute('data-lat');
          const lng = button.getAttribute('data-lng');
          window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
        });
    });

    // Add event listeners to "Show on Map" buttons
    document.querySelectorAll('.zoom-to-facility').forEach(button => {
      button.addEventListener('click', () => {
        const index = parseInt(button.getAttribute('data-index'));
        const facility = limitedFacilities[index];
        
        // Fly to the facility
        map.flyTo({
          center: [facility.lng, facility.lat],
          zoom: 15
        });
        
        // Highlight the marker
        highlightMarker(index);
        
        // On mobile, scroll to the map
        if (window.innerWidth < 768) {
          mapContainer.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

  } catch (error) {
    console.error(error);
    hospitalList.innerHTML = `
      <div class="error-message">
        <i class="fas fa-exclamation-triangle"></i>
        <p>Error fetching hospital data: ${error.message}. Please try again.</p>
      </div>
    `;
  }
});

// Add this to the CSS file
const style = document.createElement('style');
style.innerHTML = `
  .loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 30px;
    text-align: center;
  }
  
  .spinner {
    border: 4px solid rgba(33, 150, 243, 0.3);
    border-radius: 50%;
    border-top: 4px solid #2196f3;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
    margin-bottom: 15px;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .error-message, .no-results {
    text-align: center;
    padding: 30px;
    color: #bdbdbd;
  }
  
  .error-message i, .no-results i {
    font-size: 36px;
    margin-bottom: 15px;
    color: #f44336;
  }
  
  .no-results i {
    color: #ffc107;
  }
  
  .sub-message {
    font-size: 14px;
    color: #757575;
    margin-top: 10px;
  }
`;
document.head.appendChild(style);

// Helper function to calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * 
    Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;  // Distance in km
  return distance;
}