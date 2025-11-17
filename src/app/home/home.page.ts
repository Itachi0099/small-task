import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  ActionSheetController,
  AlertController,
  ModalController,
  RefresherCustomEvent,
  ToastController,
} from '@ionic/angular';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../services/user';
import { ProfileModalComponent } from '../components/profile-modal/profile-modal.component';

interface TaskItem {
  id: number;
  label: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  isFavorite = false;
  items: TaskItem[] = [
    { id: 1, label: 'Review Ionic docs' },
    { id: 2, label: 'Prototype UI list' },
    { id: 3, label: 'Ship the demo' },
  ];
  users: { id: number; name: string }[] = [];
  postTitles: string[] = [];
  readonly detailPayload = { id: 10, name: 'Ionic' };
  contactForm: FormGroup;
  submittedValue?: { name: string; email: string };

  constructor(
    private router: Router,
    private toastCtrl: ToastController,
    private actionSheetCtrl: ActionSheetController,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit(): void {
    this.users = this.userService.getUsers();
    this.loadPosts();
  }

  ionViewWillEnter() {
    console.log('Home page entered');
  }

  navigateToAbout() {
    this.router.navigateByUrl('/about');
  }

  goToDetails() {
    this.router.navigate(['/details'], {
      state: { detailData: this.detailPayload },
    });
  }

  toggleHeart() {
    this.isFavorite = !this.isFavorite;
  }

  removeItem(itemId: number) {
    this.items = this.items.filter((item) => item.id !== itemId);
  }

  async showToast() {
    const toast = await this.toastCtrl.create({
      message: 'Saved Successfully!',
      duration: 2000,
      color: 'success',
    });
    await toast.present();
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Quick Actions',
      buttons: [
        { text: 'Share', icon: 'share', handler: () => console.log('Share clicked') },
        {
          text: 'Delete',
          role: 'destructive',
          icon: 'trash',
          handler: () => this.presentDeleteAlert(),
        },
        { text: 'Cancel', role: 'cancel', icon: 'close' },
      ],
    });
    await actionSheet.present();
  }

  private async presentDeleteAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Delete',
      message: 'Delete option selected.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  saveNameToStorage() {
    localStorage.setItem('storedName', 'Gagan');
  }

  async retrieveNameFromStorage() {
    const savedName = localStorage.getItem('storedName') ?? 'Nothing saved yet';
    const alert = await this.alertCtrl.create({
      header: 'Stored Name',
      message: savedName,
      buttons: ['OK'],
    });
    await alert.present();
  }

  async openProfileModal() {
    const modal = await this.modalCtrl.create({
      component: ProfileModalComponent,
      componentProps: { message: 'Hello Modal' },
    });
    await modal.present();
  }

  submitForm() {
    if (this.contactForm.valid) {
      this.submittedValue = { ...this.contactForm.value };
      this.contactForm.reset();
    }
  }

  handleRefresh(event: RefresherCustomEvent) {
    setTimeout(() => {
      event.target.complete();
    }, 1000);
  }

  private loadPosts() {
    this.userService.getPosts().subscribe({
      next: (posts) => {
        this.postTitles = posts.slice(0, 5).map((post) => post.title);
      },
      error: () => {
        this.postTitles = ['Unable to load posts.'];
      },
    });
  }
}
