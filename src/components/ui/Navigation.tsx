// import { Icon,LucideIcon } from "lucide-react";
import React from "react"
import { type LucideIcon } from "lucide-react";



interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
 children : React.ReactNode
} 

const NavItem = ({children, className, ...props} : NavItemProps) => {
 return (
  <div
   className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer transition-colors group text-content-muted hover:text-content-base ${className}`}
   {...props}
  >
   {children}
  </div>
 )
};


const NavIcon = ({icon : Icon} : {icon: LucideIcon}) => (
 <Icon
  size={14}
  className='transition-colors group-hover:text-brand-400'
 />
)


const NavLabel = ({children} : { children : React.ReactNode}) => (
 <span className="text-[11px] font-medium leading-none">
  {children}
 </span>
)



export {NavIcon,NavItem,NavLabel}