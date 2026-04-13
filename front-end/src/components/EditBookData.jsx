import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';

function EditBookData() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [bookData, setBookData] = useState({
        title: "",
        author: "",
        language: "Kannada",
        genre: "Science",
        notes: "",
    });
    // console.log(id);

    useEffect(() => {
        axios.get(`http://localhost:3000/api/books/get_book/${id}`)
            .then(res => {
                setBookData(res.data.data);
            })
    }, []);

    function handleChange(e) {
        let { name, value } = e.target;
        setBookData({ ...bookData, [name]: value })
    }



    async function handleUpdate(id, bookData) {
        try {
            const res = await axios.put(`http://localhost:3000/api/books/${id}`, bookData);
            toast.success('Book updated successfully!');
            setTimeout(() => {
                navigate("/home")
            }, 2000)
        } catch (err) {
            console.error(err.response?.data?.message || err.message);
            toast.error('Failed to update book.');
        }
    }


    return (
        <>
            <div className="form-container">
                <h2 className="form-title">Update Book Details</h2>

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

                <button onClick={() => handleUpdate(id, bookData)} className="form-btn">Update</button>
            </div>
        </>
    )
}

export default EditBookData;