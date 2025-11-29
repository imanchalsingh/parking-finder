import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json(
      { error: "Latitude and longitude are required" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`,
      {
        headers: {
          "User-Agent": "ParkingFinder/1.0",
          "Accept-Language": "en",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch reverse geocoding data");
    }

    const data = await response.json();

    return NextResponse.json({
      display_name: data.display_name,
      address: data.address,
      lat: data.lat,
      lon: data.lon,
    });
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    return NextResponse.json(
      { error: "Failed to fetch location data" },
      { status: 500 }
    );
  }
}
