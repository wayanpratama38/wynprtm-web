import { NotebookPen, Play, SquareTerminal } from 'lucide-react';
import { NavIcon, NavItem, NavLabel } from './ui/Navigation';
import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav className="hidden md:flex md:items-end items-center ">
      <Link to="/blog">
        <NavItem>
          <NavIcon icon={NotebookPen} />
          <NavLabel>Blog</NavLabel>
        </NavItem>
      </Link>
      <NavItem>
        <NavIcon icon={Play} />
        <NavLabel>Run Build</NavLabel>
      </NavItem>
      <NavItem>
        <NavIcon icon={SquareTerminal} />
        <NavLabel>Terminal</NavLabel>
      </NavItem>
    </nav>
  );
}
