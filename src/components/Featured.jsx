import React from 'react';
import Book from './UI/Book';
import { books } from '../data.js';

 const Featured = () => {

     // Slice will only show four books instead of the 6 books with 5 stars. Will go up to 4th index
    return (
        <section className="features">
            <div className="container">
                <div className="row">
                    <h2 className="section__title">
                        Featured <span className="purple">Books</span>
                    </h2>
                    <div className="books">
                        {books
                        .filter(book => book.rating === 5)
                        .slice(0, 4)
                        .map(book => (
                        <Book book={book} key={book.id}/>
                    ))} 
                    </div>
                </div>
            </div>
        </section>
    );
 }

export default Featured;