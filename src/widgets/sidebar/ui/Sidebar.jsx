import { NavLink } from 'react-router-dom';

export const Sidebar = () => {
    return (
        <aside className="sidebar">
            <h2>ModPanel</h2>

            <nav>
                <NavLink to="/">Dashboard</NavLink>
                <NavLink to="/posts">Posts</NavLink>
            </nav>
        </aside>
    );
};
