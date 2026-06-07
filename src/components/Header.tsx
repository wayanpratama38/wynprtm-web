import BreadCrumb from './ui/BreadCrumb';
import RoundedLight from './ui/RoundedLight';
import Navigation from './Navigation';
import { TextAlignJustify } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-border bg-surface-ground text-content-muted text-xs">
      <div className="px-4 py-2 flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <RoundedLight color="red" />
            <RoundedLight color="yellow" />
            <RoundedLight color="green" />
          </div>
          <div className="flex items-center gap-2 font-mono ml-4">
            {isHome ? (
              <BreadCrumb
                arrayOfText={['wynprtm', 'portofolio', 'workspace']}
                separator={'/'}
              />
            ) : (
              <Link
                to="/"
                className="flex items-center gap-2 font-mono hover:text-brand-400 transition-colors"
              >
                <BreadCrumb
                  arrayOfText={['wynprtm', 'portofolio', 'workspace']}
                  separator={'/'}
                />
              </Link>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Navigation />
          <button className="md:hidden text-main hover:text-main cursor-pointer transition-colors group">
            <TextAlignJustify
              size={14}
              className="group-hover:text-brand-400"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
