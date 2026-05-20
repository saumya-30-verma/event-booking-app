"use client";
import { useContext } from "react";
import BookingContext from "../Context/BookingContext";

export default function BookingsPage() {
    const {bookings, setBookings} = useContext(BookingContext);

    return (
        <div className="bookings container">
            <h1 className="booking title">
                Your Bookings
            </h1>

            {bookings.map((event, index)=> (
                 <div key={index}>

                 <h2>{event.title}</h2>

                 <p>Name: {event.userName}</p>

                 <p>Tickets: {event.ticketCount}</p>

                 <p>Time Slot: {event.timeSlot}</p>

                 <p>Total: ₹{event.totalPrice}</p>

                </div>
            ))}
        </div>
    );
}