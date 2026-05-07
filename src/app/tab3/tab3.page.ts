import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonList, IonItem, IonIcon, IonLabel, IonChip, IonCardContent, IonCardHeader, IonCardSubtitle, IonCard, IonBadge, IonToolbar, IonHeader, IonContent, IonAvatar, IonTitle, IonButton, IonProgressBar, IonCardTitle, IonSegmentButton, IonSegment } from "@ionic/angular/standalone";

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonList, IonItem, IonIcon, IonLabel, IonChip, IonCardContent, IonCardHeader, IonCardSubtitle, IonCard, IonBadge, IonToolbar, IonHeader, IonContent, IonAvatar, IonTitle, IonButton, IonProgressBar, IonCardTitle, IonSegmentButton, IonSegment, FormsModule, CommonModule]
})
export class Tab3Page {
  // Esta variable controlará qué vista se muestra
  segmentModel: string = 'tareas'; 

  constructor() {}

  segmentChanged(event: any) {
    console.log('Segmento cambiado a:', event.detail.value);
  }
}