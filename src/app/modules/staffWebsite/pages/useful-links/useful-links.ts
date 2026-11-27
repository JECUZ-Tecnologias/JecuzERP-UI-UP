import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StaffWebsiteService } from '../../core/services/staff-website.service';
import { QuickLink } from '../../core/models/staff-website.models';

@Component({
  selector: 'app-useful-links',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './useful-links.html',
  styleUrls: ['./useful-links.scss']
})
export class UsefulLinks implements OnInit {
  links: QuickLink[] = [];
  constructor(private staffService: StaffWebsiteService) { }
  ngOnInit(): void {
    this.staffService.getQuickLinks().subscribe((data: QuickLink[]) => this.links = data);
  }
}
