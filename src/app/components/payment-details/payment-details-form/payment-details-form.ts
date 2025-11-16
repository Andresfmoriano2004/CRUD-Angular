import { Component } from '@angular/core';
import { PaymentDetailService } from '../../../shared/payment-detail.service';
import { FormsModule, NgForm } from '@angular/forms';
import { PaymentDetail } from '../../../shared/payment-detail.model';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-payment-details-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './payment-details-form.html',
  styles: ``,
  animations: [
    trigger('alertFade', [
      // Estado 'void' (antes de entrar o después de salir)
      state('void', style({ opacity: 0, transform: 'translateY(-10px)' })),
    
      state('*', style({ opacity: 1, transform: 'translateY(0)' })),
      
  
      transition('void => *', [
        animate('300ms ease-out')
      ]),
      // Transición para salir (visible: false)
      transition('* => void', [
        animate('300ms ease-in')
      ])
    ])
  ]
})
export class PaymentDetailsForm {
  
  alertVisible: boolean = false;
  alertType: 'success' | 'danger' = 'success';
  alertMessage: string = '';



  constructor(public service : PaymentDetailService ) { 
      
  }

  showAlert(type: 'success' | 'danger', message: string) {
    this.alertType = type;
    this.alertMessage = message;
    this.alertVisible = true;

    setTimeout(() => {
      this.alertVisible = false;
    }, 5000);
  }

  onSubmit(form:NgForm){
    this.service.formSubmitted = true;
    if(form.valid){
       if(this.service.formData.paymentDetailId == 0)
        this.insertRecord(form);
      else
        this.updateRecord(form);
    }
    
  }

  insertRecord(form:NgForm){
    this.service.postPaymentDetail()
        .subscribe({
        next: (res) => {
          this.service.list = res as PaymentDetail[];
          this.showAlert('success', 'Envio éxito');

          this.service.refreshList();
          form.resetForm();
          console.log(res);
        },
        error: err => { 
          console.log(err);
          this.showAlert('danger', 'Error al enviar los datos'); 
        }
      })
  }
  updateRecord(form:NgForm){
    this.service.putPaymentDetail()
        .subscribe({
        next: (res) => {
          this.service.list = res as PaymentDetail[];
          this.showAlert('success', 'Registro actualizado con éxito');

          this.service.refreshList();
          form.resetForm();
          console.log(res);
        },
        error: err => { 
          console.log(err);
          this.showAlert('danger', 'Error al enviar los datos'); 
        }
      })
  }

}
