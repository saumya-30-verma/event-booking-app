"use client";

import Link from "next/link";
import Image from "next/image";
import toast, {Toaster} from "react-hot-toast";

import { useContext, useState, useEffect } from "react";
import BookingContext from "../Context/BookingContext";

export default function EventsPage() {

  const {bookings, setBookings} = useContext(BookingContext);

  const events = [
    {
      id: 1,
      title: "Music Concert",
      Date: "20 May 2026",
      Venue: "Delhi",
      Bookings: 0,
      Price: 499,
      totalSeats: 50,
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
    },

    {
      id: 2,
      title: "Tech Conference",
      Date: "25 June 2026",
      Venue: "Mumbai",
      Bookings: 0,
      Price: 399,
      totalSeats: 80,
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865"
    },

    {
      id: 3,
      title: "Startup Meetup",
      Date: "26 July 2026",
      Venue: "Chennai",
      Bookings: 0,
      Price: 799,
      totalSeats: 40,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    },

    {
      id: 4,
      title: "Food Festival",
      Date: "18 August 2026",
      Venue: "Bangalore",
      Bookings: 0,
      Price: 500,
      totalSeats: 100,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    }
  ];

  const [eventsData, setEventsData] = useState(events);
  useEffect(() => {
  const saved = localStorage.getItem("events");
  if (saved) {
    setEventsData(JSON.parse(saved));
  }
}, []);
  const [search, setSearch] = useState("");
  const [userName, setUserName] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [ticketCount, setTicketCount] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);

  function handleBooking(id) {

  const updatedEvents = eventsData.map((event) => {

    if (event.id === id) {
      return {
        ...event,
        Bookings: event.Bookings + ticketCount
      };
    }

    return event;
  });
   
   console.log(updatedEvents);
  setEventsData(updatedEvents);

  toast.success("Booking successful");

  const updatedBookedEvent = updatedEvents.find(
    (event) => event.id === id
  );

  const bookingDetails = {
  ...updatedBookedEvent,
  userName,
  ticketCount,
  timeSlot,
  totalPrice:
    updatedBookedEvent.Price * ticketCount,
};
  setBookings((prev) => {
  return [...prev, bookingDetails];
});
  };  

const filteredEvents = eventsData.filter((event) => 
          event.title.toLowerCase().includes(search.toLowerCase())
        );

        useEffect(() => {
          localStorage.setItem("events", JSON.stringify(eventsData))
        }, [eventsData])
        

  return (
    <div className="events-page">

      <Toaster/>

      <h1 className="events-title">
        All Events
      </h1>

      <input className="input-box"
         type="text"
         value={search}
         onChange={(e)=> setSearch(e.target.value)}
         placeholder="Search Events"
      />
      
       <div className="events-container">

        {filteredEvents.length === 0 && (
          <h2>No events found</h2>
        )}

        {filteredEvents.map((event) => (
           <div className="event-card" key={event.id}>

            <Image
             src={event.image}
             width={300}
             height={200}
             alt={event.title}
             />

            <h2>{event.title}</h2>

            <p>Date: {event.Date}</p>

            <p>Venue: {event.Venue}</p>

            <h3>Bookings: {event.Bookings}</h3>

            <p>
              Seats Left: {event.totalSeats - event.Bookings} 
            </p>

            <button onClick={() => {
              console.log("clicked");
              setSelectedEvent(event);
              setShowForm(true);
            }}
              disabled= {event.Bookings >= event.totalSeats}
            >

              {event.Bookings >= event.totalSeats ? "sold out" : "Book Now"}
              
            </button>

            <Link href={`/events/${event.id}`}>
              View Details
            </Link>

          </div>

        ))}

      </div>

      {showForm && selectedEvent && (

  <div className="modal-overlay">

    <div className="modal-box">

      <h2>{selectedEvent.title}</h2>

    <p>Venue: {selectedEvent.Venue}</p>

    <p>Price: {selectedEvent.Price}</p>

    <h3>Total Price: {selectedEvent.Price * ticketCount}</h3>

    <input className="input-box" 
        type="text"
        value={userName}
        onChange={(e)=> setUserName(e.target.value)}
        placeholder="Your name"
    />

    <select className="select-box">
        <option>Choose Time Slot</option>
        <option>10am - 1pm</option>
        <option>2pm - 5pm</option>
        <option>6pm - 9pm</option>

    </select>

    <input className="input-box" 
    type="number"
    value={ticketCount}
    onChange={(e)=>setTicketCount(Number(e.target.value))}
    placeholder="Enter no. of tickets"
    />

    <button className="pop-btn"
      onClick={() => {
        alert("book now working")
        handleBooking(selectedEvent.id);
        setShowForm(false);
      }}
    >
      Confirm Booking
    </button>

    <button className="pop-btn"
    onClick={() => setShowForm(false)}>
      Cancel
    </button>
      </div>
    
  </div>
)}

    </div>
  );
}
        
