import { NgModule } from '@angular/core';
import { LucideAngularModule, Users, FilePlus, Settings } from 'lucide-angular';

@NgModule({
  imports: [LucideAngularModule.pick({ Users, FilePlus, Settings })],
  exports: [LucideAngularModule]
})
export class IconsModule {}
