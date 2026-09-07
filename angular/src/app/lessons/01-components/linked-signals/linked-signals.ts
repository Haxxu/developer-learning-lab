import { JsonPipe } from '@angular/common';
import { Component, linkedSignal, signal, Signal } from '@angular/core';

@Component({
  imports: [JsonPipe],
  selector: 'app-linked-signals',
  styleUrl: './linked-signals.css',
  templateUrl: './linked-signals.html',
})
export class LinkedSignals {
  shippingOptions = signal(['Ground', 'Air', 'Sea']);

  selectedOption = linkedSignal(() => this.shippingOptions()[0]);

  changeShipping(newOptionIndex: number) {
    this.selectedOption.set(this.shippingOptions()[newOptionIndex]);
  }

  changeOptions() {
    this.shippingOptions.set(['Email', 'Will Call', 'Postal service']);
  }
}

interface ShippingMethod {
  name: string;
}

function getShippingOptions(): Signal<ShippingMethod[]> {
  return signal([{ name: 'fly' }, { name: 'yasuo' }]);
}

function getShippingOptions1(): Signal<ShippingMethod[]> {
  return signal([{ name: 'dead' }, { name: 'die' }]);
}
