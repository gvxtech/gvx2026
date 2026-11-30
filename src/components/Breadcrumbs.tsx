import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';
import { getBreadcrumbTrail, type PageId } from '../data/seoRoutes';
import { getRouteHref } from '../types/navigation';

interface BreadcrumbsProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Breadcrumbs({ currentPage, onNavigate }: BreadcrumbsProps) {
  const trail = getBreadcrumbTrail(currentPage);
  if (trail.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#3F4856] dark:text-[#94A3B8]">
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <Fragment key={item.id}>
              {idx > 0 && (
                <li aria-hidden="true" className="flex items-center">
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" strokeWidth={1.75} />
                </li>
              )}
              <li>
                {isLast ? (
                  <span aria-current="page" className="text-[#090B10] dark:text-white font-semibold">
                    {item.breadcrumbLabel}
                  </span>
                ) : (
                  <a
                    href={getRouteHref(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#0958D9] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {item.breadcrumbLabel}
                  </a>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
