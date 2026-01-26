import { Play, SquareTerminal } from "lucide-react";
import { NavIcon, NavItem, NavLabel } from "./ui/Navigation";

export default function Navigation() {
 return(
  <nav className='hidden md:flex md:items-end items-center '>
  <NavItem>
    <NavIcon icon={Play} />
    <NavLabel>Run Build</NavLabel>
  </NavItem>
  <NavItem>
    <NavIcon icon={SquareTerminal} />
    <NavLabel>Terminal</NavLabel>
  </NavItem>
  </nav>

 )
};
