import React from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main className="main-content">
                <Banner />
                <Row
                    title="POPULAR SHOWS THIS WEEK"
                    query="marvel, dc, action"
                />
                <Row
                    title="TRENDING MOVIES"
                    query="scifi, space, intersteller"
                />
                <Row
                    title="DRAMA & THRILLER"
                    query="drama, thriller, crime"
                />
            </main>
        </div>
    );
}

export default App;
