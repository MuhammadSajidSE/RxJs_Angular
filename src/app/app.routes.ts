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
import { RetryComponent } from './rx-js/retry/retry.component';
import { DebounceTimeComponent } from './rx-js/debounce-time/debounce-time.component';
import { DetailUserComponent } from './rx-js/debounce-time/detail-user/detail-user.component';
import { UserlistComponent } from './rx-js/debounce-time/userlist/userlist.component';
import { SubjectReplaceComponent } from './rx-js/subject-replace/subject-replace.component';
import { AsycnSubjectComponent } from './rx-js/asycn-subject/asycn-subject.component';
import { ConcateComponent } from './rx-js/concate/concate.component';
import { MergeComponent } from './rx-js/merge/merge.component';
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
        {path:"Retry",component:RetryComponent},
        {path:"SubjectReplace",component:SubjectReplaceComponent},
        {path:"AsyncSuject",component:AsycnSubjectComponent},
        {path:"Concat",component:ConcateComponent},
        {path:"merge",component:MergeComponent},
        {path:"Debounce-time",component:DebounceTimeComponent,children:[
        { path: "", redirectTo: "userlist", pathMatch: "full" },
        {path:"userlist/DetailUser",component:DetailUserComponent},
        {path:"userlist",component:UserlistComponent},
        ]},
    ]}
];
