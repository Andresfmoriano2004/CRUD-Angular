import { Component, OnInit } from '@angular/core';
import { PaymentDetailsForm } from './payment-details-form/payment-details-form';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { PaymentDetail } from '../../shared/payment-detail.model';

import { CommonModule } from '@angular/common'; // Importación correcta

@Component({
  selector: 'app-payment-details',
  standalone: true,
  imports: [PaymentDetailsForm, CommonModule],
  templateUrl: './payment-details.html',
  styles: ``,
})
export class PaymentDetails implements OnInit {
  constructor(public service : PaymentDetailService ) { 
    console.log(PaymentDetails)
  }
  ngOnInit(): void {
    this.service.refreshList();
  }

  populateForm(selectedRecord: PaymentDetail){
    this.service.formData = Object.assign({}, selectedRecord);
  }

  // En tu componente PaymentDetails (donde se muestra la lista)
 onDelete(id: number){
    if(confirm('Are you sure to delete this record ?')){
      this.service.deletePaymentDetail(id).subscribe({
        next: (res) => {
          this.service.refreshList();
          // Mostrar alerta de éxito
          alert('Deleted successfully');
        },
        error: (err) => { console.log(err); }
      })
    }
  }

  
}
