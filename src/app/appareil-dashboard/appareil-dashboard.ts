import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: false,
  templateUrl: './appareil-dashboard.html',
  styleUrl: './appareil-dashboard.css',
})
export class AppareilDashboard implements OnInit {

  appareilList: any[] = [];
  isAllumerToutEnabled = false;

  constructor(private appareilService: AppareilService) {}

  ngOnInit(): void {
    this.appareilList = this.appareilService.getAppareils();
    setTimeout(() => {
      this.isAllumerToutEnabled = true;
    }, 4000);
  }

  onAllumerTout() {
    this.appareilService.switchOnAll();
  }

  onEteindreTout() {
    if (confirm('Etes-vous sûr de vouloir éteindre tous vos appareils ?')) {
      this.appareilService.switchOffAll();
    }
  }
}