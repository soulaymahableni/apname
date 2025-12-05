import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.css',
})
export class Appareil {
@Input() appareilName!: string;
  @Input() appareilStatus!: string;

  getStatus() {
    return this.appareilStatus;
  }
  @Input() index!: number;

constructor(private appareilService: AppareilService) {}

onSwitchOn() {
  this.appareilService.switchOneOn(this.index);
}

onSwitchOff() {
  this.appareilService.switchOneOff(this.index);
}

}