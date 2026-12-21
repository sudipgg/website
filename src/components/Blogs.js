import { useEffect, useState } from 'react';
import styles from './Blogs.module.css';

const BLOG_URL = 'https://sudipgg.github.io';

export default function Blogs(){
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch(`${BLOG_URL}/feed.xml`)
            .then((res) => res.text())
            .then((xml) => {
                const doc = new DOMParser().parseFromString(xml, 'application/xml');
                const latest = [...doc.querySelectorAll('entry')].slice(0, 5).map((entry) => ({
                    title: entry.querySelector('title').textContent,
                    url: entry.querySelector('link').getAttribute('href'),
                    date: entry.querySelector('published').textContent.slice(0, 10),
                }));
                setPosts(latest);
            })
            .catch(() => {});
    }, []);

    return (
        <div className={styles.blogger}>
            <h2 className={styles.header}>Blogs:</h2>
            <ul className={styles.posts}>
                {posts.map((post) => (
                    <li key={post.url}>
                        <span className={styles.date}>{post.date}</span>
                        <a href={post.url} target="_blank" rel="noopener noreferrer" className={styles.link}>{post.title}</a>
                    </li>
                ))}
            </ul>
            <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>All posts →</a>
        </div>
    );
}
