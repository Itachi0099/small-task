import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface DetailData {
  id: number;
  name: string;
}

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: false,
})
export class DetailsPage implements OnInit {
  detailData?: DetailData;

  constructor(private router: Router) {}

  ngOnInit() {
    const nav = this.router.getCurrentNavigation();
    this.detailData = (nav?.extras?.state as { detailData?: DetailData })?.detailData ?? history.state?.detailData;
  }
}
