import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCol, IonIcon, IonButton, IonRow, IonGrid, IonCardContent, IonCardTitle, IonCardHeader, IonCard, IonNote, IonListHeader, IonLabel, IonList, IonItem, IonCardSubtitle, IonProgressBar } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCol, IonRow, IonGrid, IonCardContent, IonCardTitle, IonCardHeader, IonCard, IonCardSubtitle, IonProgressBar],
})
export class Tab1Page {
  constructor() {}
}
