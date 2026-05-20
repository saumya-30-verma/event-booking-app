"use client";

import { useState } from "react";
import BookingContext from "./Context/BookingContext";

export default function Providers({children}) {

  const [bookings, setBookings] = useState([]);

  function addBooking(event) {

    setBookings((prev) => [...prev, event]);

  }


  return (
        <BookingContext.Provider value={{bookings, setBookings, addBooking}}>

        {children}

        </BookingContext.Provider>

  );
}