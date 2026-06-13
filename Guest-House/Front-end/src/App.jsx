import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import Nav from './Nav'
import Home from './components/Home'
import Rooms from './components/Room'
import Food from './components/Food'
import Booking from './components/Booking'
import Info from "./pages/room-info";
import GenerateBill from "./pages/GenerateBill"
import AdminLogin from "./pages/AdminLogin"
import AdminDashboard from "./pages/AdminDashboard"
import UserAuth from "./pages/UserAuth"


function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [authToken, setAuthToken] = useState(() => localStorage.getItem("adminToken") || "")
  const [admin, setAdmin] = useState(() => {
    const storedAdmin = localStorage.getItem("adminProfile")
    return storedAdmin ? JSON.parse(storedAdmin) : null
  })
  const [userToken, setUserToken] = useState(() => localStorage.getItem("userToken") || "")
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("userProfile")
    return storedUser ? JSON.parse(storedUser) : null
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const handleLogin = (token, adminProfile) => {
    setAuthToken(token)
    setAdmin(adminProfile)
    localStorage.setItem("adminToken", token)
    localStorage.setItem("adminProfile", JSON.stringify(adminProfile))
  }

  const handleLogout = () => {
    setAuthToken("")
    setAdmin(null)
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminProfile")
  }

  const handleUserLogin = (token, userProfile) => {
    setUserToken(token)
    setUser(userProfile)
    localStorage.setItem("userToken", token)
    localStorage.setItem("userProfile", JSON.stringify(userProfile))
  }

  const handleUserLogout = () => {
    setUserToken("")
    setUser(null)
    localStorage.removeItem("userToken")
    localStorage.removeItem("userProfile")
  }

  return (
    <Router>
      <Nav
        theme={theme}
        onToggleTheme={toggleTheme}
        isAuthenticated={Boolean(authToken)}
        onLogout={handleLogout}
        isUserAuthenticated={Boolean(userToken)}
        user={user}
        onUserLogout={handleUserLogout}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/food" element={<Food />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/info" element={<Info />} />
        <Route path="/generate-bill" element={<GenerateBill />} />
        <Route
          path="/admin/login"
          element={<AdminLogin isAuthenticated={Boolean(authToken)} onLogin={handleLogin} />}
        />
        <Route
          path="/admin"
          element={
            <AdminDashboard authToken={authToken} admin={admin} onLogout={handleLogout} />
          }
        />
        <Route
          path="/auth"
          element={<UserAuth isAuthenticated={Boolean(userToken)} onLogin={handleUserLogin} />}
        />
        <Route path="/login" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </Router>
  )
}

export default App










// import Footer from './Footer'
// import Navbar from './Nav'
// import Booking from './pages/Booking'

// function App() {
 
//   const scrollToBooking = () => {
//     const bookingSection = document.getElementById("booking");
//     bookingSection.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <div>
//       {/* Navbar */}
//       <Navbar />

//       {/* Home Section */}
//       <section id="home" className="home">
//         <div className="home-content">
//           <h1>Welcome to Saini Guest House</h1>
//           <p>Enjoy luxury, comfort, and peace — all in one place.</p>
//           <button onClick={scrollToBooking}>Book Now</button>
//         </div>
//       </section>

//       {/* Rooms Section */}
//       <section id="rooms" className="rooms">
//         <h2>Our Rooms</h2>
//         <div className="room-container">
//           <div className="room-card">
          
//             <img src="https://www.thelalit.com/wp-content/uploads/2024/09/deluxe-room-twin-kolkata.jpg" alt="room" />
//             <h3>Deluxe Room</h3>
//             <p>Spacious and cozy with modern interiors.</p>
//           </div>
//           <div className="room-card">
//             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgtlAIpCQmrlJbu4j9EVdEImjib0nlEhaLVQ&s" alt="room" />
//             <h3>Luxury Suite</h3>
//             <p>Experience premium comfort and elegance.</p>
//           </div>
//         </div>
//       </section>

//       {/* Food Section */}
//       {/* <section id="food" className="food">
//         <h2>Delicious Food</h2>
//         <p>We serve multi-cuisine dishes made with love and fresh ingredients.</p>
//         <img src="https://source.unsplash.com/800x400/?restaurant,food" alt="food" />
//       </section> */}

//             {/* 🏞️ TOP DESTINATIONS SECTION */}
//       <section id="destinations" className="destinations">
//         <h2>Top Destinations</h2>
//         <div className="destination-container">

//           <div className="destination-card">
//             <img
//               src="https://i.pinimg.com/originals/2b/85/e2/2b85e2980dd110fd1fb5a596723aa9ec.jpg"
//               alt="Beach View"
//             />
//             <h3>Goa Beach</h3>
//           </div>

//           <div className="destination-card">
//             <img
//               src="https://dotravelling.com/wp-content/uploads/2025/06/tpkg-manalitour.jpg"
//               alt="Mountain View"
//             />
//             <h3>Manali Hills</h3>
//           </div>

//           <div className="destination-card">
//             <img
//               src="https://as2.ftcdn.net/jpg/03/52/65/51/1000_F_352655156_0jvubq56C4Lx7r5INfwsN19qA5q5Erw5.jpg"
//               alt="City View"
//             />
//             <h3>Mumbai Skyline</h3>
//           </div>

//           <div className="destination-card">
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXOtoRGw7dZj5S-mFpgQj16JK1nWYmq1hRv37ZNfFZQd0xabB1mshf2JukpbBUelbFJbc&usqp=CAU"
//               alt="Lake View"
//             />
//             <h3>Nainital Lake</h3>
//           </div>

//         </div>
//       </section>

//       {/* Booking Section */}
//       <section id="booking" className="booking">
//         <Booking />
//       </section>

//       {/* Footer */}
//       <Footer />
//     </div>
//   );
// }

// export default App;
