import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let ip = searchParams.get('ip') || '';

  if (!ip) {
    const forwardedFor = request.headers.get('x-forwarded-for');
    let clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '';
    
    if (!clientIp || clientIp === '::1' || clientIp.startsWith('127.0.0.')) {
      try {
        const ipRes = await fetch('https://api64.ipify.org?format=json');
        const ipData = await ipRes.json();
        ip = ipData.ip;
      } catch (e) {
        ip = ''; // Fallback to let ip-api detect server IP
      }
    } else {
      ip = clientIp;
    }
  }

  try {
    const url = ip ? `http://ip-api.com/json/${ip}` : `http://ip-api.com/json/`;
    const res = await fetch(url);
    const data = await res.json();
    
    if (data.status === 'fail') {
      return NextResponse.json({ error: true, reason: data.message });
    }

    // Map to the format the frontend expects
    return NextResponse.json({
      ip: data.query,
      city: data.city,
      region: data.regionName,
      country_name: data.country,
      latitude: data.lat,
      longitude: data.lon,
      org: data.isp,
      asn: data.as,
      version: "IPv4"
    });
  } catch (error: any) {
    return NextResponse.json({ error: true, reason: error.message }, { status: 500 });
  }
}
