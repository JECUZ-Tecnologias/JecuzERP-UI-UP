import { Component } from '@angular/core';
import { Sidebar } from "../sidebar/sidebar";
import { RouterOutlet } from "@angular/router";
import { Menu } from "../menu/menu";

// Layout parent that listens to sidebar collapse events

@Component({
  selector: 'app-layout',
  imports: [Sidebar, RouterOutlet, Menu],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  
})
export class LayoutRecons {

  sidebarCollapsed: boolean = false;

  onSidebarCollapsed(collapsed: boolean) {
    this.sidebarCollapsed = collapsed;
  }

}
