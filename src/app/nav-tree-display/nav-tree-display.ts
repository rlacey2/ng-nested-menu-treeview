import { Component, Input } from "@angular/core";
import { NavItem } from "../models/nav-item";
import { NavState } from "../models/nav-state";
 

@Component({
  standalone: true,
  selector: 'nav-tree-display',
  imports: [ ],
  templateUrl: './nav-tree-display.html',

  host: {
    class: ' '
  },

})
 

export class NavTreeDisplay {
  @Input() nodes: NavItem[] = [];
  @Input() state!: NavState;
  @Input() level = 0;
  @Input() type = 'tree';  // tree or menu

  toggleExpand(node: NavItem): void {
    node.expand = !node.expand;
    console.log('toggleExpand')
  }

  toggleCheck(node: NavItem): void {
    node.checked = !node.checked;

    if (node.checked) {
      this.state.selectedIds.add(node.id);
    } else {
      this.state.selectedIds.delete(node.id);
    }

    // propagate to children
    node.children?.forEach(child => this.setCheckedRecursive(child, node.checked));


console.log(new Array(...this.state.selectedIds).join(' '));

  }

  private setCheckedRecursive(node: NavItem, checked: boolean | undefined): void {
    node.checked = checked;

    if (checked) {
      this.state.selectedIds.add(node.id);
    } else {
      this.state.selectedIds.delete(node.id);
    }

    node.children?.forEach(c => this.setCheckedRecursive(c, checked));
  }

  hasIndeterminate(node: NavItem): boolean {
    if (!node.children?.length) return false;

    const checked = node.children.filter(c => c.checked).length;
    return checked > 0 && checked < node.children.length;
  }
}
