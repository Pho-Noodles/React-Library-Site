import React from 'react';
import LibraryLogo from '../assets/Undraw_Books.svg';
import { Link } from 'react-router-dom';


const Landing = () => {
    return (
        <div>
            <section className="landing">
                <header>
                    <div className="header__container">
                        <div className="header__description">
                            <h1>America's most awarded online library platform</h1>
                            <h2>Find your dream book with <span className='purple'>Library</span></h2>
                            <Link to="#features" className='btn'>Browse Books</Link>
                        </div>
                        <figure className='header__img--wrapper'>
                            <img src={LibraryLogo} alt="" />
                        </figure>
                    </div>
                </header>
            </section>
        </div>
    );
}

export default Landing;