import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonSegment, IonSegmentButton, 
  IonLabel, IonList, IonItem, IonIcon, IonCard, IonCardHeader, IonCardTitle, 
  IonCardContent, IonProgressBar, IonCheckbox 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent,
    IonSegment, IonSegmentButton, IonLabel, IonList, IonItem,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonProgressBar, IonCheckbox
]
})
export class Tab2Page {
  segmentModel: string = 'mis-tareas'; // Valor por defecto

  constructor() {}
}