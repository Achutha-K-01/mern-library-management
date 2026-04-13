import "./App.css";
import Navbar from "./components/Navbar";
import BookList from "./components/BooksList";
import AddBooks from "./components/AddBooks"
import { Route, Routes } from "react-router-dom";
import CategoryList from "./components/CategoryList";
import AuthorsList from "./components/AuthorsList";
import { Toaster } from "react-hot-toast";
import EditBookData from "./components/EditBookData";
import LoginPage from "./components/LoginPage";
import { useEffect, useState } from "react";
import ProtectedRoute from "./components/ProtectedRoute";
import { Navigate } from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!sessionStorage.getItem("user")
  );

  console.log(isLoggedIn)
  return (
    <>
      <Toaster containerStyle={{
        top: '60%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
      />
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<BookList />} />
          <Route path="/edit_book/:id" element={<EditBookData />} />
          <Route path="/add_book" element={<AddBooks />} />
          <Route path="/category/:category" element={<CategoryList />} />
          <Route path="/author/:author" element={<AuthorsList />} />
          {isLoggedIn ? <Route path="*" element={<Navigate to="/home" />}/> : <Route path="*" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />}/>}
        </Route>

        {/* Public routes */}
        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
      </Routes>

      {/* <Routes>
        <Route path="/" element={<LoginPage setIsLoggedIn={setIsLoggedIn}/>}></Route>
        <Route path="/home" element={<BookList />}></Route>
        <Route path="/edit_book/:id" element={<EditBookData/>}></Route>
        <Route path="/add_book" element={<AddBooks />}></Route>
        <Route path="/category/:category" element={<CategoryList />}></Route>
        <Route path="/author/:author" element={<AuthorsList />}></Route>
      </Routes> */}
    </>
  )
}

export default App;