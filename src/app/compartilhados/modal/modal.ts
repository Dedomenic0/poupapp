import { afterRenderEffect, Component, ElementRef, model, viewChild } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css'
})
export class Modal {
  modal = viewChild.required<ElementRef<HTMLDialogElement>>("modal");

  aberto = model(false);

  constructor() {
    afterRenderEffect(() => {
      if (this.aberto()) {
        this.modal().nativeElement.showModal();
      } else {
        this.modal().nativeElement.close();
      }
    })
  }

  fecharModal() {
    this.aberto.set(false);
  }
}
