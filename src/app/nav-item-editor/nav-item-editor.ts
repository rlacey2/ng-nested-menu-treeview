import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { NavItem } from '../models/nav-item';

@Component({
  standalone: true,
  selector: 'app-nav-item-editor',
  imports: [FormsModule, CommonModule, ReactiveFormsModule, DragDropModule],
  templateUrl: './nav-item-editor.html',
  styleUrl: './nav-item-editor.css'
})

export class NavItemEditor {
  @Input() item!: NavItem;
  @Output() changed = new EventEmitter<void>();
  @Input() depth = 0;
  @Input() index:any = '1';
  @Output() remove = new EventEmitter<void>();

  addChild() {
    this.item.children = this.item.children || [];
    let x = (+new Date()).toString(36) + this.item.children.length
    let p = this.index + '.' + (this.item.children.length + 1)
    this.item.children.push({ type: '', id: x, name: x, tag: '', path: p, children: [] });
    this.changed.emit();
  }

  drop(event: CdkDragDrop<NavItem[]>, targetArray:any) {
    console.log('drop')
  //  moveItemInArray(this.item.children!, event.previousIndex, event.currentIndex);
    moveItemInArray(targetArray!, event.previousIndex, event.currentIndex);
    this.changed.emit();
  }


  deleteSelf() {
    this.remove.emit();
  }

}
