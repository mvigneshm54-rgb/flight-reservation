// Sample flight data
const flights = [
    {
        id: 1,
        from: "Delhi",
        to: "Mumbai",
        date: "2025-01-15",
        depart: "08:00 AM",
        arrive: "10:30 AM",
        airline: "Air India",
        price: 5500
    },
    {
        id: 2,
        from: "Delhi",
        to: "Dubai",
        date: "2025-01-16",
        depart: "12:00 PM",
        arrive: "03:30 PM",
        airline: "Emirates",
        price: 18500
    },
    {
        id: 3,
        from: "Mumbai",
        to: "Chennai",
        date: "2025-01-16",
        depart: "07:00 AM",
        arrive: "09:30 AM",
        airline: "IndiGo",
        price: 3500
    }
];

// Save flights
localStorage.setItem("flights", JSON.stringify(flights));

// Get flights
function getFlights() {
    return JSON.parse(localStorage.getItem("flights"));
}

// Save booking
function saveBooking(data) {
    let list = JSON.parse(localStorage.getItem("bookings")) || [];
    list.push(data);
    localStorage.setItem("bookings", JSON.stringify(list));
}

// Get bookings
function getBookings() {
    return JSON.parse(localStorage.getItem("bookings")) || [];
}
