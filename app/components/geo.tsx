'use client'
// Define a structured interface for the data you want to return
export interface UserCoordinates {
  latitude: number;
  longitude: number;
}

/**
 * Fetches the user's current geolocation coordinates.
 * @returns A promise resolving to UserCoordinates
 */
export function getUserLocation(): Promise<UserCoordinates> {
  return new Promise((resolve, reject) => {
    // Check if the browser supports geolocation
    if (!navigator.geolocation) {
      return reject(new Error("Geolocation is not supported by your browser."));
    }

    navigator.geolocation.getCurrentPosition(
      (position: GeolocationPosition) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error: GeolocationPositionError) => {
         switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error("User denied the request for Geolocation."));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error("Location information is unavailable."));
            break;
          case error.TIMEOUT:
            reject(new Error("The request to get user location timed out."));
            break;
          default:
            reject(new Error("An unknown error occurred while fetching location."));
            break;
         }
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  });
}
