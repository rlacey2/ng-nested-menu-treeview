export interface NavItem {
  type: string;
  id: string;
  name: string;
  tag: string;
  path: string;
  expand?: boolean;
  checked?: boolean;
  disabled?: boolean;
  children: NavItem[];
   // children?: NavItem[];
}
