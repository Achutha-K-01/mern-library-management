import { useState } from 'react';
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

function AddBooks() {
    const [bookData, setBookData] = useState({
        title: "",
        author: "",
        language: "Kannada",
        genre: "Science",
        notes: "",
    });

    const navigate = useNavigate();


    function handleChange(e){
        let {name, value} = e.target;
        setBookData({...bookData, [name]:value});
    }

    async function handleSubmit(e){
        e.preventDefault();
        let book = bookData;
        await axios.post("http://localhost:3000/api/books", book)
        // .then(res => res.json())
        .then(data => {
            console.log(data.message)
         toast.success("Book added successfully!");
         setTimeout(()=>{
            navigate("/home")
         }, 2000)
        })
         .catch(err => {
            console.log(err)
            toast.error("Book is not added")
         })
    }

    return (
        <>
        
            <div className="form-container">
                <h2 className="form-title">Add Book</h2>

                <div className="form-group">
                    <label>Book Title</label>
                    <input name="title" value={bookData.title} onChange={handleChange} type="text" />
                </div>

                 <div className="form-group">
                    <label>Language</label>
                    <select name="language" value={bookData.language} onChange={handleChange}>
                        <option>Kannada</option>
                        <option>Hindi</option>
                        <option>English</option>
                        <option>Tamil</option>
                        <option>Telugu</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Author</label>
                    <input name="author" value={bookData.author} type="text" onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select name="genre" value={bookData.genre} onChange={handleChange}>
                        <option>Science</option>
                        <option>Fiction</option>
                        <option>History</option>
                        <option>Novel</option>
                        <option>Mythology</option>
                        <option>Comedy</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Summary</label>
                    <textarea name="notes" value={bookData.notes} type="text" onChange={handleChange} />
                </div>

                <button onClick={handleSubmit} className="form-btn">Save</button>
            </div>

        </>
    )
}

export default AddBooks;