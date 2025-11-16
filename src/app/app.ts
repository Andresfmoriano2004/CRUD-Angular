import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';





//para importar los componentes
import { PaymentDetails } from './components/payment-details/payment-details';
import {PaymentDetailsForm} from './components/payment-details/payment-details-form/payment-details-form';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PaymentDetails,  PaymentDetailsForm],
  templateUrl: './app.html',
  styles: [],
})
export class App {
  protected readonly title = signal('PaymentApp');
}
