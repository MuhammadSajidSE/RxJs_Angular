import { Routes } from '@angular/router';
import { PromiseComponent } from './promise/promise.component';
import { RxJsComponent } from './rx-js/rx-js.component';
import { FinalPromiceComponent } from './final-promice/final-promice.component';
import { ListComponent } from './rx-js/list/list.component';
import { FormEventComponent } from './rx-js/form-event/form-event.component';
import { TimerIntervalComponent } from './rx-js/timer-interval/timer-interval.component';
import { OfFormComponent } from './rx-js/of-form/of-form.component';
import { ToArrayComponent } from './rx-js/to-array/to-array.component';
import { CustomObservableComponent } from './rx-js/custom-observable/custom-observable.component';
import { MapComponent } from './rx-js/map/map.component';
import { TapComponent } from './rx-js/tap/tap.component';
import { TakeComponent } from './rx-js/take/take.component';
export const routes: Routes = [
    {path:"" ,redirectTo:'promise',pathMatch:'full'},
    {path:"promise" ,component:FinalPromiceComponent},
    {path:"RxJs" ,component:RxJsComponent,children:[
        {path:"",component:ListComponent},
        {path:"event-form",component:FormEventComponent},
        {path:"Interval-timer",component:TimerIntervalComponent},
        {path:"of-form",component:OfFormComponent},
        {path:"to-Array",component:ToArrayComponent},
        {path:"custom-observable",component:CustomObservableComponent},
        {path:"map",component:MapComponent},
        {path:"tap",component:TapComponent},
        {path:"take",component:TakeComponent},
    ]}
];
