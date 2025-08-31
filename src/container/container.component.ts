import { Component, OnInit } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { HeaderComponent } from '../header/header.component';
@Component({
  selector: 'app-container',
  imports: [NavComponent, HeaderComponent],
  standalone: true,
  templateUrl: `./container.component.html`,
  styleUrls: ['./container.component.css'],
})
export class ContainerComponent implements OnInit {
  constructor() {}
  ngOnInit() {}
}
