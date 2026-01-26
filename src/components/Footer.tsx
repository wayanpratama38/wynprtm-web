import { Bell, CircleAlert, Folder, TriangleAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="sticky bottom-0 z-50 border-t border-surface-border bg-surface-panel text-muted text-[10px] font-mono ">
      <div className="w-full mx-auto px-2 flex justify-between items-center h-6">
       <div className="flex items-center gap-4">
        <div className="footer-icon-label-wrapper">
         <Folder size={10}/>
         <span>main*</span>
        </div>
        <div className="flex items-center">
         <div className="footer-icon-label-wrapper">
          <CircleAlert size={10}/>
          <span>0</span>
         </div>
         <div className="footer-icon-label-wrapper">
          <TriangleAlert size={10}/>
          <span>0</span>
         </div>
        </div>
       </div>
       <div className="flex items-center gap-4">
        <span className="footer-label-transition">Ln 19, Col 5</span>
        <span className="footer-label-transition">UTF-8</span>
        <span className="footer-label-transition">Javascript</span>
        <span className="footer-label-transition">
         <Bell size={10}/>
        </span>
       </div>
      </div>
    </footer>
  );
}
