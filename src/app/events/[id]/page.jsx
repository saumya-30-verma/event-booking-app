import Image from "next/image";
const events = [
  {
    id: 1,
    title: "Music Concert 🎵",
    date: "20 May 2026",
    venue: "Delhi",
    bookings: 0,
    Price: 499,
    totalSeats: 50,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
  },

  {
    id: 2,
    title: "Tech Conference 💻",
    date: "25 June 2026",
    venue: "Mumbai",
    bookings: 0,
    Price: 399,
    totalSeats: 80,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865"

  },

  {
      id: 3,
      title: "Startup Meetup",
      date: "26 July 2026",
      venue: "Chennai",
      bookings: 0,
      Price: 799,
      totalSeats: 40,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    },

    {
      id: 4,
      title: "Food Festival",
      date: "18 August 2026",
      venue: "Bangalore",
      bookings: 0,
      Price: 500,
      totalSeats: 100,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    }
];

export default async function EventDetails({ params }) {

    const {id} = await params;

  const singleEvent = events.find(
    (event) => event.id == id
  );

  return (
    <div>

      <h1>{singleEvent.title}</h1>

      <p>Date: {singleEvent.date}</p>

      <p>Venue: {singleEvent.venue}</p>

    </div>
  );
}