import type { NavItem } from "@/lib/types";
import SmartLink from "../ui/SmartLink";

export default function TopBar({ items }: { items: NavItem[] }) {
  if (!items.length) return null;
  return (
    <div className="top-header">
      <div className="container-fluid">
        <div className="col-12">
          <ul>
            {items.map((item) => (
              <li key={item.id}><SmartLink href={item.href} newTab={item.open_in_new_tab}>{item.title}</SmartLink> </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
