import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link href="/">Home</Link>
            <Link href="/events">Events</Link>
            <Link href="/bookings">Bookings</Link>
        </nav>
    );
}