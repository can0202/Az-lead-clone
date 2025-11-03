import { Loader } from '@googlemaps/js-api-loader';
type LatLngLiteral = google.maps.LatLngLiteral;
type MapMouseEvent = google.maps.MapMouseEvent;
export class MapClass {
  private initialLocation: google.maps.LatLngLiteral;
  private mapElementId: string;
  private apiKey: string;
  private map: google.maps.Map | null = null;
  private marker: google.maps.Marker | null = null;
  private onMarkerPlaced?: ((location: LatLngLiteral) => void) | null = null;

  constructor(
    initialLocation: google.maps.LatLngLiteral,
    mapElementId: string,
    onMarkerPlaced?: (location: LatLngLiteral) => void,
  ) {
    this.initialLocation = initialLocation;
    this.mapElementId = mapElementId;
    this.onMarkerPlaced = onMarkerPlaced || null;
    this.apiKey = 'AIzaSyBqWiJt0vXCpPOCU5kMSCWv0KUqrc-f0G0';
    this.loadMap();
  }

  private loadMap(): void {
    // Load the Google Maps script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${this.apiKey}&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    // Set the global callback function to initialize the map
    (window as any).initMap = this.initMap.bind(this);
  }

  private initMap(): void {
    // Create a map centered at the initial location
    this.map = new google.maps.Map(
      document.getElementById(this.mapElementId) as HTMLElement,
      {
        zoom: 16,
        center: this.initialLocation,
      },
    );

    // Add an initial marker at the given coordinates
    this.marker = new google.maps.Marker({
      position: this.initialLocation,
      map: this.map,
    });

    // Add a click event listener to the map
    this.map.addListener('click', (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        this.placeMarker(event.latLng);
      }
    });
  }

  private placeMarker(location: google.maps.LatLng): void {
    // If a marker already exists, remove it
    if (this.marker) {
      this.marker.setMap(null);
    }

    // Create a new marker at the clicked location
    this.marker = new google.maps.Marker({
      position: location,
      map: this.map!,
    });

    // Call the onMarkerPlaced callback if it exists
    if (this.onMarkerPlaced) {
      this.onMarkerPlaced(location.toJSON());
    }
  }

  public getLocation(): google.maps.LatLngLiteral {
    return this.initialLocation;
  }

  public setMarket = ({ lat, lng }) => {
    const location = new google.maps.LatLng(lat, lng);
    this.placeMarker(location);
    this.map.panTo(location);
  };
}
