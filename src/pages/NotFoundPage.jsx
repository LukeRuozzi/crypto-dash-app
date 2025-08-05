import React from 'react';
import {Link} from "react-router";

const NotFoundPage = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>404</h1>
            <p style={styles.message}>Oops! The page you are looking for does not exists</p>
            <Link style={styles.link} to="/">Go Back Home</Link>
        </div>
    );
};

const styles = {
    container: {
        textAlign: 'center',
        padding: '80px 20px',
        color: 'white',
    },
    title: {
        fontSize: '72px',
        marginBottom: '20px',
    },
    message: {
        fontSize: '18px',
        marginBottom: '30px',
    },
    link: {
        textDecoration: 'none',
        color: '#007bff',

    }
}

export default NotFoundPage;