import { Component } from '@angular/core';
import { async, count } from 'rxjs';

@Component({
  selector: 'app-promise',
  imports: [],
  templateUrl: './promise.component.html',
  styleUrl: './promise.component.css'
})
export class PromiseComponent {
  public count: number = 0;
  Laptopresult: any;
  name: any;
  public increment(): void {
    console.log(this.count);
    this.count++;
  }



  public HpAvailable(): Boolean {
    return false;
  }

  public DellAvailable(): Boolean {
    return true;
  }


  async getData(): Promise<Map<string, string>> {
    return new Map([["name", "Sajid"], ["Roll NO", "SE-22033"]]);
  }


  BuyLaptop = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (this.HpAvailable()) {
        resolve("HP has been Purchase")
      }
      else if (this.DellAvailable()) {
        resolve("Dell has been Purchase")
      }
      else {
        reject("Dell and HP both is not available")
      }
    }, 10000);
  });

  // async CallPromise(): Promise<void> {
  // await this.BuyLaptop.then(resolve => {
  //     this.Laptopresult = resolve;
  //     console.log(resolve);
  //   }).catch(reject => {
  //     this.Laptopresult = reject;
  //     console.log(reject);
  //   })

  //   console.log("Data Recieved");

  // }
    CallPromise(): void {
  //  this.BuyLaptop.then(resolve => {
  //     this.Laptopresult = resolve;
  //     console.log(resolve);
  //   }).catch(reject => {
  //     this.Laptopresult = reject;
  //     console.log(reject);
  //   })
  setTimeout(() => {
    
  }, 5000);

    console.log("Data Recieved");
  }
}
