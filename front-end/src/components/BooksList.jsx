import { useEffect, useState } from 'react'
import axios from "axios"
import { TbEdit } from "react-icons/tb";
import { MdDeleteForever } from "react-icons/md";
import NoDataFound from './NoDataFound';
import toast from "react-hot-toast";
import { Link } from 'react-router-dom';
import Dashboard from './Dashboard';
import CategoryWindow from './CategoryWindow';
import Loader from "./PageLoader";

function BookList() {
    const [books, setBookList] = useState([]);
    const [loading, setLoading] = useState(true);

    let TotalBook = books.length;
    let TotalCategories = books
        .map((book) => book.genre) // ["Fiction", "History", "Fiction", "Poetry"]
        .filter((genre, index, self) => self.indexOf(genre) === index).length;

    let TotalAuthors = books
        .map((book) => book.author) // ["Fiction", "History", "Fiction", "Poetry"]
        .filter((author, index, self) => self.indexOf(author) === index).length;

    useEffect(() => {
        setTimeout(() => {
            axios.get("http://localhost:3000/api/books")
                .then(res => setBookList(res.data))
                .catch(error => console.log(error))
                setLoading(false)
        },1500)
    }, []);

    const confirmDelete = (handleDelete) => {
        toast(
            (t) => (
                <div>
                    <p>Are you sure you want to delete?</p>
                    <div style={{ display: "flex", justifyContent: "space-around" }}>
                        <button
                            onClick={() => {
                                toast.dismiss(t.id);
                                handleDelete();
                            }}
                            style={{ backgroundColor: "#dc2626", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", padding: "2px 4px" }}
                        >
                            Delete
                        </button>

                        <button
                            onClick={() => toast.dismiss(t.id)}
                            style={{ backgroundColor: "#a39e9eff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", padding: "2px 4px" }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ),
            { duration: Infinity }
        );
    };


    async function handleDelete(id) {
        console.log(id);
        await axios.delete(`http://localhost:3000/api/books/${id}`)
            .then(() => {
                toast.success('Book Deleted Successfully', {
                    style: {
                        // background: '#dc2626', // red-600
                        color: '#dc2626',
                    },
                });
                setBookList(books.filter(book => book._id !== id));
            })
            .catch(err => toast.error('Failed to delete book'))

    }
    if (loading) return <Loader />;

    return (
        <>
            <Dashboard style={{ height: "120px" }} totalBook={TotalBook} totalCategories={TotalCategories} totalAuthors={TotalAuthors} />
            <CategoryWindow totalCategories={TotalCategories} />
            {books.length == 0 ? <NoDataFound /> : (
                <div className='card-row'>
                    {books.map((book, index) => (
                        <div className="book-card" key={book._id}>
                            <div className="card-header">
                                <h2 className="book-title">{book.title}</h2>
                                <p className="book-author">{book.author}</p>
                            </div>

                            <div className="card-body">
                                <div className="tags">
                                    <span className="tag">{book.language}</span>
                                    <span className="tag">{book.genre}</span>
                                </div>

                                <p className="book-notes">
                                    {book.notes}
                                </p>
                            </div>
                            <div className="card-footer">
                                <Link to={`/edit_book/${book._id}`}><TbEdit style={{ color: "#2563EB" }} /></Link>
                                <MdDeleteForever onClick={() => confirmDelete(() => handleDelete(book._id))} style={{ color: "#DC2626" }} />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    )
}

export default BookList;