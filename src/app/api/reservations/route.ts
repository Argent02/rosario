import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

interface ReservationData {
  name: string;
  email: string;
  date: string;
  time?: string;
  guests?: string;
  requests?: string;
}

function validate(data: ReservationData): string | null {
  if (!data.name?.trim()) return "Name is required";
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return "Valid email is required";
  if (!data.date) return "Date is required";

  const reservationDate = new Date(data.date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (reservationDate < today) return "Date must be in the future";

  if (!data.time?.trim()) return "Preferred time is required";
  if (!data.guests?.trim()) return "Number of guests is required";

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body: ReservationData = await request.json();

    const error = validate(body);
    if (error) {
      return NextResponse.json({ success: false, error }, { status: 400 });
    }

    const reservation = {
      id: crypto.randomUUID(),
      ...body,
      createdAt: new Date().toISOString(),
    };

    // Store reservations as JSON files (swap this for a real DB in production)
    const dataDir = join(process.cwd(), "data", "reservations");
    await mkdir(dataDir, { recursive: true });
    await writeFile(
      join(dataDir, `${reservation.id}.json`),
      JSON.stringify(reservation, null, 2)
    );

    console.log("New reservation:", reservation);

    return NextResponse.json({
      success: true,
      message: "Reservation request received! We'll confirm shortly.",
      id: reservation.id,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
