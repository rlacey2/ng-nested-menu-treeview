import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { NavItem } from './models/nav-item';
import { NavItemEditor } from './nav-item-editor/nav-item-editor';
import { NavTreeDisplay } from "./nav-tree-display/nav-tree-display";
import { NavState } from './models/nav-state';




 
@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, DragDropModule, NavItemEditor, NavTreeDisplay],
  templateUrl: './app.html',

  host: {
    class: 'd-flex flex-column overflow-hidden   dvh-100'
  },

})
 

export class AppComponent {

navState: NavState = {   // track the state
  selectedIds: new Set<string>()
};



  navItems: NavItem[] = JSON.parse(localStorage.getItem('nav') || '[]');

  listChildChanged: any = [];

  save() {
    localStorage.setItem('nav', JSON.stringify(this.navItems));
  }


  addRoot() {   // child

    // provide defaults until CRUD

    let x = (+new Date()).toString(36) + this.navItems.length
     let p = (this.navItems.length + 1) + ''

    this.navItems.push({ 
      type:'', 
      id: x , 
      name: x, 
      tag:'', 
      path: p, 
      children:[] });
    this.save();
  }


  root(name = 'root') {
        let x = (+new Date()).toString(36) + this.navItems.length
     let p = (this.navItems.length + 1) + ''

    let r = { 
      type:'', 
      id: x , 
      name: name, 
      tag:'', 
      path: p, 
      children:[] } ;
   
      return [r]
  }

  

  export() {
    const blob = new Blob([JSON.stringify(this.navItems, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'nav.json';
    a.click();
  }

  import(evt: any) {
    const reader = new FileReader();
    reader.onload = () => {
      this.navItems = JSON.parse(reader.result as string);
      this.save();
    };
    reader.readAsText(evt.target.files[0]);
  }

reset() {
  if (!confirm('This will delete all items. Continue?')) {
    return;
  }

  //this.navItems = []
 // localStorage.removeItem('nav');
   this.navItems = this.root()
   this.save();
}


  checkMinusSquare(item: any) {
    /*
    const count = item.childs.filter((x:any) => x.checked == true).length;
    if (count > 0 && count < item.childs.length) {
      return true;
    } else if (count == 0) {
      return false;
    }
       */
     return false;
    
  }

  checkParent(group_i: number, i: number) {
    console.log(group_i,i)

    /*
    this.navItems[group_i]?children[i].checked = !this.navItems[group_i].items[i].checked;
    if (this.navItems[group_i].items[i].checked) {
      this.navItems[group_i].items[i].childs.map(x => (x.checked = true));
    } else {
      this.navItems[group_i].items[i].childs.map(x => (x.checked = false));
    }
    this.navItems[group_i].items[i].childs.forEach(x => {
      if (this.listChildChanged.findIndex((el:any) => el.id == x.id) == -1) {
        this.listChildChanged.push(x);
      }
    });
    */
  }

  checkChild(group_i:number, parent_i:number, i:number) {
    
    /*
    this.navItems[group_i].items[parent_i].childs[i].checked = !this.navItems[group_i]
      .items[parent_i].childs[i].checked;
    const count = this.navItems[group_i].items[parent_i].childs.filter(
      el => el.checked == true
    ).length;
    if (count == this.navItems[group_i].items[parent_i].childs.length) {
      this.navItems[group_i].items[parent_i].checked = true;
    } else {
      this.navItems[group_i].items[parent_i].checked = false;
    }
    if (this.listChildChanged.findIndex((el:any) => el.id == this.navItems[group_i].items[parent_i].childs[i].id) == -1) {
      this.listChildChanged.push(this.navItems[group_i].items[parent_i].childs[i]);
    }
    */
  }


    drop(event: CdkDragDrop<NavItem[]>) {
    console.log('drop')
    moveItemInArray(this.navItems!, event.previousIndex, event.currentIndex);
 //   this.changed.emit();
  }

}
